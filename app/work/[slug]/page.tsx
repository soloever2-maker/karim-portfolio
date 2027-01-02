import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { FaApple, FaGooglePlay } from 'react-icons/fa6';
import { Browser } from '@/components/Browser';
import { SystemHero, SystemStory } from '@/components/SystemStory';
import { ClientWords } from '@/components/ClientWords';
import { published } from '@/data/projects';
import { siteUrl, trim, fit } from '@/lib/site';
import { fontFamilyFor } from '@/lib/caseFonts';

export function generateStaticParams() {
  return published.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  if (!p) return {};
  const description = trim(`${p.line} A case study by Kareem Rashad, Cairo.`);
  return {
    title: p.seoTitle,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.seoTitle, description, type: 'article', url: `/work/${p.slug}` },
    twitter: { card: 'summary_large_image', title: p.seoTitle, description },
  };
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = published.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = published[i];
  const next = published[(i + 1) % published.length];
  const prev = published[(i - 1 + published.length) % published.length];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: p.name,
        description: p.detail,
        url: `${siteUrl}/work/${p.slug}`,
        image: `${siteUrl}${p.image}`,
        abstract: p.line,
        genre: p.sector,
        keywords: [...p.categories.map((c) => `${c} design`), p.sector],
        inLanguage: 'en',
        isPartOf: { '@id': `${siteUrl}/#website` },
        sameAs: p.paused || p.internal ? undefined : p.story?.app ? [p.url, p.story.app.appStore, p.story.app.playStore] : p.url,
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

  const system = p.story?.system;
  const live = !p.own && !p.paused && !p.internal;
  const id = p.story?.identity;
  const tileBg = id?.tile ?? '#F4EFE5';
  const lead = id && (id.logo || id.symbols || id.pattern);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="case-nav">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Solo, home"><Image src="/img/logo.webp" alt="" width={138} height={40} /></Link>
          <nav className="case-nav-links" aria-label="Case navigation">
            <Link href="/#work" className="back" aria-label="Back to all work"><LuArrowLeft aria-hidden="true" /> <span>All work</span></Link>
            <Link href="/#contact" className="btn sm">Free consultation</Link>
          </nav>
        </div>
      </header>
      <section className="case-hero" style={{ background: p.color, color: p.text }}>
        <div className="wrap">
          <div className={lead ? 'case-hero-grid' : undefined}>
            <div>
              <div className="tags">{p.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
              <h1>{p.name}</h1>
              <p className="lead">{p.line}</p>
            </div>
            {lead && id && (
              <div className="case-tile" style={{ background: tileBg }}>
                <div className="case-tile-media">
                {id.pattern && <div className="case-tile-pattern" role="img" aria-label={id.pattern.label} style={{ backgroundImage: `url(${id.pattern.src})` }} />}
                {id.logo && <Image src={id.logo} alt={`${p.name} logo`} {...fit(id.logoWidth ?? 400, id.logoHeight ?? 400, 260)} priority />}
                {!id.logo && id.symbols && <img className="wide" src={id.symbols.src} alt={id.symbols.label} width={1280} height={256} />}
                </div>
                <div className="case-tile-palette" aria-hidden="true">{id.palette.map((c) => <span key={c.hex} style={{ background: c.hex }} />)}</div>
              </div>
            )}
          </div>
          {system && <SystemHero story={system} />}
          {!system && !lead && p.image && <Browser src={p.image} alt={p.imageAlt ?? `${p.name} website`} focus={p.focus} preview={p.websitePreview} sizes="(max-width: 1120px) 90vw, 1070px" priority />}
        </div>
      </section>
      <dl className="wrap facts">
        <div><dt>Role</dt><dd>{p.categories.join(' · ')}</dd></div>
        <div><dt>Status</dt><dd>{p.status}</dd></div>
        <div><dt>Sector</dt><dd>{p.sector}</dd></div>
        {p.internal && <div><dt>Client</dt><dd>{p.internal.client}</dd></div>}
        {p.internal && <div><dt>Team</dt><dd>{p.internal.team}</dd></div>}
        {live && <div><dt>Live</dt><dd><a href={p.url} target="_blank" rel="noopener noreferrer">Visit website</a></dd></div>}
      </dl>
      <div className="wrap case-body">
        <h2>The project</h2>
        <p>{p.detail}</p>
        {p.body?.map((t) => <p key={t}>{t}</p>)}
      </div>
      {system && <SystemStory story={system} />}
      {id && (
        <section className="story wrap" aria-labelledby="story-identity">
          <h2 id="story-identity">The identity</h2>
          <div className={id.logo ? 'story-identity' : 'story-identity no-logo'}>
            {id.logo && (
              <div className="story-logo" style={{ background: tileBg }}>
                <Image src={id.logo} alt={`${p.name} logo`} {...fit(id.logoWidth ?? 400, id.logoHeight ?? 400, 200)} />
              </div>
            )}
            <div>
              <ul className="swatches" data-count={id.palette.length} aria-label="Brand palette">
                {id.palette.map((c) => (
                  <li key={c.hex}>
                    <span style={{ background: c.hex }} aria-hidden="true" />
                    <b>{c.name}</b>
                    <small>{c.hex}</small>
                  </li>
                ))}
              </ul>
              {id.fonts.length > 0 && (
                <ul className="fonts" aria-label="Typography">
                  {id.fonts.map((f) => (
                    <li key={f.name}>
                      <b style={{ fontFamily: fontFamilyFor(f.name) }}>{f.name}</b>
                      {/arabic/i.test(f.role) && <span className="font-sample" lang="ar" dir="rtl" style={{ fontFamily: fontFamilyFor(f.name) }}>أهلاً بكم</span>}
                      <small>{f.role}</small>
                    </li>
                  ))}
                </ul>
              )}
              {id.note && <p className="identity-note">{id.note}</p>}
              {id.symbols && id.logo && (
                <img className="symbols" src={id.symbols.src} alt={id.symbols.label} width={1280} height={256} loading="lazy" />
              )}
              {id.pattern && (
                <div className="pattern" role="img" aria-label={id.pattern.label} style={{ backgroundImage: `url(${id.pattern.src})` }} />
              )}
            </div>
          </div>
        </section>
      )}
      {(p.story?.site || (lead && p.image)) && (
        <section className="story wrap" aria-labelledby="story-site">
          <h2 id="story-site">The website</h2>
          <div className="story-site">
            {lead && p.image && <Browser src={p.image} alt={p.imageAlt ?? `${p.name} website`} focus={p.focus} preview={p.websitePreview} sizes="(max-width: 1120px) 90vw, 1070px" />}
            {p.story?.site && (
              <div className="story-split">
                <ul className="points">{p.story.site.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="phone"><Image src={p.story.site.mobile} alt={`${p.name} website on a phone`} width={234} height={506} /></div>
              </div>
            )}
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
                <div className="phone" key={src}><Image src={src} alt={`${p.name} app screen ${n + 1}`} width={194} height={420} /></div>
              ))}
            </div>
          )}
          <div className="store-row">
            <a className="btn" href={p.story.app.appStore} target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" /> App Store</a>
            <a className="btn ghost" href={p.story.app.playStore} target="_blank" rel="noopener noreferrer"><FaGooglePlay aria-hidden="true" /> Google Play</a>
          </div>
        </section>
      )}
      {p.quote && (
        <section className="story wrap" aria-labelledby="story-words">
          <h2 id="story-words">In the client&apos;s words</h2>
          <ClientWords quote={p.quote} color={p.color} tile={tileBg} />
        </section>
      )}
      <section className="case-close">
        <div className="wrap">
          <p>Want something like this for your {system ? 'team' : 'brand'}?</p>
          <Link href="/#contact" className="btn">Free consultation</Link>
          {live && <a className="btn ghost" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site <LuArrowUpRight aria-hidden="true" /></a>}
        </div>
      </section>
      <nav className="case-pager" aria-label="More projects">
        <Link href={`/work/${prev.slug}`} className="pager-link pager-prev" rel="prev" style={{ background: prev.color, color: prev.text }}>
          <small>Previous project</small>
          <b>←&nbsp;{prev.name}</b>
        </Link>
        <Link href={`/work/${next.slug}`} className="pager-link pager-next" rel="next" style={{ background: next.color, color: next.text }}>
          <small>Next project</small>
          <b>{next.name}&nbsp;→</b>
        </Link>
      </nav>
    </main>
  );
}
