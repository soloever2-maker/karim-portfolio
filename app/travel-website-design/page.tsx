import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import { Browser } from '@/components/Browser';
import { FaqItem } from '@/components/FaqItem';
import { published } from '@/data/projects';
import { siteUrl } from '@/lib/site';

const path = '/travel-website-design';
const title = 'Travel Website Design';
const description =
  'Travel website design for tour companies, camps and retreat brands: identity, itineraries, booking and WhatsApp. Working with Europe and the Gulf.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, type: 'website', url: path, images: ['/opengraph-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image.png'] },
};

const work = ['travel-legends-egypt', 'white-desert-trips', 'nefertiti-retreats', 'solo-retreats', 'leley-camp']
  .flatMap((slug) => published.filter((p) => p.slug === slug));

const points = [
  'A brand identity first, when you need one: logo, colors, typography and tone of voice.',
  'Trip pages with day-by-day itineraries, what is included and the best time to go.',
  'A booking form and WhatsApp, so travelers can talk to a person before they book.',
  'More than one language, when your travelers need it.',
  'A simple dashboard to edit trips and follow booking requests.',
  'Built with Next.js to be fast, search-friendly and easy to use on a phone.',
];

const faqs = [
  {
    q: 'Do you work with travel companies in Europe and the Gulf?',
    a: 'Yes. I am based in Cairo and work remotely, in English or Arabic.',
  },
  {
    q: 'Can travelers book or ask through the website?',
    a: 'Yes. A booking form can send the request straight to WhatsApp, filled in with the trip, the dates and the group size.',
  },
  {
    q: 'Can you design websites for retreats too?',
    a: 'Yes. Nefertiti Retreats and Solo Retreats are retreat websites I built, with their own look and a clear path from the first page to booking.',
  },
  {
    q: 'Do I need a brand identity before the website?',
    a: 'If you already have one, the website is built on it. If not, we decide the identity first so the site feels like your brand and not a template.',
  },
];

const ld = {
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
};

export default function TravelWebsiteDesign() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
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
            <h1>Travel website design</h1>
            <p className="lead">Websites for tour companies, camps and retreat brands, built around their own identity and made to turn a first look into a booking.</p>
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
        <h2 id="decide-title">Built for how travelers decide</h2>
        <p>Most travelers find a trip from abroad, on a phone, and need to trust you before they pay. So the website has to show the place honestly, answer the practical questions and make it easy to reach a person.</p>
      </section>
      <section className="story wrap" aria-labelledby="gets-title">
        <h2 id="gets-title">What your website can include</h2>
        <ul className="points">{points.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section className="story wrap" aria-labelledby="work-title">
        <h2 id="work-title">Travel and retreat work</h2>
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
        {faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
      </section>
      <section className="case-close">
        <div className="wrap">
          <p>Planning a travel website?</p>
          <Link href="/#contact" className="btn">Free consultation <LuArrowUpRight aria-hidden="true" /></Link>
          <Link href="/#work" className="btn ghost">See all work</Link>
        </div>
      </section>
    </main>
  );
}
