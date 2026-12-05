import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6';
import { LuArrowUpRight, LuMail } from 'react-icons/lu';
import { Work } from '@/components/Work';
import { Browser } from '@/components/Browser';
import { Trail, type TrailItem } from '@/components/Trail';
import { published, concepts, contact } from '@/data/projects';
import { faqs } from '@/lib/site';

const trail: TrailItem[] = [
  { src: '/img/palette.webp', color: '#F4B63F', sticker: true },
  ...published.map((p) => ({ src: p.image as string, color: p.color })),
  { src: '/img/lets-talk.webp', color: '#7FC8A9', sticker: true },
  ...concepts.map((c) => ({ src: c.image as string, color: c.color })),
];

export default function Home() {
  return (
    <main>
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link href="/" className="logo"><i aria-hidden="true" />Karim Rashad</Link>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero">
          <i className="blob b1" aria-hidden="true" />
          <i className="blob b2" aria-hidden="true" />
          <div className="hero-text">
            <p className="eyebrow">Hi, I&apos;m Karim, a designer living in <u>Cairo</u>, <u>Egypt</u>.</p>
            <h1>
              I design{' '}
              <span className="thumb ta" aria-hidden="true"><Image src="/img/palette.webp" alt="" width={1100} height={1365} sizes="120px" /></span>{' '}
              <em>brands</em>, then build the{' '}
              <span className="thumb tb" aria-hidden="true"><Image src="/work/travel-legends.webp" alt="" width={1400} height={538} sizes="120px" /></span>{' '}
              websites they deserve.
            </h1>
            <div className="hero-row">
              <p>Independent brand identity designer and web developer in Cairo, Egypt. Identity first, then a website built to match, from the first idea to launch.</p>
              <a className="btn" href="#contact">Let&apos;s talk <LuArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="hero-img">
            <Image src="/img/hero-juggle.webp" alt="Cartoon of Karim juggling several website projects at once" width={1100} height={1365} priority sizes="(max-width: 820px) 70vw, 380px" />
          </div>
        </header>
      </div>

      <Trail items={trail} />

      <Work items={published} />

      <section className="concepts" aria-label="Concepts">
        <div className="wrap">
          <h2>Ideas in progress.</h2>
          <p>Concepts I designed on my own. They are not client work.</p>
          <div className="concept-row">
            {concepts.map((c) => (
              <a key={c.name} className="concept" href={c.url} target="_blank" rel="noopener noreferrer" style={{ background: c.color, color: c.text }}>
                <Browser src={c.image} alt={`${c.name} concept website`} focus={c.focus} sizes="(max-width: 820px) 90vw, 520px" />
                <span className="badge">Concept</span>
                <b>{c.name}</b>
                <span>{c.line}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="wrap about">
        <div className="about-img">
          <Image src="/img/about-photo.webp" alt="Portrait of Karim Rashad" width={1100} height={825} sizes="(max-width: 820px) 90vw, 420px" />
        </div>
        <div>
          <h2>A website should feel like the brand behind it.</h2>
          <p>That&apos;s why I don&apos;t start with layouts or code. I start by understanding the business, finding its visual voice, and building an identity that gives the website something real to say.</p>
          <p className="bonus">Bonus: since the identity is already built, I can also hand you a few social media ideas that fit it.</p>
        </div>
      </section>

      <section className="wrap faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions people ask.</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            }),
          }}
        />
      </section>

      <section id="contact" className="contact">
        <div className="wrap contact-grid">
          <div>
            <h2>Something good starts with a conversation.</h2>
            <p>Have a project in mind, or just feel like making something good together? My inbox is open.</p>
            <a className="btn" href={`mailto:${contact.email}`}><LuMail aria-hidden="true" /> Let&apos;s talk <LuArrowUpRight aria-hidden="true" /></a>
            <div className="socials">
              <a className="wa" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a className="ig" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a className="fb" href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              <a className="li" href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>
          <div className="contact-img">
            <Image src="/img/lets-talk.webp" alt="Karim inviting you to talk" width={1100} height={1365} sizes="(max-width: 820px) 90vw, 440px" />
          </div>
        </div>
        <p className="foot">© {new Date().getFullYear()} Karim Rashad · Cairo, Egypt</p>
      </section>
    </main>
  );
}
