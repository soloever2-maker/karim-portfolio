'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Browser } from './Browser';
import type { Project } from '@/data/projects';

const BG = '#FBF6EC';

export function Work({ items }: { items: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);

  const goTo = useCallback((i: number) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const h = c as HTMLElement;
        const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktop.matches || reduce.matches) return;
    const id = window.setInterval(() => {
      if (paused.current) return;
      setActive((a) => {
        const next = (a + 1) % items.length;
        goTo(next);
        return a;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [goTo, items.length]);

  const stop = () => { paused.current = true; };
  const go = () => { paused.current = false; };
  const tint = `color-mix(in srgb, ${items[active]?.color ?? BG} 16%, ${BG})`;

  return (
    <section id="work" className="work" style={{ background: tint }} aria-label="Selected work">
      <div className="wrap work-head">
        <h2>Brands I have built and launched.</h2>
        <p>Each card takes its colors from the brand behind it. Click one to see the full story.</p>
      </div>
      <div
        className="scroller"
        ref={scroller}
        onMouseEnter={stop} onMouseLeave={go} onFocus={stop} onBlur={go}
        onTouchStart={stop} onPointerDown={stop}
        role="list"
      >
        {items.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="card"
            role="listitem"
            style={{ background: p.color, color: p.text }}
            aria-label={`${p.name}, case study`}
          >
            <Browser src={p.image!} alt={`${p.name} website`} focus={p.focus} sizes="(max-width: 900px) 84vw, 560px" priority={i < 2} />
            <div className="tags">{p.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
            <h3>{p.name}</h3>
            <p>{p.line}</p>
          </Link>
        ))}
      </div>
      <div className="dots" role="group" aria-label="Choose project">
        {items.map((p, i) => (
          <button key={p.slug} aria-label={`Show ${p.name}`} aria-current={i === active} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}
