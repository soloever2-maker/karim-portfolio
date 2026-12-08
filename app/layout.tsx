import type { Metadata } from 'next';
import { fraunces, dmSans } from './fonts';
import './globals.css';
import { siteUrl } from '@/lib/site';
import { contact } from '@/data/projects';
import { Footer } from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';

const description =
  'Karim Rashad is an independent brand identity designer and Next.js web developer in Cairo, Egypt. Identity first, then a website built to match.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Karim Rashad | Brand Identity & Web Design, Cairo',
    template: '%s | Karim Rashad',
  },
  description,
  alternates: { canonical: '/' },
  keywords: ['brand identity designer Cairo', 'web designer Egypt', 'Next.js developer Egypt', 'travel website design', 'retreat website design'],
  openGraph: {
    title: 'Karim Rashad | Brand Identity & Web Design, Cairo',
    description,
    type: 'website',
    siteName: 'Karim Rashad',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  verification: { other: { 'msvalidate.01': 'A4A6A73C6832AA47BEEFE7C40ECF3667' } },
};

const person = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#karim`,
      name: 'Karim Rashad',
      alternateName: 'Kareem Rashad',
      jobTitle: 'Brand identity designer and web developer',
      url: siteUrl,
      email: contact.email,
      address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
      knowsAbout: ['Brand identity design', 'Web design', 'Next.js', 'Travel website design', 'Retreat website design'],
      sameAs: [contact.linkedin, contact.instagram, contact.facebook],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: 'Karim Rashad, brand identity and web design',
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.png`,
      provider: { '@id': `${siteUrl}/#karim` },
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
      serviceType: ['Brand identity design', 'Website design and development'],
    },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: 'Karim Rashad', inLanguage: 'en', publisher: { '@id': `${siteUrl}/#karim` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
