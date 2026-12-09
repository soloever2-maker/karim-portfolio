import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';

export const metadata: Metadata = {
  title: 'Privacy, in plain words',
  description: 'How madebykareem.com treats your data: no cookies, no ad trackers, anonymous visit counts only, and your messages stay between us.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <Legal
      kicker="Privacy · a one-minute read"
      title="Privacy, in plain words."
      tone="var(--tint-mint)"
      updated="9 December 2026"
      tldr={[
        'No cookies. No ad trackers. Nothing follows you to other sites.',
        'I count visits anonymously, so I know which pages are useful.',
        'Your messages stay between us. I never sell or share them.',
      ]}
      sections={[
        { h: 'Who is behind this site', p: ['This is the portfolio of Kareem Rashad, an independent designer and developer in Cairo, Egypt. I am the one responsible for your data here, and the only person who reads your messages.'] },
        { h: 'What I collect', p: [
          'Anonymous visit statistics through Vercel Web Analytics: which pages are viewed, the country, the type of device and browser, and the site that sent you. It uses no cookies and does not identify you or follow you across sites.',
          'Like every website, the hosting provider (Vercel) keeps short technical logs, such as IP addresses, to keep the site running and safe.',
          'That is all. There are no forms that store your details on this site, no newsletter and no advertising pixels.',
        ] },
        { h: 'When you contact me', p: [
          'The consultation box does not send anything to this website. It only opens WhatsApp or your email app with your message ready, and you decide whether to send it.',
          'When you do write, I use your name, contact details and project notes only to reply and, if we work together, to run the project. I keep them as long as we are in touch or as long as the law requires, and no longer.',
        ] },
        { h: 'Fonts, images and links', p: ['Fonts and images are served from this site, so your browser does not call Google or other font services. Links to client websites and social networks take you to places with their own privacy policies.'] },
        { h: 'Your rights', p: ['You can ask me at any time what I hold about you, to correct it, or to delete it. Email me and I will answer within a few days.'] },
        { h: 'Changes', p: ['If this page changes, the date at the bottom changes with it.'] },
      ]}
    />
  );
}
