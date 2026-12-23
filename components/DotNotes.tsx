'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { LuX } from 'react-icons/lu';
import { caseNotes, dotArt, homeNotes, travelNotes, type Note } from '@/data/notes';
import { notesOn, setNotes, subscribeNotes } from '@/lib/notesPref';

const SETTLE = 160; // wait for the scroll to rest, so notes never flash past

type Spot = { note: Note; x: number; y: number; w: number; h: number };

const notesFor = (path: string) =>
  path === '/' ? homeNotes : path.startsWith('/work/') ? caseNotes : path === '/travel-website-design' ? travelNotes : null;

// The box to mark: the word itself for a ring, the last line of a heading for an underline.
function inkBox(el: Element, note: Note) {
  const range = document.createRange();
  range.selectNodeContents(el);
  if (note.mark === 'loop') return range.getBoundingClientRect();
  const lines = Array.from(range.getClientRects());
  const bottom = Math.max(...lines.map((r) => r.bottom));
  const last = lines.filter((r) => bottom - r.bottom < r.height / 2);
  const left = Math.min(...last.map((r) => r.left));
  const top = Math.min(...last.map((r) => r.top));
  return new DOMRect(left, top, Math.max(...last.map((r) => r.right)) - left, bottom - top);
}

const linePath = (w: number) => `M3 7 C ${w * 0.25} 1, ${w * 0.45} 11, ${w * 0.62} 5 S ${w * 0.9} 3, ${w - 3} 8`;
const loopPath = (w: number, h: number) =>
  `M${w * 0.62} 5 C ${w * 0.2} -2, 2 ${h * 0.2}, 4 ${h * 0.56} S ${w * 0.3} ${h - 2}, ${w * 0.58} ${h - 4} S ${w - 2} ${h * 0.8}, ${w - 4} ${h * 0.45} S ${w * 0.7} 4, ${w * 0.42} 9`;

// The note of the section in view: the last one whose heading has come up past the middle of the screen.
function findSpot(notes: Note[]): Spot | null {
  let found: { note: Note; el: Element } | null = null;
  for (const note of notes) {
    const el = document.querySelector(note.at);
    if (!el) continue;
    if (!found || el.getBoundingClientRect().top < window.innerHeight * 0.6) found = { note, el };
  }
  if (!found) return null;
  const r = inkBox(found.el, found.note);
  return { note: found.note, x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) };
}

export function DotNotes() {
  const path = usePathname();
  const on = useSyncExternalStore(subscribeNotes, notesOn, () => true);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [hushed, setHushed] = useState<string | null>(null);
  const notes = notesFor(path);

  useEffect(() => {
    setSpot(null);
    setHushed(null);
    if (!on || !notes) return;
    const look = () => {
      const next = findSpot(notes);
      setSpot((old) => (old && next && old.note === next.note && old.x === next.x && old.y === next.y && old.w === next.w ? old : next));
    };
    let timer = window.setTimeout(look, 400);
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(look, SETTLE);
    };
    window.addEventListener('scroll', settle, { passive: true });
    const size = new ResizeObserver(settle);
    size.observe(document.body);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', settle);
      size.disconnect();
    };
  }, [on, notes]);

  if (!notes) return null;
  const note = spot?.note;
  const loop = note?.mark === 'loop';
  const mw = spot ? (loop ? spot.w + 36 : spot.w) : 0;
  const mh = spot && loop ? spot.h + 16 : 14;
  return (
    <>
      {on && spot && note && (
        <svg key={note.at} className={`dn-mark dn-ink-${note.dot}`} aria-hidden="true" width={mw} height={mh} style={{ left: loop ? spot.x - 18 : spot.x, top: loop ? spot.y - 8 : spot.y + spot.h - 2 }}>
          <path d={loop ? loopPath(mw, mh) : linePath(mw)} pathLength={1} />
        </svg>
      )}
      <aside className="dn-dock" aria-label="Guide">
        {on && note && (
          <div className="dn-say" key={note.at}>
            {hushed !== note.at && (
              <p className="dn-bubble">
                {note.say}
                <button type="button" aria-label="Close this note" onClick={() => setHushed(note.at)}><LuX aria-hidden="true" /></button>
              </p>
            )}
            <button type="button" className="dn-char" aria-label={hushed === note.at ? 'Show the note again' : 'Close this note'} onClick={() => setHushed(hushed === note.at ? null : note.at)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dotArt[note.dot]} alt="" width={112} height={86} />
            </button>
          </div>
        )}
        <button type="button" className="dn-toggle" role="switch" aria-checked={on} onClick={() => setNotes(!on)}>
          Guide <span className="sm-switch" aria-hidden="true"><i /></span>
        </button>
      </aside>
    </>
  );
}
