'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { IconType } from 'react-icons';
import {
  LuBrush, LuChevronDown, LuSend, LuCopy, LuCheck, LuHammer, LuHand, LuLayers, LuMessageCircle, LuSunrise, LuTreePalm,
  LuPanelLeftClose, LuPanelLeftOpen, LuSearch, LuSmile, LuX,
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { retreatService, travelService } from '@/data/services';
import { guideOn, setGuide, subscribeGuide } from '@/lib/guidePref';

type MenuProject = { slug: string; name: string; words: string; colors: string[] };
type Props = { projects: MenuProject[]; questions: string[]; email: string; whatsapp: string };
type Section = { id: string; label: string; words: string; paint: string; light?: boolean; Icon: IconType };

// Each section is a paint chip from the site's own palette.
const SECTIONS: Section[] = [
  { id: 'top', label: 'Start', words: 'home hero intro', paint: 'var(--coral)', Icon: LuHand },
  { id: 'work', label: 'Work', words: 'projects portfolio case studies', paint: 'var(--yellow)', Icon: LuLayers },
  { id: 'approach', label: 'Approach', words: 'process steps identity website launch how i work experience', paint: 'var(--mint)', Icon: LuBrush },
  { id: 'about', label: 'About', words: 'kareem rashad cairo who', paint: 'var(--lilac)', Icon: LuSmile },
  { id: 'in-progress', label: 'In progress', words: 'building now concepts zad outfit', paint: 'var(--peach)', Icon: LuHammer },
  { id: 'faq', label: 'Questions', words: 'faq answers help', paint: '#FFF1CF', Icon: LuMessageCircle },
  { id: 'contact', label: 'Contact', words: 'consultation hire whatsapp email', paint: 'var(--cobalt)', light: true, Icon: LuSend },
];
const SERVICES = [
  { ...travelService, Icon: LuTreePalm },
  { ...retreatService, Icon: LuSunrise },
];
const SLIM_KEY = 'solo-menu-slim';

const stripes = (colors: string[]) =>
  `linear-gradient(90deg, ${colors.map((c, i) => `${c} ${(i / colors.length) * 100}% ${((i + 1) / colors.length) * 100}%`).join(', ')})`;

export function SwatchMenu({ projects, questions, email, whatsapp }: Props) {
  const path = usePathname();
  const home = path === '/';
  const dialog = useRef<HTMLDialogElement>(null);
  const tab = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [slim, setSlim] = useState(false);
  const [section, setSection] = useState('top');
  const [workOpen, setWorkOpen] = useState(true);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const guide = useSyncExternalStore(subscribeGuide, guideOn, () => true);
  const pinned = slim; // the slim strip stands beside the page, which keeps scrolling

  const project = projects.find((p) => path === `/work/${p.slug}`);
  const here = home ? SECTIONS.find((s) => s.id === section)?.label ?? 'Start'
    : project ? 'Work' : SERVICES.find((s) => s.path === path)?.menuLabel ?? null;

  useEffect(() => {
    try { setSlim(localStorage.getItem(SLIM_KEY) === '1'); } catch {}
  }, []);

  // Which section the visitor is in, and whether the tab should tuck in (scrolling down on a small screen) or leave (end of the page).
  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) { setTucked(y > last && y > 200); last = y; }
      setAtTop(y < 160);
      const end = document.querySelector('.foot-bottom');
      setAtEnd(!!end && end.getBoundingClientRect().top < window.innerHeight);
      if (!home) return;
      let now = 'top';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) now = s.id;
      }
      setSection(now);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [home, path]);

  // The native dialog gives the focus trap, Escape and the inert page. The pinned strip is the same dialog, not modal.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (!open) { if (d.open) d.close(); return; }
    if (d.open) d.close();
    if (pinned) d.show();
    else d.showModal();
    const root = document.documentElement.classList;
    root.add(pinned ? 'sm-dock' : 'sm-lock');
    if (pinned) window.dispatchEvent(new Event('resize')); // the page moved aside, so the guide has to find its place again
    return () => {
      root.remove('sm-dock', 'sm-lock');
      if (pinned) window.dispatchEvent(new Event('resize'));
    };
  }, [open, pinned]);

  const close = useCallback((moving = false) => {
    setOpen(false);
    setQuery('');
    if (!moving) window.setTimeout(() => tab.current?.focus({ preventScroll: true }), 0);
  }, []);

  useEffect(() => {
    if (!open || !pinned) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, pinned, close]);

  const toggleSlim = () => {
    const next = !slim;
    setSlim(next);
    setQuery('');
    try { localStorage.setItem(SLIM_KEY, next ? '1' : '0'); } catch {}
  };

  const picked = () => { if (!pinned) close(true); };
  // On the home page a section link scrolls (TopOnLoad handles #links); from any other page it goes home first.
  const sectionHref = (id: string) => (id === 'top' ? '/' : home ? `#${id}` : `/#${id}`);
  const toTop = () => { if (home) window.scrollTo({ top: 0 }); };

  const copy = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }).catch(() => {});
  };

  const results = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    const all = [
      ...SECTIONS.map((s) => ({ key: s.id, label: s.label, kind: 'Section', text: `${s.label} ${s.words}`, href: sectionHref(s.id), paint: s.paint, top: s.id === 'top' })),
      ...SERVICES.map((s) => ({ key: s.path, label: s.menuLabel, kind: 'Page', text: `${s.menuLabel} ${s.menuWords}`, href: s.path, paint: 'var(--yellow)', top: false })),
      ...projects.map((p) => ({ key: p.slug, label: p.name, kind: 'Project', text: `${p.name} ${p.words}`, href: `/work/${p.slug}`, paint: stripes(p.colors), top: false })),
      ...questions.map((q, i) => ({ key: `q${i}`, label: q, kind: 'Question', text: q, href: sectionHref(`faq-${i + 1}`), paint: '#FFF1CF', top: false })),
    ];
    return all.filter((r) => words.every((w) => r.text.toLowerCase().includes(w)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, projects, questions, home]);

  const go = (href: string, top: boolean) => ({ href, onClick: () => { if (top) toTop(); picked(); } });

  return (
    <>
      <button
        ref={tab}
        type="button"
        className={`sm-tab${home && atTop ? ' first' : ''}${tucked ? ' tucked' : ''}${open || atEnd ? ' away' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={here ? `Menu. You are at: ${here}` : 'Menu'}
        inert={open || atEnd}
        onClick={() => setOpen(true)}
      >
        <span className="sm-dots" aria-hidden="true"><i /><i /><i /></span>
        <b aria-hidden="true">Menu</b>
        <span className="sm-here" aria-hidden="true"><span>{here}</span></span>
      </button>

      <dialog
        ref={dialog}
        className={`sm-sheet${slim ? ' slim' : ''}`}
        aria-label="Site menu"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === dialog.current) close(); }}
      >
        <div className="sm-page">
          <div className="sm-head">
            {!slim && <Link {...go('/', true)} className="sm-logo" aria-label="Solo by Kareem Rashad, home"><Image src="/img/logo.webp" alt="" width={152} height={44} /></Link>}
            <button type="button" className="sm-tool" onClick={toggleSlim} aria-label={slim ? 'Show names' : 'Show colors only'} title={slim ? 'Show names' : 'Show colors only'}>
              {slim ? <LuPanelLeftOpen aria-hidden="true" /> : <LuPanelLeftClose aria-hidden="true" />}
            </button>
            <button type="button" className="sm-tool" onClick={() => close()} aria-label="Close the menu" title="Close the menu"><LuX aria-hidden="true" /></button>
          </div>

          {!slim && (
            <form className="sm-find" role="search" onSubmit={(e) => { e.preventDefault(); dialog.current?.querySelector<HTMLAnchorElement>('.sm-results a')?.click(); }}>
              <LuSearch aria-hidden="true" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “retreat” or “logo”" aria-label="Search projects, sections and questions" autoComplete="off" />
            </form>
          )}

          <nav className="sm-scroll" aria-label="Site">
            {results ? (
              <>
                <p className="sr-only" aria-live="polite">{results.length} results</p>
                {results.length === 0 && <div className="sm-none"><Image src="/char/karim-search.webp" alt="" width={190} height={320} /><p>Nothing by that name. Ask Kareem directly, the address is just below.</p></div>}
                <ul className="sm-results">
                  {results.map((r) => (
                    <li key={r.key}><Link {...go(r.href, r.top)} className="sm-row"><span className="sm-chip" style={{ background: r.paint }} aria-hidden="true" /><span className="sm-name">{r.label}<small>{r.kind}</small></span></Link></li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="sm-list">
                {SECTIONS.map(({ id, label, paint, light, Icon }) => {
                  const current = home ? section === id : id === 'work' && !!project;
                  const style = { ['--paint' as string]: paint, ['--on' as string]: light ? '#fff' : 'var(--ink)' };
                  return (
                    <li key={id} style={style}>
                      <div className={`sm-line${current ? ' current' : ''}`}>
                        <Link {...go(sectionHref(id), id === 'top')} className="sm-row" aria-current={current ? (home ? 'location' : 'true') : undefined} aria-label={slim ? label : undefined} title={slim ? label : undefined}>
                          <span className="sm-chip" aria-hidden="true"><Icon /></span>
                          {!slim && <span className="sm-name">{label}</span>}
                        </Link>
                        {!slim && id === 'work' && (
                          <button type="button" className="sm-fold" aria-expanded={workOpen} aria-controls="sm-projects" aria-label="Projects" onClick={() => setWorkOpen(!workOpen)}><LuChevronDown aria-hidden="true" /></button>
                        )}
                      </div>
                      {!slim && id === 'work' && workOpen && (
                        <ul className="sm-projects" id="sm-projects">
                          {projects.map((p) => (
                            <li key={p.slug}>
                              <Link {...go(`/work/${p.slug}`, false)} aria-current={project?.slug === p.slug ? 'page' : undefined}>
                                <span className="sm-stripes" style={{ background: stripes(p.colors) }} aria-hidden="true" />{p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
                {SERVICES.map(({ path, menuLabel, Icon }) => (
                  <li key={path} style={{ ['--paint' as string]: 'var(--bg)', ['--on' as string]: 'var(--ink)' }}>
                    <div className={`sm-line${here === menuLabel ? ' current' : ''}`}>
                      <Link {...go(path, false)} className="sm-row" aria-current={here === menuLabel ? 'page' : undefined} aria-label={slim ? menuLabel : undefined} title={slim ? menuLabel : undefined}>
                        <span className="sm-chip" aria-hidden="true"><Icon /></span>
                        {!slim && <span className="sm-name">{menuLabel}</span>}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </nav>

          <div className="sm-foot">
            {!slim && (
              <button type="button" className="sm-guide" role="switch" aria-checked={guide} onClick={() => setGuide(!guide)}>
                Guide <span className="sm-switch" aria-hidden="true"><i /></span>
              </button>
            )}
            <div className="sm-write">
              <a href={`mailto:${email}`} className="sm-mail" aria-label={slim ? `Email ${email}` : undefined} title={slim ? email : undefined}>
                <span className="sm-face" aria-hidden="true"><Image src="/char/karim-hello.webp" alt="" width={48} height={48} /></span>
                {!slim && <span className="sm-name">Write to Kareem<small>{email}</small></span>}
              </a>
              {!slim && (
                <>
                  <button type="button" className="sm-tool" onClick={copy} aria-label="Copy the email address" title="Copy the email address">{copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}</button>
                  <a className="sm-tool" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp aria-hidden="true" /></a>
                  <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
