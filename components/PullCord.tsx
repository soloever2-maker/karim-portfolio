'use client';
import { useEffect, useRef, useState } from 'react';

// A yo-yo string on the right edge. Pull it (or tap) and the page goes back to the top.
export function PullCord() {
  const [up, setUp] = useState(false);
  const [pull, setPull] = useState(0);
  const [pulling, setPulling] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startY = useRef(0);
  const moved = useRef(0);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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

  const cls = ['cord', up ? 'up' : '', pulling ? 'pulling' : ''].join(' ').trim();
  return (
    <div className={cls} style={{ ['--pull' as string]: `${pull}px` }}> 
      <div className="cord-swing" style={reduced ? { animation: 'none' } : undefined}>
      <div className="cord-string" />
      <div className="cord-ring" />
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
