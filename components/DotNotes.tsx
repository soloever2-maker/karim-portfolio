'use client';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LuX } from 'react-icons/lu';
import { caseNotes, dotArt, homeNotes, type Note } from '@/data/notes';
import { notesOn, setNotes, subscribeNotes } from '@/lib/notesPref';

const DOT_W = 84;
const DOT_H = 61;
const GAP = 12;
const BUBBLE = 200;
const CORD = 112; // the pull cord hangs on the right edge
const ROOMY = '(min-width: 1000px) and (prefers-reduced-motion: no-preference)';

type Spot = { note: Note; x: number; y: number; w: number; h: number; endX: number; endY: number };

// Where the last line of the surrounding heading ends: a ringed word has more words next to it, so the dot waits there.
function lastLine(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el.closest('h1, h2, h3') ?? el);
  const lines = Array.from(range.getClientRects());
  const bottom = Math.max(...lines.map((r) => r.bottom));
  const last = lines.filter((r) => bottom - r.bottom < r.height / 2);
  return { x: Math.max(...last.map((r) => r.right)), y: bottom };
}

// The box around the words themselves, not around a full-width heading.
function inkBox(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const r = range.getBoundingClientRect();
  return r.width ? r : el.getBoundingClientRect();
}

const linePath = (w: number) => `M3 7 C ${w * 0.25} 1, ${w * 0.45} 11, ${w * 0.62} 5 S ${w * 0.9} 3, ${w - 3} 8`;
const loopPath = (w: number, h: number) =>
  `M${w * 0.62} 5 C ${w * 0.2} -2, 2 ${h * 0.2}, 4 ${h * 0.56} S ${w * 0.3} ${h - 2}, ${w * 0.58} ${h - 4} S ${w - 2} ${h * 0.8}, ${w - 4} ${h * 0.45} S ${w * 0.7} 4, ${w * 0.42} 9`;

export function DotNotes() {
  const path = usePathname();
  const on = useSyncExternalStore(subscribeNotes, notesOn, () => false);
  const [roomy, setRoomy] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const current = useRef<string | null>(null);
  const notes = path === '/' ? homeNotes : path.startsWith('/work/') ? caseNotes : null;

  useEffect(() => {
    const mq = window.matchMedia(ROOMY);
    const update = () => setRoomy(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const look = useCallback(() => {
    if (!notes) return;
    const vh = window.innerHeight;
    let best: Spot | null = null;
    let score = Infinity;
    for (const note of notes) {
      const el = document.querySelector(note.at);
      if (!el) continue;
      const r = inkBox(el);
      const mid = r.top + r.height / 2;
      if (mid < 90 || mid > vh * 0.82) continue;
      // no free space beside the words: say nothing rather than cover the page
      const wall = note.before ? document.querySelector(note.before)?.getBoundingClientRect().left : undefined;
      const limit = Math.min(window.innerWidth - CORD, wall ?? Infinity);
      if (note.mark === 'line' && r.right + (note.gap ?? 0) + GAP + DOT_W + 8 + BUBBLE > limit) continue;
      // the note already on screen keeps its place until it is clearly passed
      const d = Math.abs(mid - vh * 0.42) - (note.at === current.current ? vh * 0.12 : 0);
      if (d < score) {
        score = d;
        const end = note.mark === 'loop' ? lastLine(el) : { x: r.right, y: r.bottom };
        best = { note, endX: Math.round(end.x), endY: Math.round(end.y + window.scrollY), x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) };
      }
    }
    current.current = best?.note.at ?? null;
    setSpot((old) => {
      if (!best || !old) return best;
      const same = old.note === best.note && old.x === best.x && old.y === best.y && old.w === best.w && old.h === best.h && old.endX === best.endX && old.endY === best.endY;
      return same ? old : best;
    });
  }, [notes]);

  useEffect(() => {
    current.current = null;
    setSpot(null);
    if (!on || !roomy || !notes) return;
    let frame = 0;
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; look(); });
    };
    const first = window.setTimeout(queue, 900);
    window.addEventListener('scroll', queue, { passive: true });
    const size = new ResizeObserver(queue);
    size.observe(document.body);
    return () => {
      window.clearTimeout(first);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      size.disconnect();
    };
  }, [on, roomy, notes, look]);

  if (!spot || !on || !roomy) return null;
  const { note, x, y, w, h, endX, endY } = spot;
  const loop = note.mark === 'loop';
  const mw = loop ? w + 36 : w;
  const mh = loop ? h + 16 : 14;
  const dot = { left: endX + GAP + (note.gap ?? 0), top: endY - DOT_H + 4 };
  return (
    <div className="dn" key={note.at}>
      <svg className={`dn-mark dn-ink-${note.dot}`} aria-hidden="true" width={mw} height={mh} style={{ left: loop ? x - 18 : x, top: loop ? y - 8 : y + h - 2 }}>
        <path d={loop ? loopPath(mw, mh) : linePath(mw)} pathLength={1} />
      </svg>
      <div className="dn-say" style={dot} role="note">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="dn-dot" src={dotArt[note.dot]} alt="" width={DOT_W} height={DOT_H} />
        <p className="dn-bubble">
          {note.say}
          <button type="button" aria-label="Turn the notes off" title="Turn the notes off" onClick={() => setNotes(false)}><LuX aria-hidden="true" /></button>
        </p>
      </div>
    </div>
  );
}
