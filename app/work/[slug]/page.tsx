import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { Browser } from '@/components/Browser';
import { published } from '@/data/projects';
import { siteUrl, trim } from '@/lib/site';

export function generateStaticParams() {
  return published.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  if (!p) return {};
  const description = trim(`${p.line} A case study by Karim Rashad, Cairo.`);
  return {
    title: p.seoTitle,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.seoTitle, description, type: 'article' },
  };
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = published.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = published[i];
  const next = published[(i + 1) % published.length];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: p.name,
        description: p.detail,
        url: `${siteUrl}/work/${p.slug}`,
        image: `${siteUrl}${p.image}`,
        sameAs: p.url,
        creator: { '@id': `${siteUrl}/#karim` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: p.name, item: `${siteUrl}/work/${p.slug}` },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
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
