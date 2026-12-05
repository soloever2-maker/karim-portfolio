import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { Browser } from '@/components/Browser';
import { published } from '@/data/projects';

export function generateStaticParams() {
  return published.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | Karim Rashad`, description: p.line } : {};
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = published.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = published[i];
  const next = published[(i + 1) % published.length];

  return (
    <main>
      <section className="case-hero" style={{ background: p.color, color: p.text }}>
        <div className="wrap">
          <Link href="/#work" className="back"><LuArrowLeft aria-hidden="true" /> All work</Link>
          <div className="tags">{p.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
          <h1>{p.name}</h1>
          <p className="lead">{p.line}</p>
          <Browser src={p.image!} alt={`${p.name} website`} focus={p.focus} sizes="(max-width: 1120px) 90vw, 1070px" priority />
        </div>
      </section>
      <div className="wrap case-body">
        <div>
          <h2>The project</h2>
          <p>{p.detail}</p>
        </div>
        <div>
          <h2>See it live</h2>
          <p style={{ marginBottom: 18 }}>Open the real website and click around.</p>
          <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit website <LuArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap next">
        <p style={{ color: 'var(--muted)' }}>Next project</p>
        <Link href={`/work/${next.slug}`}>{next.name} →</Link>
      </div>
    </main>
  );
}
