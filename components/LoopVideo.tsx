'use client';
import { useEffect, useRef, useState } from 'react';

// A short animation that plays once when it scrolls into view and replays on tap or hover.
// Under reduced motion, or before it loads, the still poster is shown.
// preload="none": nothing is fetched until the video is about to play, so no request is started and then cancelled.
export function LoopVideo({ name, width, height }: { name: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    const r = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(r.matches);
    const on = () => setReduce(r.matches);
    r.addEventListener('change', on);
    return () => r.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.currentTime = 0; el.play().catch(() => {}); }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const replay = () => {
    const el = ref.current;
    if (!el || reduce) return;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  return (
    <video
      ref={ref}
      className="step-icon"
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      poster={`/icons/step-${name}-poster.webp`}
      aria-hidden="true"
      tabIndex={-1}
      onClick={replay}
      onMouseEnter={replay}
    >
      <source src={`/icons/step-${name}.mp4`} type="video/mp4" />
    </video>
  );
}
