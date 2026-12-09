import { ImageResponse } from 'next/og';
import { published } from '@/data/projects';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return published.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  const bg = p?.color ?? '#FBF6EC';
  const fg = p?.text ?? '#231F20';
  const palette = p?.story?.identity?.palette ?? [];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: bg, color: fg, padding: 72 }}>
        <div style={{ display: 'flex', fontSize: 30, opacity: 0.85 }}>{p ? p.categories.join('  ·  ') : 'Kareem Rashad'}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.05, display: 'flex' }}>{p?.name ?? 'Kareem Rashad'}</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
            {palette.map((c) => (
              <div key={c.hex} style={{ width: 84, height: 84, borderRadius: 20, background: c.hex, display: 'flex' }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30 }}>Kareem Rashad · Brand identity and websites, Cairo</div>
      </div>
    ),
    size,
  );
}
