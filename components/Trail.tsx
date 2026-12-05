import Image from 'next/image';

export type TrailItem = { src: string; color: string; sticker?: boolean };

const TILTS = [-3, 2, -2, 3];

export function Trail({ items }: { items: TrailItem[] }) {
  const row = [...items, ...items];
  return (
    <div className="trail" aria-hidden="true">
      <div className="trail-track">
        {row.map((it, i) => (
          <div
            key={`${it.src}-${i}`}
            className={it.sticker ? 'trail-item sticker' : 'trail-item'}
            style={{ borderColor: it.color, background: it.color, transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
          >
            <Image src={it.src} alt="" fill sizes="300px" style={{ objectFit: 'cover', objectPosition: it.sticker ? 'center 30%' : 'center' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
