'use client';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LuArrowRight, LuRotateCcw } from 'react-icons/lu';
import { caseStops, dotArt, homeStops, retreatStops, travelStops, type Stop } from '@/data/guide';
import { retreatService, travelService } from '@/data/services';
import { guideOn, setGuide, subscribeGuide } from '@/lib/guidePref';

const EDGE = 12; // free space kept at the sides of the screen
const FINGER = 0.44; // height of the pointing finger inside the drawings

type Spot = {
  stop: Stop; x: number; y: number; size: number; flip: boolean; far: boolean;
  bubble: { left: number; width: number };
  line: { x: number; y: number; w: number } | null;
};

const stopsFor = (path: string) =>
  path === '/' ? homeStops : path.startsWith('/work/') ? caseStops : path === travelService.path ? travelStops : path === retreatService.path ? retreatStops : null;

const targetOf = (s: Stop) => document.querySelector((window.innerWidth >= 1000 && s.wideAt) || s.at);

// The box to point at: the last line of the words, or the whole element for photos and cards.
function boxOf(el: Element, stop: Stop) {
  const whole = el.getBoundingClientRect();
  if (stop.on) return whole;
  const range = document.createRange();
  range.selectNodeContents(el);
  const lines = Array.from(range.getClientRects()).filter((r) => r.width > 0);
  if (!lines.length) return whole;
  const bottom = Math.max(...lines.map((r) => r.bottom));
  const last = lines.filter((r) => bottom - r.bottom < r.height / 2);
  const left = Math.min(...last.map((r) => r.left));
  const top = Math.min(...last.map((r) => r.top));
  return new DOMRect(left, top, Math.max(...last.map((r) => r.right)) - left, bottom - top);
}

function place(stop: Stop, from: Spot | null): Spot | null {
  const el = targetOf(stop);
  if (!el) return null;
  const r = boxOf(el, stop);
  const vw = document.documentElement.clientWidth;
  const start = parseFloat(getComputedStyle(document.body).paddingLeft) || 0; // room taken by the slim menu
  const size = vw < 821 ? 82 : 100;
  const tall = size * 0.77;
  const down = window.scrollY;
  let x = r.right + 6;
  let y = r.top + r.height / 2 - tall * FINGER;
  let flip = false;
  if (stop.on) {
    // stand inside, towards the right, finger on the thing itself
    x = Math.min(r.right, vw) - size - Math.min(40, r.width * 0.08);
    y = r.top + r.height * 0.5 - tall / 2;
  } else if (x + size > vw - EDGE) {
    if (r.left - size - 6 > start + EDGE) { x = r.left - size - 6; flip = true; }
    else { x = vw - size - EDGE; y = r.bottom + 4; }
  }
  const width = Math.min(vw < 821 ? 226 : 250, vw - start - EDGE * 2);
  const left = Math.max(start + EDGE, Math.min(x + size - width * 0.72, vw - width - EDGE)) - x;
  return {
    stop, x: Math.round(x), y: Math.round(y + down), size, flip,
    far: !from || Math.abs(from.y - (y + down)) > window.innerHeight * 1.6,
    bubble: { left: Math.round(left), width },
    line: stop.mark ? { x: Math.round(r.left), y: Math.round(r.bottom + down - 2), w: Math.round(r.width) } : null,
  };
}

const linePath = (w: number) => `M3 7 C ${w * 0.25} 1, ${w * 0.45} 11, ${w * 0.62} 5 S ${w * 0.9} 3, ${w - 3} 8`;

export function Guide() {
  const path = usePathname();
  const on = useSyncExternalStore(subscribeGuide, guideOn, () => true);
  const [spot, setSpot] = useState<Spot | null>(null);
  const now = useRef<Spot | null>(null);
  const leading = useRef(0); // while the guide itself scrolls the page, scrolling must not pick another stop
  const stops = stopsFor(path);

  const stand = useCallback((stop: Stop) => {
    const next = place(stop, now.current);
    if (!next) return;
    now.current = next;
    setSpot(next);
  }, []);

  useEffect(() => {
    now.current = null;
    setSpot(null);
    leading.current = 0;
    if (!on || !stops) return;
    const middle = (s: Stop) => {
      const el = targetOf(s);
      if (!el) return null;
      const r = boxOf(el, s);
      return (r.top + r.height / 2) / window.innerHeight;
    };
    // Stay with the current thing for as long as it is on screen; only then walk to the next one.
    const choose = () => {
      if (Date.now() < leading.current) return;
      if (now.current) {
        const m = middle(now.current.stop);
        if (m !== null && m > 0.1 && m < 0.74) return;
      }
      // the tour always opens with its greeting
      if (!now.current && window.scrollY < 40) return stand(stops[0]);
      let best: Stop | null = null;
      let score = Infinity;
      for (const s of stops) {
        const m = middle(s);
        if (m === null || m < 0.12 || m > 0.68) continue;
        const d = Math.abs(m - 0.42);
        if (d < score) { score = d; best = s; }
      }
      if (best) stand(best);
    };
    let timer = window.setTimeout(choose, 500);
    let waiting = false;
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      timer = window.setTimeout(() => { waiting = false; choose(); }, 160);
    };
    // layout moved (images, fonts, an opened answer): keep standing beside the same thing
    const size = new ResizeObserver(() => { if (now.current) stand(now.current.stop); });
    size.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      size.disconnect();
    };
  }, [on, stops, stand]);

  if (!stops) return null;

  const isLast = !!spot && !stops.slice(stops.indexOf(spot.stop) + 1).some((s) => typeof document !== 'undefined' && targetOf(s));
  const next = () => {
    if (!spot) return;
    const following = isLast ? stops[0] : stops.slice(stops.indexOf(spot.stop) + 1).find((s) => targetOf(s));
    const el = following && targetOf(following);
    if (!following || !el) return;
    const r = boxOf(el, following);
    leading.current = Date.now() + 1500;
    window.scrollTo({ top: isLast ? 0 : window.scrollY + r.top + r.height / 2 - window.innerHeight * (following.up ? 0.5 : 0.36) });
    stand(following);
  };

  return (
    <>
      {on && spot && (
        <div className="gd-lane">
          {spot.line && (
            <svg key={spot.stop.at} className={`gd-mark gd-ink-${spot.stop.dot}`} aria-hidden="true" width={spot.line.w} height={14} style={{ left: spot.line.x, top: spot.line.y }}>
              <path d={linePath(spot.line.w)} pathLength={1} />
            </svg>
          )}
          <aside className={`gd${spot.far ? ' far' : ''}`} aria-label="Guide" style={{ width: spot.size, transform: `translate(${spot.x}px, ${spot.y}px)` }}>
            <button type="button" className="gd-char" onClick={next} aria-label={isLast ? 'Start the tour again' : 'Next stop of the tour'}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={spot.stop.at} src={dotArt[spot.stop.dot]} alt="" width={100} height={77} style={spot.flip ? { scale: '-1 1' } : undefined} />
            </button>
            <div key={spot.stop.at} className={`gd-bubble${spot.stop.up ? ' up' : ''}`} style={spot.bubble}>
              <p>{spot.stop.say}</p>
              <button type="button" onClick={next}>
                {isLast ? <>Start again <LuRotateCcw aria-hidden="true" /></> : <>Next <LuArrowRight aria-hidden="true" /></>}
              </button>
            </div>
          </aside>
        </div>
      )}
      <button type="button" className="gd-toggle" role="switch" aria-checked={on} onClick={() => setGuide(!on)}>
        Guide <span className="sm-switch" aria-hidden="true"><i /></span>
      </button>
    </>
  );
}
