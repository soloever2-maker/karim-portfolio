'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Browser } from './Browser';
import type { Project } from '@/data/projects';

const BG = '#FBF6EC';

const has = (p: Project, word: string) => p.categories.some((c) => c.toLowerCase().includes(word));
const isIdentity = (p: Project) => p.categories.some((c) => c.startsWith('Identity') || c === 'Own brand');

const FILTERS = [
  { id: 'all', icon: 'all', label: 'All', test: () => true },
  { id: 'identity', icon: 'identity', label: 'Identity', test: isIdentity },
  { id: 'websites', icon: 'websites', label: 'Websites', test: (p: Project) => has(p, 'website') && !isIdentity(p) },
  { id: 'apps', icon: 'apps', label: 'Apps', test: (p: Project) => has(p, 'app') },
];

export function Work({ items }: { items: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [auto, setAuto] = useState(true);
  const moved = useRef(false);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState('all');

  const list = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter) ?? FILTERS[0];
    return items.filter(f.test);
  }, [items, filter]);

  const goTo = useCallback((i: number, smooth = true) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  useEffect(() => {
    setActive(0);
    goTo(0, false);
  }, [filter, goTo]);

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
    const el = scroller.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      moved.current = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) {
        moved.current = true;
        el.classList.add('dragging');
      }
      if (moved.current) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove('dragging');
      if (moved.current) {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const h = c as HTMLElement;
          const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        goTo(best);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [goTo]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!auto || !desktop.matches || reduce.matches || list.length < 2) return;
    const id = window.setInterval(() => {
      if (paused.current) return;
      setActive((a) => {
        const next = (a + 1) % list.length;
        goTo(next);
        return a;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [goTo, list.length, auto]);

  // Autoplay ends for good at the first real interaction.
  const stop = () => { paused.current = true; };
  const go = () => { paused.current = false; };
  const end = () => { paused.current = true; setAuto(false); };
  const step = (d: number) => { end(); const n = (active + d + list.length) % list.length; setActive(n); goTo(n); };
  const tint = `color-mix(in srgb, ${list[active]?.color ?? BG} 30%, ${BG})`;

  return (
    <section id="work" className="work" style={{ background: tint }} aria-label="Selected work">
      <div className="wrap work-head">
        <h2>Selected work.</h2>
        <p>Each card takes its colors from the brand behind it. Click one to see the full story.</p>
      </div>
      <div className="wrap work-bar">
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}><img src={`/icons/filter-${f.icon}.webp`} alt="" width={22} height={22} />{f.label}</button>
          ))}
        </div>
        <div className="work-meta">
          <span className="hint">Drag to explore</span>
          <button type="button" className="arrow" aria-label="Previous project" onClick={() => step(-1)}>←</button>
          <button type="button" className="arrow" aria-label="Next project" onClick={() => step(1)}>→</button>
          <button type="button" className="pause" onClick={() => { if (auto) end(); else { paused.current = false; setAuto(true); } }}>{auto ? 'Pause autoplay' : 'Play autoplay'}</button>
        </div>
      </div>
      <div
        className="scroller"
        ref={scroller}
        onMouseEnter={stop} onMouseLeave={go} onFocus={stop} onBlur={go}
        onTouchStart={end} onPointerDown={end}
        role="list"
      >
        {list.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="card"
            role="listitem"
            draggable={false}
            style={{ background: p.color, color: p.text }}
            aria-label={`${p.name}, case study`}
          >
            {p.story?.identity && !p.story.identity.bottom && <IdentityBlock p={p} />}
            <Browser src={p.image!} alt={`${p.name} website`} focus={p.focus} sizes="(max-width: 900px) 84vw, 560px" priority={i < 2} />
            <div className="tags">{p.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
            <h3>{p.name}</h3>
            <p>{p.line}</p>
            {p.story?.identity?.bottom && <IdentityBlock p={p} />}
          </Link>
        ))}
      </div>
      <div className="dots" role="group" aria-label="Choose project">
        {list.map((p, i) => (
          <button key={p.slug} aria-label={`Show ${p.name}`} aria-current={i === active} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}

// Identity projects lead with the logo, pattern or symbols on the brand's own tile, with its palette beneath.
function IdentityBlock({ p }: { p: Project }) {
  const id = p.story!.identity!;
  const tile = id.tile ?? '#F4EFE5';
  return (
    <div className={id.bottom ? 'card-id bottom' : 'card-id'} style={{ background: tile }}>
      {id.logo && <Image src={id.logo} alt="" width={id.logoWidth ?? 300} height={id.logoHeight ?? 300} sizes="200px" className="card-id-logo" />}
      {!id.logo && id.symbols && <Image src={id.symbols.src} alt="" width={1280} height={256} sizes="520px" className="card-id-wide" />}
      {!id.logo && !id.symbols && id.pattern && <div className="card-id-pattern" style={{ backgroundImage: `url(${id.pattern.src})` }} />}
      <div className="card-id-palette" aria-hidden="true">{id.palette.map((c) => <span key={c.hex} style={{ background: c.hex }} />)}</div>
    </div>
  );
}
