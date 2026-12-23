import type { Metadata } from 'next';
import { fraunces, dmSans } from './fonts';
import './globals.css';
import { faqs, siteUrl } from '@/lib/site';
import { contact, published } from '@/data/projects';
import { Footer } from '@/components/Footer';
import { SwatchMenu } from '@/components/SwatchMenu';
import { DotNotes } from '@/components/DotNotes';
import { Analytics } from '@vercel/analytics/next';

const description =
  'Kareem Rashad is an independent brand identity designer and Next.js web developer in Cairo, Egypt. Identity first, then a website built to match.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kareem Rashad | Brand Identity & Web Design, Cairo',
    template: '%s | Kareem Rashad',
  },
  description,
  alternates: { canonical: '/' },
  keywords: ['brand identity designer Cairo', 'web designer Egypt', 'Next.js developer Egypt', 'travel website design', 'retreat website design'],
  openGraph: {
    title: 'Kareem Rashad | Brand Identity & Web Design, Cairo',
    description,
    type: 'website',
    siteName: 'Kareem Rashad',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  verification: { other: { 'msvalidate.01': ['A4A6A73C6832AA47BEEFE7C40ECF3667', 'F044CC451A8F104345E24347D82D3EFD'] } },
};

// Only what the menu needs travels to the browser, not the full case studies.
const menuProjects = published.map((p) => ({
  slug: p.slug,
  name: p.name,
  words: `${p.sector} ${p.categories.join(' ')}`,
  colors: (p.story?.identity?.palette.map((c) => c.hex) ?? [p.color]).slice(0, 4),
}));

const person = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#karim`,
      name: 'Kareem Rashad',
      alternateName: ['Karim Rashad', 'كريم رشاد'],
      jobTitle: 'Brand identity designer and web developer',
      description,
      image: `${siteUrl}/img/about-photo.webp`,
      url: siteUrl,
      email: contact.email,
      address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
      knowsAbout: ['Brand identity design', 'Logo design', 'Web design', 'Website development', 'Next.js', 'Travel website design', 'Retreat website design', 'Hospitality website design'],
      knowsLanguage: ['en', 'ar'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: contact.email, url: contact.whatsapp, availableLanguage: ['English', 'Arabic'] },
      sameAs: [contact.linkedin, contact.behance, contact.instagram, contact.facebook],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: 'Kareem Rashad, brand identity and web design',
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.png`,
      description,
      email: contact.email,
      provider: { '@id': `${siteUrl}/#karim` },
      founder: { '@id': `${siteUrl}/#karim` },
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
      serviceType: ['Brand identity design', 'Logo design', 'Website design and development'],
      sameAs: [contact.linkedin, contact.behance, contact.instagram, contact.facebook],
    },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: 'Kareem Rashad', inLanguage: 'en', publisher: { '@id': `${siteUrl}/#karim` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        <Footer />
        <DotNotes />
        <SwatchMenu projects={menuProjects} questions={faqs.map((f) => f.q)} email={contact.email} whatsapp={contact.whatsapp} />
        <Analytics />
      </body>
    </html>
  );
}
