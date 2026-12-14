'use client';
import { useState } from 'react';

// Native details/summary, with aria-expanded kept in step for screen readers that do not report the open state.
export function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary aria-expanded={open}>{q}</summary>
      <p>{a}</p>
    </details>
  );
}
