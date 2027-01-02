import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { Browser } from '@/components/Browser';
import { FaqItem } from '@/components/FaqItem';
import { published } from '@/data/projects';
import type { Service } from '@/data/services';
import { siteUrl } from '@/lib/site';

export const serviceMetadata = ({ path, title, description }: Service): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, type: 'website', url: path, images: ['/opengraph-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image.png'] },
});

const structuredData = ({ path, title, description, faqs }: Service) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: title,
      serviceType: title,
      description,
      url: `${siteUrl}${path}`,
      areaServed: ['Europe', 'Gulf countries'],
      provider: { '@id': `${siteUrl}/#karim` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: title, item: `${siteUrl}${path}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
});

export function ServicePage({ service }: { service: Service }) {
  const work = service.work.flatMap((slug) => published.filter((p) => p.slug === slug));
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(service)) }} />
      <header className="case-nav">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Solo, home"><Image src="/img/logo.webp" alt="" width={138} height={40} /></Link>
          <nav className="case-nav-links" aria-label="Page navigation">
            <Link href="/" className="back" aria-label="Back to home"><LuArrowLeft aria-hidden="true" /> <span>Home</span></Link>
            <Link href="/#contact" className="btn sm">Free consultation</Link>
          </nav>
        </div>
      </header>
      <section className="case-hero" style={{ background: 'var(--yellow)', color: 'var(--ink)' }}>
        <div className="wrap case-hero-grid">
          <div>
            <h1>{service.heading}</h1>
            <p className="lead">{service.lead}</p>
          </div>
          <Image
            src="/img/karim-traveler.webp"
            alt="Cartoon of Kareem as a traveler, holding a map and a phone showing a travel website"
            width={769}
            height={1135}
            sizes="(max-width: 820px) 70vw, 340px"
            priority
            style={{ width: '100%', maxWidth: 340, height: 'auto', justifySelf: 'center' }}
          />
        </div>
      </section>
      <section className="story wrap" aria-labelledby="decide-title">
        <h2 id="decide-title">{service.intro.title}</h2>
        <p>{service.intro.text}</p>
      </section>
      <section className="story wrap" aria-labelledby="gets-title">
        <h2 id="gets-title">What your website can include</h2>
        <ul className="points">{service.points.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section className="story wrap" aria-labelledby="work-title">
        <h2 id="work-title">{service.workTitle}</h2>
        <div className="concept-row">
          {work.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="card" style={{ background: p.color, color: p.text }}>
              {p.image && <Browser src={p.image} alt={`${p.name} website`} focus={p.focus} sizes="(max-width: 820px) 90vw, 360px" />}
              <div className="card-body">
                <h3>{p.name}</h3>
                <p>{p.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="faq wrap" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions people ask.</h2>
        {service.faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
      </section>
      <section className="case-close">
        <div className="wrap">
          <p>{service.closing}</p>
          <Link href="/#contact" className="btn">Free consultation <LuArrowUpRight aria-hidden="true" /></Link>
          <Link href="/#work" className="btn ghost">See all work</Link>
        </div>
      </section>
    </main>
  );
}
