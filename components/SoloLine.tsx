'use client';
import { useEffect, useRef } from 'react';

const STOPS = [
  { id: 'work', color: '#F26B4E' },
  { id: 'about', color: '#F4B63F' },
  { id: 'contact', color: '#2F5BEA', ring: '#FBF6EC' },
];
const NS = 'http://www.w3.org/2000/svg';

// One continuous line that draws itself down the page edge like a pen tool path.
// It runs through the logo colors (coral, yellow, cobalt) and lands an anchor point with
// bezier handles beside Work, About and Contact.
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};
export function SoloLine() {
  const svg = useRef<SVGSVGElement>(null);
  const top = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    const topEl = top.current;
    if (!el || !topEl) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = el.querySelector('path') as SVGPathElement;
    const head = el.querySelector('.head') as SVGCircleElement;
    const grad = el.querySelector('#solo-grad') as SVGLinearGradientElement;
    topEl.querySelectorAll('.stop').forEach((n) => n.remove());

    let H = 0, L = 1, X0 = 12, A = 3, R = 5;
    let stops: { y: number; node: SVGElement }[] = [];
    const x = (y: number) => X0 + A * Math.sin(y / 170);

    const build = () => {
      const vw = document.documentElement.clientWidth;
      el.setAttribute('height', '0');
      topEl.setAttribute('height', '0');
      const main = document.querySelector('main');
      H = Math.ceil(main ? main.getBoundingClientRect().bottom + window.scrollY : document.body.scrollHeight);
      const gutter = Math.max(0, (vw - 1120) / 2);
      const wide = gutter >= 70;
      X0 = wide ? gutter * 0.5 : 12;
      A = wide ? 12 : 3;
      R = wide ? 7 : 5;
      el.setAttribute('height', String(H));
      el.setAttribute('viewBox', `0 0 ${vw} ${H}`);
      el.setAttribute('width', String(vw));
      topEl.setAttribute('height', String(H));
      topEl.setAttribute('viewBox', `0 0 ${vw} ${H}`);
      topEl.setAttribute('width', String(vw));
      let d = `M ${x(0)} 0`;
      for (let y = 16; y <= H; y += 16) d += ` L ${x(y).toFixed(1)} ${y}`;
      path.setAttribute('d', d);
      L = path.getTotalLength();
      path.style.strokeDasharray = String(L);
      topEl.querySelectorAll('.stop').forEach((n) => n.remove());
      const hl = wide ? 30 : 20;
      const anchor = (y: number, fill: string, ring?: string, hollow = false) => {
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'stop');
        const cx = x(y);
        const slope = (A * Math.cos(y / 170)) / 170;
        const len = Math.hypot(slope, 1);
        const dx = (slope / len) * hl, dy = (1 / len) * hl;
        const mk = (tag: string, attrs: Record<string, string>) => {
          const n = document.createElementNS(NS, tag);
          Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
          g.appendChild(n);
          return n;
        };
        const stroke = ring ?? '#231F20';
        mk('line', { x1: String(cx - dx), y1: String(y - dy), x2: String(cx + dx), y2: String(y + dy), class: 'handle', stroke });
        mk('circle', { cx: String(cx - dx), cy: String(y - dy), r: '3', class: 'knob', stroke });
        mk('circle', { cx: String(cx + dx), cy: String(y + dy), r: '3', class: 'knob', stroke });
        mk('rect', { x: String(cx - R), y: String(y - R), width: String(R * 2), height: String(R * 2), class: 'anchor', fill: hollow ? '#FBF6EC' : fill, stroke });
        topEl.appendChild(g);
        return g as unknown as SVGElement;
      };
      const secs = STOPS.map((s) => ({ s, sec: document.getElementById(s.id) }));
      const ys = secs.map(({ sec }) => (sec ? sec.getBoundingClientRect().top + window.scrollY + 56 : 0));
      grad.innerHTML = '';
      const addStop = (off: number, color: string) => {
        const st = document.createElementNS(NS, 'stop');
        st.setAttribute('offset', String(Math.min(1, Math.max(0, off))));
        st.setAttribute('stop-color', color);
        grad.appendChild(st);
      };
      grad.setAttribute('y2', String(H));
      addStop(0, STOPS[0].color);
      secs.forEach(({ s, sec }, i) => { if (sec) addStop(ys[i] / H, s.color); });
      addStop(1, STOPS[2].color);
      stops = secs.flatMap(({ s, sec }, i) => (sec ? [{ y: ys[i], node: anchor(ys[i], s.color, 'ring' in s ? (s.ring as string) : undefined) }] : []));
      // start anchor at the top of the line, hollow like an unfinished pen path
      const startNode = anchor(10, '#FBF6EC', undefined, true);
      startNode.classList.add('on');
      head.setAttribute('r', String(Math.max(3, R - 2)));
      update();
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const progress = reduce ? 1 : Math.min(1, Math.max(0, (window.scrollY + vh * 0.6) / H));
      const drawn = L * progress;
      path.style.strokeDashoffset = String(L - drawn);
      const pt = path.getPointAtLength(drawn);
      head.setAttribute('cx', String(pt.x));
      head.setAttribute('cy', String(pt.y));
      const first = stops[0]?.y ?? 0, mid = stops[1]?.y ?? first, last = stops[2]?.y ?? mid;
      head.style.fill = pt.y <= first ? STOPS[0].color : pt.y <= mid ? mix(STOPS[0].color, STOPS[1].color, (pt.y - first) / Math.max(1, mid - first)) : pt.y <= last ? mix(STOPS[1].color, STOPS[2].color, (pt.y - mid) / Math.max(1, last - mid)) : STOPS[2].color;
      head.style.opacity = reduce || progress >= 1 ? '0' : '1';
      stops.forEach((s) => s.node.classList.toggle('on', reduce || pt.y >= s.y));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    build();
    const ro = new ResizeObserver(() => build());
    ro.observe(document.body);
    window.addEventListener('resize', build);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', build);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', build);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', build);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
    <svg ref={svg} className="solo-line" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="solo-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000" />
      </defs>
      <path d="M 0 0" />
      <circle className="head" cx="-20" cy="-20" r="3" />
    </svg>
    <svg ref={top} className="solo-line solo-top" aria-hidden="true" focusable="false" />
    </>
  );
}
