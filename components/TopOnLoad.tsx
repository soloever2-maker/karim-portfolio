'use client';
import { useEffect } from 'react';

export const WORK_RETURN = 'work-return';
export type WorkReturn = { slug: string; filter: string; offset: number };
declare global { interface Window { __workReturn?: WorkReturn } }

// Remember when the browser's back/forward buttons were used, so the home page can tell "coming back" from "a fresh visit".
let poppedAt = 0;
let firstMount = true;
if (typeof window !== 'undefined') window.addEventListener('popstate', () => { poppedAt = Date.now(); });

function readReturn(): WorkReturn | null {
  try {
    const raw = sessionStorage.getItem(WORK_RETURN);
    return raw ? (JSON.parse(raw) as WorkReturn) : null;
  } catch {
    return null;
  }
}

function scrollToSection(el: HTMLElement | null, offset = 0) {
  if (!el) return;
  const go = () => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'instant' });
  go();
  // once more after layout settles (fonts, images), so we land on the same spot
  requestAnimationFrame(() => requestAnimationFrame(go));
  window.setTimeout(go, 250);
}

// A fresh visit opens at the top. Coming back from a project (browser back, or the "All work" link)
// returns to the Selected work section with the same project in view.
// In-page menu links never add #section to the address.
export function TopOnLoad() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const viaBack = Date.now() - poppedAt < 3000 || (firstMount && nav?.type === 'back_forward');
    const viaHash = window.location.hash === '#work';
    // A link from another page of this site (/#contact, /#faq) goes to that section. A page loaded with a #hash still opens at the top.
    const freshLoad = firstMount && !!nav && new URL(nav.name).pathname === window.location.pathname;
    const section = !freshLoad && window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    firstMount = false;
    if (window.location.hash) history.replaceState(history.state, '', window.location.pathname + window.location.search);

    const back = viaBack || viaHash ? readReturn() : null;
    if (back) {
      window.__workReturn = back;
      scrollToSection(document.getElementById('work'), back.offset);
    } else if (viaHash) {
      scrollToSection(document.getElementById('work'));
    } else if (section) {
      if (section instanceof HTMLDetailsElement) section.open = true;
      scrollToSection(section);
    } else {
      window.scrollTo(0, 0);
    }

    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      const r = readReturn();
      if (r) scrollToSection(document.getElementById('work'), r.offset);
      else window.scrollTo(0, 0);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const target = document.getElementById(a.getAttribute('href')!.slice(1));
      if (!target) return;
      e.preventDefault();
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.scrollIntoView();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    window.addEventListener('pageshow', onShow);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('pageshow', onShow);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
