'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Browser } from './Browser';
import type { Project } from '@/data/projects';
import { fit } from '@/lib/site';
import { WORK_RETURN } from './TopOnLoad';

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
  const stopped = useRef(false);
  const moved = useRef(false);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  activeRef.current = active;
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
    // coming back from a project: show the same filter and the same card, and keep autoplay off
    const back = window.__workReturn;
    if (back) {
      if (back.filter !== filter && FILTERS.some((f) => f.id === back.filter)) { setFilter(back.filter); return; }
      window.__workReturn = undefined;
      const i = Math.max(0, list.findIndex((p) => p.slug === back.slug));
      stopped.current = true;
      setActive(i);
      goTo(i, false);
      return;
    }
    setActive(0);
    goTo(0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, goTo]);

  const remember = (slug: string) => {
    const work = document.getElementById('work');
    const offset = work ? window.scrollY - (work.getBoundingClientRect().top + window.scrollY) : 0;
    try { sessionStorage.setItem(WORK_RETURN, JSON.stringify({ slug, filter, offset })); } catch {}
  };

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
    let release = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      stopped.current = true;
      window.clearTimeout(release);
      down = true;
      moved.current = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      // the button was released somewhere we did not hear about: end the drag instead of following the mouse
      if (e.buttons === 0) { onUp(); return; }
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
      if (!moved.current) { el.classList.remove('dragging'); return; }
      {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const h = c as HTMLElement;
          const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        goTo(best);
        // keep snapping off until the glide to the nearest card has finished, so the two never fight
        release = window.setTimeout(() => el.classList.remove('dragging'), 450);
      }
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', onUp);
    el.addEventListener('dragstart', onDragStart);
    el.addEventListener('click', onClick, true);
    return () => {
      window.clearTimeout(release);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onUp);
      el.removeEventListener('dragstart', onDragStart);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [goTo]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || list.length < 2) return;
    const id = window.setInterval(() => {
      if (stopped.current || paused.current || document.hidden) return;
      goTo((activeRef.current + 1) % list.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [goTo, list.length]);

  // Hovering pauses autoplay; the first real interaction (drag, swipe, wheel, arrows, dots) ends it for good.
  const stop = () => { paused.current = true; };
  const go = () => { paused.current = false; };
  const end = () => { stopped.current = true; };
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
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => { end(); setFilter(f.id); }}><img src={`/icons/filter-${f.icon}.webp`} alt="" width={22} height={22} />{f.label}</button>
          ))}
        </div>
        <div className="work-meta">
          <span className="hint">Drag to explore</span>
          <button type="button" className="arrow" aria-label="Previous project" onClick={() => step(-1)}>←</button>
          <button type="button" className="arrow" aria-label="Next project" onClick={() => step(1)}>→</button>
        </div>
      </div>
      <div
        className="scroller"
        ref={scroller}
        onMouseEnter={stop} onMouseLeave={go} onFocus={stop} onBlur={go}
        onTouchStart={end} onPointerDown={end} onWheel={end}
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
            onClick={() => remember(p.slug)}
          >
            <div className="card-visual">
              <Browser src={p.image!} alt={p.imageAlt ?? `${p.name} website`} focus={p.focus} preview={p.websitePreview} sizes="(max-width: 820px) 80vw, 400px" priority={i < 3} />
              {p.story?.identity && <IdentityBadge p={p} />}
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <div className="card-foot">
                <span className="card-cats">{p.categories.join(' · ')}</span>
                {p.story?.identity && <span className="card-palette" aria-hidden="true">{p.story.identity.palette.slice(0, 5).map((c) => <span key={c.hex} style={{ background: c.hex }} />)}</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="dots" role="group" aria-label="Choose project">
        {list.map((p, i) => (
          <button key={p.slug} aria-label={`Show ${p.name}`} aria-current={i === active} onClick={() => { end(); goTo(i); }} />
        ))}
      </div>
    </section>
  );
}

// Identity projects show their mark in a small round badge on the brand's own tile colour.
function IdentityBadge({ p }: { p: Project }) {
  const id = p.story!.identity!;
  const tile = id.tile ?? '#F4EFE5';
  if (id.logo) return <span className="card-badge" style={{ background: tile }}><Image src={id.logo} alt="" {...fit(id.logoWidth ?? 300, id.logoHeight ?? 300, 48)} /></span>;
  if (id.symbols) return <span className="card-badge wide" style={{ background: tile }}><Image src={id.symbols.src} alt="" {...fit(1280, 256, 84)} /></span>;
  if (id.pattern) return <span className="card-badge" style={{ background: tile, backgroundImage: `url(${id.pattern.src})`, backgroundSize: '64px 56px', backgroundPosition: 'center' }} />;
  return null;
}
