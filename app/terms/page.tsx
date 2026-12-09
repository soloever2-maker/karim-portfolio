import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';

export const metadata: Metadata = {
  title: 'Terms, in plain words',
  description: 'The terms for using madebykareem.com: who owns the work shown, what the free consultation means, and how real projects are agreed.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <Legal
      kicker="Terms · a one-minute read"
      title="Terms, in plain words."
      tone="var(--tint-peach)"
      updated="9 December 2026"
      tldr={[
        'The brands shown belong to their owners. Please do not copy the work.',
        'The free consultation is really free, with no obligation.',
        'Every real project gets its own written agreement.',
      ]}
      sections={[
        { h: 'About these terms', p: ['These terms cover your use of madebykareem.com, the portfolio of Kareem Rashad in Cairo, Egypt. By using the site you accept them.'] },
        { h: 'The work shown here', p: [
          'The logos, names and designs of client projects belong to the clients. They appear here as examples of my work.',
          'The text, illustrations, photos and code of this site are mine. You are welcome to share links, but please do not copy, resell or present the work as your own.',
        ] },
        { h: 'The free consultation', p: ['A first conversation about your project costs nothing and does not commit you to anything. Ideas we discuss stay yours.'] },
        { h: 'Working together', p: ['Nothing on this site is an offer or a contract. When we decide to work together, we agree the scope, price, timeline and ownership in writing first, and that agreement is what counts.'] },
        { h: 'Links and accuracy', p: ['I keep the site accurate and up to date, but it is provided as it is. Links to client sites and social networks lead to places I do not control.'] },
        { h: 'Law', p: ['These terms are governed by the laws of Egypt.'] },
      ]}
    />
  );
}
