'use client';
import { useState } from 'react';

export function Consult({ whatsapp, email }: { whatsapp: string; email: string }) {
  const [idea, setIdea] = useState('');
  const [copied, setCopied] = useState(false);
  // For computers with no email app set up: copy the address to paste into any webmail.
  const copy = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };
  const text = idea.trim()
    ? `Hi Kareem, I'd like a free consultation. About my project: ${idea.trim()}`
    : "Hi Kareem, I'd like a free consultation about my project.";
  const waHref = `${whatsapp}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent('Free consultation')}&body=${encodeURIComponent(text)}`;
  return (
    <form className="consult" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="idea">Tell me about your project (optional)</label>
      <textarea id="idea" rows={3} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A brand, a website, or just an idea" />
      <div className="consult-actions">
        <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">Free consultation on WhatsApp</a>
        <a className="btn ghost" href={mailHref}>Or by email</a>
      </div>
      <p className="consult-note">
        Your message opens ready to send, in WhatsApp or your email app. No email app?{' '}
        <button type="button" className="copy-mail" onClick={copy}>{copied ? 'Copied ✓' : `Copy ${email}`}</button>
        <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
      </p>
    </form>
  );
}
