'use client';
import { useEffect, useRef, useState } from 'react';
import { LuX } from 'react-icons/lu';

const KEY = 'welcome-popup-seen';

export function WelcomePopup({ whatsapp, email }: { whatsapp: string; email: string }) {
  const [open, setOpen] = useState(false);
  const [mail, setMail] = useState('');
  const [phone, setPhone] = useState('');
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(KEY) === '1'; } catch { /* storage blocked */ }
    if (seen) return;
    const t = window.setTimeout(() => {
      setOpen(true);
      try { localStorage.setItem(KEY, '1'); } catch { /* storage blocked */ }
    }, 2500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;

  const details = [mail.trim() && `Email: ${mail.trim()}`, phone.trim() && `Phone: ${phone.trim()}`].filter(Boolean).join('. ');
  const text = `Hi Karim, I'd like a free consultation about my project.${details ? ` ${details}.` : ''}`;
  const waHref = `${whatsapp}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent('Free consultation')}&body=${encodeURIComponent(text)}`;

  return (
    <div className="welcome-backdrop" onClick={() => setOpen(false)}>
      <div className="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="welcome-close" onClick={() => setOpen(false)} aria-label="Close"><LuX aria-hidden="true" /></button>
        <h2 id="welcome-title">Get a free consultation.</h2>
        <p>Leave your email and phone number, then reach me on WhatsApp or by email.</p>
        <label htmlFor="wp-mail">Email</label>
        <input ref={first} id="wp-mail" type="email" autoComplete="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="you@example.com" />
        <label htmlFor="wp-phone">Phone number</label>
        <input id="wp-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 ..." />
        <div className="welcome-actions">
          <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="btn ghost" href={mailHref}>Email</a>
        </div>
      </div>
    </div>
  );
}
