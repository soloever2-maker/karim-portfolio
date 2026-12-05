import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { FaApple, FaGooglePlay } from 'react-icons/fa6';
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
        sameAs: p.story?.app ? [p.url, p.story.app.appStore, p.story.app.playStore] : p.url,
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
      {p.story?.identity && (
        <section className="story wrap" aria-labelledby="story-identity">
          <h2 id="story-identity">The identity</h2>
          <div className={p.story.identity.logo ? 'story-identity' : 'story-identity no-logo'}>
            {p.story.identity.logo && (
              <div className="story-logo" style={{ background: '#F4EFE5' }}>
                <Image src={p.story.identity.logo} alt={`${p.name} logo`} width={p.story.identity.logoWidth} height={p.story.identity.logoHeight} sizes="260px" />
              </div>
            )}
            <div>
              <ul className="swatches" aria-label="Brand palette">
                {p.story.identity.palette.map((c) => (
                  <li key={c.hex}>
                    <span style={{ background: c.hex }} aria-hidden="true" />
                    <b>{c.name}</b>
                    <small>{c.hex}</small>
                  </li>
                ))}
              </ul>
              <ul className="fonts" aria-label="Typography">
                {p.story.identity.fonts.map((f) => (
                  <li key={f.name}><b>{f.name}</b><small>{f.role}</small></li>
                ))}
              </ul>
              {p.story.identity.note && <p className="identity-note">{p.story.identity.note}</p>}
              {p.story.identity.symbols && (
                <img className="symbols" src={p.story.identity.symbols.src} alt={p.story.identity.symbols.label} width={1280} height={256} loading="lazy" />
              )}
              {p.story.identity.pattern && (
                <div className="pattern" role="img" aria-label={p.story.identity.pattern.label} style={{ backgroundImage: `url(${p.story.identity.pattern.src})` }} />
              )}
            </div>
          </div>
        </section>
      )}
      {p.story?.site && (
        <section className="story wrap" aria-labelledby="story-site">
          <h2 id="story-site">The website</h2>
          <div className="story-split">
            <ul className="points">{p.story.site.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="phone"><Image src={p.story.site.mobile} alt={`${p.name} website on a phone`} width={560} height={1211} sizes="260px" /></div>
          </div>
        </section>
      )}
      {p.story?.app && (
        <section className="story wrap" aria-labelledby="story-app">
          <h2 id="story-app">The apps</h2>
          <ul className="points">{p.story.app.points.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.story.app.screens.length > 0 && (
            <div className="screens" aria-label="App screens">
              {p.story.app.screens.map((src, n) => (
                <div className="phone" key={src}><Image src={src} alt={`${p.name} app screen ${n + 1}`} width={480} height={1040} sizes="220px" /></div>
              ))}
            </div>
          )}
          <div className="store-row">
            <a className="btn" href={p.story.app.appStore} target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" /> App Store</a>
            <a className="btn ghost" href={p.story.app.playStore} target="_blank" rel="noopener noreferrer"><FaGooglePlay aria-hidden="true" /> Google Play</a>
          </div>
        </section>
      )}
      <div className="wrap next">
        <p style={{ color: 'var(--muted)' }}>Next project</p>
        <Link href={`/work/${next.slug}`}>{next.name} →</Link>
      </div>
    </main>
  );
}
