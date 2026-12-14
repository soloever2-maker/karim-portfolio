'use client';
import { useEffect, useRef, useState } from 'react';

// A yo-yo string on the right edge. Pull it (or tap) and the page goes back to the top.
// It stays out of the way: hidden near the top of the page (where it would sit on the menu), and on screens
// without a free margin on the right it only drops in when the visitor scrolls back up, never over the footer.
const WIDE = 1240;
const TOP_ZONE = 560;
export function PullCord() {
  const [up, setUp] = useState(false);
  const [pull, setPull] = useState(0);
  const [pulling, setPulling] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [shown, setShown] = useState(false);
  const startY = useRef(0);
  const moved = useRef(0);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    let footerInView = false;
    const footer = document.querySelector('.site-foot');
    const io = footer ? new IntersectionObserver(([e]) => { footerInView = e.isIntersecting; update(); }) : null;
    function update(dir = 0) {
      const y = window.scrollY;
      if (y < TOP_ZONE) return setShown(false);
      if (window.innerWidth >= WIDE) return setShown(true);
      if (footerInView) return setShown(false);
      if (dir < 0) setShown(true);
      else if (dir > 0) setShown(false);
    }
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last;
      if (Math.abs(d) < 8) return;
      last = y;
      update(d);
    };
    if (footer && io) io.observe(footer);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onResize = () => update();
    window.addEventListener('resize', onResize);
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const go = () => {
    if (reduced) {
      window.scrollTo(0, 0);
      return;
    }
    setUp(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setUp(false), 900);
  };

  const down = (e: React.PointerEvent) => {
    startY.current = e.clientY;
    moved.current = 0;
    setPulling(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!pulling) return;
    moved.current = e.clientY - startY.current;
    setPull(Math.max(0, Math.min(70, moved.current)));
  };
  const release = () => {
    if (!pulling) return;
    setPulling(false);
    const m = moved.current;
    setPull(0);
    if (m > 25 || Math.abs(m) < 6) go();
  };

  const cls = ['cord', up ? 'up' : '', !shown && !pulling ? 'away' : '', pulling ? 'pulling' : ''].join(' ').trim();
  return (
    <div className={cls} style={{ ['--pull' as string]: `${pull}px` }} inert={!shown && !pulling}>
      <div className="cord-swing" style={reduced ? { animation: 'none' } : undefined}>
      <div className="cord-string" />
      <button
        type="button"
        className="cord-char"
        aria-label="Back to top"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={reduced ? '/char/karim-static.webp' : '/char/karim-idle.webp'} srcSet={reduced ? undefined : '/char/karim-idle.webp 1x, /char/karim-idle@2x.webp 2x'} alt="" width={400} height={536} loading="lazy" />
      </button>
      </div>
    </div>
  );
}
