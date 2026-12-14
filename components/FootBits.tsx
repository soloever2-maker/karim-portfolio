'use client';
import { useEffect, useState } from 'react';

function cairoNow() {
  const d = new Date();
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
  const h = Number(time.slice(0, 2));
  const mood =
    h < 8 ? 'Probably asleep. Your message will be first in the morning.'
    : h < 12 ? 'Coffee in hand. Good time to say hello.'
    : h < 18 ? 'Deep in a project. Replies within the day.'
    : 'Still around. Replies by tomorrow at the latest.';
  return { time, mood, awake: h >= 8 };
}

export function CairoClock() {
  const [now, setNow] = useState<ReturnType<typeof cairoNow> | null>(null);
  useEffect(() => {
    setNow(cairoNow());
    const t = setInterval(() => setNow(cairoNow()), 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="clock" aria-live="off">
      <span className={now?.awake === false ? 'pulse sleep' : 'pulse'} aria-hidden="true" />
      <span><b>Cairo {now?.time ?? '--:--'}</b> <span className="clock-mood">{now?.mood ?? 'Replies within a day.'}</span></span>
    </p>
  );
}

export function Swatch({ name, hex, role }: { name: string; hex: string; role: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="swatch"
      onClick={() => {
        navigator.clipboard?.writeText(hex).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        });
      }}
      aria-label={`${name} ${hex}, copy colour`}
    >
      <span className="chip" style={{ background: hex }} aria-hidden="true" />
      <span className="swatch-text">
        <b>{name}</b>
        <small>{copied ? 'Copied ✓' : <><span className="swatch-hex">{hex}</span><span className="swatch-role">{role}</span></>}</small>
      </span>
    </button>
  );
}
