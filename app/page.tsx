import Image from 'next/image';
import Link from 'next/link';
import { LuArrowUpRight, LuMail } from 'react-icons/lu';
import { SoloLine } from '@/components/SoloLine';
import { TopOnLoad } from '@/components/TopOnLoad';
import { Work } from '@/components/Work';
import { Browser } from '@/components/Browser';
import { Consult } from '@/components/Consult';
import { Trail, type TrailItem } from '@/components/Trail';
import { published, concepts, contact } from '@/data/projects';
import { faqs } from '@/lib/site';

const trail: TrailItem[] = [
  { src: '/img/palette.webp', color: '#F4B63F', sticker: true },
  ...published.map((p) => ({ src: p.image as string, color: p.color })),
  { src: '/img/lets-talk.webp', color: '#7FC8A9', sticker: true },
  ...concepts.filter((c) => c.image).map((c) => ({ src: c.image as string, color: c.color })),
];

export default function Home() {
  return (
    <main>
      <TopOnLoad />
      <SoloLine />
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link href="/" className="logo" aria-label="Solo by Karim Rashad, home"><Image src="/img/logo.webp" alt="Solo, Karim Rashad" width={690} height={200} priority sizes="200px" /></Link>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-text">
            <p className="eyebrow">Hi, I&apos;m Karim, a designer living in <u>Cairo</u>, <u>Egypt</u>.</p>
            <h1>
              I design{' '}
              <span className="thumb ta" aria-hidden="true"><Image src="/img/palette.webp" alt="" width={1100} height={1365} sizes="120px" /></span>{' '}
              <em>brands</em>, then build the{' '}
              websites they deserve.
            </h1>
            <div className="hero-row">
              <p>Independent brand identity designer and web developer in Cairo, Egypt. Identity first, then a website built to match, from the first idea to launch.</p>
              <div className="hero-cta"><a className="btn" href="#consult">Free consultation <LuArrowUpRight aria-hidden="true" /></a><a className="btn ghost" href="#work">See my work</a></div>
            </div>
          </div>
          <div className="hero-photo">
            <Image src="/img/hero-juggle.webp" alt="Cartoon portrait of Karim Rashad juggling a palette, a website and a logo" width={1100} height={1365} priority sizes="(max-width: 820px) 80vw, 400px" />
          </div>
        </header>
      </div>

      <Trail items={trail} />

      <Work items={published} />

      <section id="services" className="wrap services" aria-labelledby="services-title">
        <h2 id="services-title">What I can do for you.</h2>
        <div className="service-grid">
          <article><img className="svc-icon" src="/icons/svc-identity.webp" alt="" width={96} height={96} loading="lazy" /><h3>Brand identity</h3><p>Logo, colors, typography and tone of voice, built around the real business.</p></article>
          <article><img className="svc-icon" src="/icons/svc-website.webp" alt="" width={96} height={96} loading="lazy" /><h3>Website design</h3><p>A website that looks and feels like the brand, on desktop and on mobile.</p></article>
          <article><img className="svc-icon" src="/icons/svc-development.webp" alt="" width={96} height={96} loading="lazy" /><h3>Web development</h3><p>Fast, search-friendly sites built with Next.js, with an easy way to edit your content.</p></article>
        </div>
        <ol className="steps" aria-label="How I work">
          <li><img className="step-icon" src="/icons/step-identity-anim.webp" alt="" height={110} loading="lazy" /><b>Identity</b><span>We define who the brand is and how it looks.</span></li>
          <li><img className="step-icon" src="/icons/step-website-anim.webp" alt="" height={110} loading="lazy" /><b>Website</b><span>I design and build the site to match it.</span></li>
          <li><img className="step-icon" src="/icons/step-launch-anim.webp" alt="" height={110} loading="lazy" /><b>Launch</b><span>We go live, and I stay close for what comes next.</span></li>
        </ol>
      </section>

      <section className="concepts" aria-label="Concepts">
        <div className="wrap">
          <h2>Projects in progress.</h2>
          <p>Real projects I am building now with their owners. Each one has a client and is on its way to launch.</p>
          <div className="concept-row">
            {concepts.map((c) => {
              const body = (
                <>
                  {c.image && <Browser src={c.image} alt={`${c.name} website in progress`} focus={c.focus} sizes="(max-width: 820px) 90vw, 520px" />}
                  <span className="badge">{c.status}</span>
                  <b>{c.name}</b>
                  <span>{c.line}</span>
                </>
              );
              return c.url ? (
                <a key={c.name} className="concept" href={c.url} target="_blank" rel="noopener noreferrer" style={{ background: c.color, color: c.text }}>{body}</a>
              ) : (
                <div key={c.name} className="concept" style={{ background: c.color, color: c.text }}>{body}</div>
              );
            })}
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

      <section id="consult" className="wrap consult-wrap" aria-labelledby="consult-title">
        <div>
          <h2 id="consult-title">Ready to build what&apos;s next?</h2>
          <p>Book a free consultation. Tell me what you have in mind and we will talk about the best way to start.</p>
        </div>
        <Consult whatsapp={contact.whatsapp} />
      </section>

      <section id="contact" className="contact">
        <div className="wrap contact-grid">
          <div>
            <h2>Something good starts with a conversation.</h2>
            <p>Have a project in mind, or just feel like making something good together? My inbox is open.</p>
            <a className="btn" href={`mailto:${contact.email}`}><LuMail aria-hidden="true" /> Let&apos;s talk <LuArrowUpRight aria-hidden="true" /></a>
            <div className="socials">
              <a className="wa" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="/icons/social-whatsapp.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="ig" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/icons/social-instagram.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="fb" href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="/icons/social-facebook.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="li" href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/icons/social-linkedin.webp" alt="" width={56} height={56} loading="lazy" /></a>
            </div>
          </div>
          <div className="contact-img">
            <Image src="/img/lets-talk.webp" alt="Karim inviting you to talk" width={1100} height={1365} sizes="(max-width: 820px) 90vw, 440px" />
          </div>
        </div>
        <p className="slogan" aria-hidden="true">Identity first. Then the website.</p>
        <p className="foot">© {new Date().getFullYear()} Karim Rashad · Cairo, Egypt</p>
      </section>
    </main>
  );
}
