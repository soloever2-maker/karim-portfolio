'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export type TrailItem = { src: string; color: string; sticker?: boolean };

const TILTS = [-3, 2, -2, 3];
const SPEED = 0.6;

export function Trail({ items }: { items: TrailItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const row = [...items, ...items, ...items];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let auto = !reduce;
    let hover = false;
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
      if (auto && !hover && !dragging) {
        pos += SPEED;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      wrap();
      raf = requestAnimationFrame(tick);
    };

    const hold = () => { auto = false; window.clearTimeout(timer); };
    const release = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { pos = el.scrollLeft; auto = !reduce; }, 1200);
    };

    const onDown = (e: PointerEvent) => {
      hold();
      if (e.pointerType === 'mouse') {
        dragging = true;
        startX = e.clientX;
        startLeft = el.scrollLeft;
        el.setPointerCapture(e.pointerId);
        el.classList.add('grabbing');
      }
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = () => {
      dragging = false;
      el.classList.remove('grabbing');
      release();
    };
    const onEnter = () => { hover = true; };
    const onLeave = () => { hover = false; };
    const onTouchStart = () => hold();
    const onTouchEnd = () => release();
    const onWheel = () => { hold(); release(); };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <div className="trail" ref={box} role="presentation">
      <div className="trail-track" aria-hidden="true">
        {row.map((it, i) => (
          <div
            key={`${it.src}-${i}`}
            className={it.sticker ? 'trail-item sticker' : 'trail-item'}
            style={{ borderColor: it.color, background: it.color, transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
          >
            <Image src={it.src} alt="" fill sizes="300px" draggable={false} style={{ objectFit: 'cover', objectPosition: it.sticker ? 'center 30%' : 'center' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
