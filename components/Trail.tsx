'use client';
import Image from 'next/image';
import { fit } from '@/lib/site';
import { useEffect, useRef, useState } from 'react';

export type TrailItem =
  | { kind: 'logo'; src: string; w: number; h: number; bg: string; label: string }
  | { kind: 'wide'; src: string; w: number; h: number; bg: string; label: string }
  | { kind: 'pattern'; src: string; label: string }
  | { kind: 'palette'; name: string; colors: string[] };

const SPEED = 0.4;

export function Trail({ items }: { items: TrailItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const row = [...items, ...items, ...items];
  const stopped = useRef(false);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const auto = !reduce;
    let visible = true;
    let touching = false;
    let pos = 0;
    let raf = 0;
    let timer = 0;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    const third = () => el.scrollWidth / 3;
    el.scrollLeft = third();
    pos = el.scrollLeft;

    const wrap = () => {
      const w = third();
      if (el.scrollLeft >= w * 2) { el.scrollLeft -= w; pos = el.scrollLeft; }
      else if (el.scrollLeft <= w * 0.5) { el.scrollLeft += w; pos = el.scrollLeft; }
    };

    const tick = () => {
      if (auto && visible && !stopped.current && !touching && !dragging) {
        pos += SPEED;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      wrap();
      raf = requestAnimationFrame(tick);
    };

    // Only a real sideways drag, swipe or scroll on the strip pauses it (and the button switches to Play).
    // Scrolling the page up or down while the pointer or finger is over the strip must not stop it.
    const hold = () => { stopped.current = true; setOff(true); };
    let touchX = 0;
    let touchY = 0;
    let touchHeld = false;
    const release = () => { pos = el.scrollLeft; };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button === 0) {
        dragging = true;
        startX = e.clientX;
        startLeft = el.scrollLeft;
        el.setPointerCapture(e.pointerId);
        el.classList.add('grabbing');
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!stopped.current && Math.abs(dx) > 5) hold();
      if (stopped.current) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      dragging = false;
      el.classList.remove('grabbing');
      release();
    };
    const onTouchStart = (e: TouchEvent) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; touchHeld = false; touching = true; pos = el.scrollLeft; };
    const onTouchMove = (e: TouchEvent) => {
      if (touchHeld) return;
      const dx = Math.abs(e.touches[0].clientX - touchX);
      const dy = Math.abs(e.touches[0].clientY - touchY);
      if (dx > 8 && dx > dy) { touchHeld = true; hold(); }
    };
    const onTouchEnd = () => { touching = false; release(); };
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { hold(); release(); } };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const toggle = () => { stopped.current = !stopped.current; setOff(stopped.current); };

  return (
    <section className="trail-wrap" aria-label="Identity work: logos, patterns and palettes">
      <div className="trail" ref={box} role="presentation">
        <div className="trail-track" aria-hidden="true">
          {row.map((it, i) => {
            if (it.kind === 'palette') {
              return (
                <div key={`p-${it.name}-${i}`} className="tile tile-palette">
                  <div className="swatch-row">{it.colors.map((c) => <span key={c} style={{ background: c }} />)}</div>
                  <b>{it.name}</b>
                </div>
              );
            }
            if (it.kind === 'pattern') {
              return <div key={`r-${it.src}-${i}`} className="tile tile-pattern" style={{ backgroundImage: `url(${it.src})` }} />;
            }
            const wide = it.kind === 'wide';
            return (
              <div key={`l-${it.src}-${i}`} className={wide ? 'tile tile-wide' : 'tile tile-logo'} style={{ background: it.bg }}>
                <Image src={it.src} alt="" {...fit(it.w, it.h, wide ? 400 : 140)} draggable={false} />
              </div>
            );
          })}
        </div>
      </div>
      <button type="button" className="trail-toggle" onClick={toggle} aria-pressed={off} aria-label={off ? 'Play the moving strip' : 'Pause the moving strip'}>
        {off ? 'Play' : 'Pause'}
      </button>
    </section>
  );
}
