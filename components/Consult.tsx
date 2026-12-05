'use client';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

export function Consult({ whatsapp }: { whatsapp: string }) {
  const [idea, setIdea] = useState('');
  const text = idea.trim()
    ? `Hi Karim, I'd like a free consultation. About my project: ${idea.trim()}`
    : "Hi Karim, I'd like a free consultation about my project.";
  const href = `${whatsapp}?text=${encodeURIComponent(text)}`;
  return (
    <form className="consult" onSubmit={(e) => { e.preventDefault(); window.open(href, '_blank', 'noopener,noreferrer'); }}>
      <label htmlFor="idea">Tell me about your project (optional)</label>
      <textarea id="idea" rows={3} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A brand, a website, or just an idea" />
      <button type="submit" className="btn"><FaWhatsapp aria-hidden="true" /> Get a free consultation</button>
      <p className="consult-note">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
