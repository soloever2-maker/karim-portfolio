import type { Metadata } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/dm-sans';
import './globals.css';

export const metadata: Metadata = {
  title: 'Karim Rashad | Brand identity and web design, Cairo',
  description:
    'Independent designer and developer based in Cairo. I build brand identities and websites with purpose, from the first idea to the final launch.',
  openGraph: {
    title: 'Karim Rashad | Brand identity and web design',
    description: 'Brands with character and websites with purpose.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
