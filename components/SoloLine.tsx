'use client';
import { useEffect, useRef } from 'react';

const STOPS = [
  { id: 'work', color: '#F26B4E' },
  { id: 'about', color: '#F4B63F' },
  { id: 'contact', color: '#2F5BEA', ring: '#FBF6EC' },
];
const NS = 'http://www.w3.org/2000/svg';

// One continuous line that draws itself down the page edge. The three Solo dots
// (same colors and order as the logo and the menu) land beside Work, About and Contact.
export function SoloLine() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = el.querySelector('path') as SVGPathElement;
    const head = el.querySelector('.head') as SVGCircleElement;
    el.querySelectorAll('.stop').forEach((n) => n.remove());

    let H = 0, L = 1, X0 = 12, A = 3, R = 5;
    let stops: { y: number; node: SVGCircleElement }[] = [];
    const x = (y: number) => X0 + A * Math.sin(y / 170);

    const build = () => {
      const vw = document.documentElement.clientWidth;
      H = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      const gutter = Math.max(0, (vw - 1120) / 2);
      const wide = gutter >= 70;
      X0 = wide ? gutter * 0.5 : 12;
      A = wide ? 12 : 3;
      R = wide ? 7 : 5;
      el.setAttribute('height', String(H));
      el.setAttribute('viewBox', `0 0 ${vw} ${H}`);
      el.setAttribute('width', String(vw));
      let d = `M ${x(0)} 0`;
      for (let y = 16; y <= H; y += 16) d += ` L ${x(y).toFixed(1)} ${y}`;
      path.setAttribute('d', d);
      L = path.getTotalLength();
      path.style.strokeDasharray = String(L);
      el.querySelectorAll('.stop').forEach((n) => n.remove());
      stops = STOPS.flatMap((s) => {
        const sec = document.getElementById(s.id);
        if (!sec) return [];
        const y = sec.getBoundingClientRect().top + window.scrollY + 56;
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('class', 'stop');
        c.setAttribute('cx', x(y).toFixed(1));
        c.setAttribute('cy', String(y));
        c.setAttribute('r', String(R));
        c.setAttribute('fill', s.color);
        if ('ring' in s) c.style.stroke = s.ring as string;
        el.appendChild(c);
        return [{ y, node: c }];
      });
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
    <svg ref={svg} className="solo-line" aria-hidden="true" focusable="false">
      <path d="M 0 0" />
      <circle className="head" cx="-20" cy="-20" r="3" />
    </svg>
  );
}
