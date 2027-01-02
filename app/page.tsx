import Image from 'next/image';
import Link from 'next/link';
import { LuArrowUpRight } from 'react-icons/lu';
import { PullCord } from '@/components/PullCord';
import { TopOnLoad } from '@/components/TopOnLoad';
import { Work } from '@/components/Work';
import { Systems } from '@/components/Systems';
import { Browser } from '@/components/Browser';
import { Consult } from '@/components/Consult';
import { Trail, type TrailItem } from '@/components/Trail';
import { LoopVideo } from '@/components/LoopVideo';
import { ClientWords } from '@/components/ClientWords';
import { FaqItem } from '@/components/FaqItem';
import { published, concepts, contact } from '@/data/projects';
import { services } from '@/data/services';
import { faqs } from '@/lib/site';

// Identity artefacts only, from projects where the identity was designed by Kareem.
const trail: TrailItem[] = published.flatMap((p): TrailItem[] => {
  const id = p.story?.identity;
  if (!id) return [];
  const out: TrailItem[] = [];
  if (id.logo) out.push({ kind: 'logo', src: id.logo, w: id.logoWidth ?? 300, h: id.logoHeight ?? 300, bg: id.tile ?? '#F4EFE5', label: `${p.name} logo` });
  if (id.symbols) out.push({ kind: 'wide', src: id.symbols.src, w: 1280, h: 256, bg: id.tile ?? '#F4EFE5', label: id.symbols.label });
  if (id.pattern) out.push({ kind: 'pattern', src: id.pattern.src, label: id.pattern.label });
  out.push({ kind: 'palette', name: p.name, colors: id.palette.map((c) => c.hex) });
  return out;
});

const praised = published.filter((p) => p.quote).reverse();

export default function Home() {
  return (
    <main>
      <TopOnLoad />
      <PullCord />
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link href="/" className="logo" aria-label="Solo by Kareem Rashad, home"><Image src="/img/logo.webp" alt="Solo, Kareem Rashad" width={186} height={54} priority /></Link>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-text">
            <p className="eyebrow">Hi, I&apos;m Kareem, a brand identity designer and web developer living in <u>Cairo</u>, <u>Egypt</u>.</p>
            <h1>
              I design{' '}
              <span className="thumb ta" aria-hidden="true"><Image src="/img/palette.webp" alt="" width={100} height={124} /></span>{' '}
              <em>brands</em>, then build the{' '}
              websites they deserve.
            </h1>
            <div className="hero-row">
              <p>Independent brand identity designer and web developer in Cairo, Egypt. Identity first, then a website built to match, from the first idea to launch.</p>
              <div className="hero-cta"><a className="btn" href="#contact">Free consultation <LuArrowUpRight aria-hidden="true" /></a><a className="text-link" href="#work">See my work</a></div>
            </div>
          </div>
          <div className="hero-photo">
            <Image src="/img/hero-juggle.webp" alt="Cartoon portrait of Kareem Rashad juggling a palette, a website and a logo" width={1100} height={1365} priority sizes="(max-width: 820px) 80vw, 400px" />
          </div>
        </header>
      </div>

      <Trail items={trail} />

      <Work items={published.filter((p) => !p.internal)} />

      <Systems items={published.filter((p) => p.internal)} />

      {praised.length > 0 && (
        <section id="words" className="wrap words-sec" aria-labelledby="words-title">
          <h2 id="words-title">In my clients&apos; words.</h2>
          <div className="words-row">
            {praised.map((p) => p.quote && <ClientWords key={p.slug} quote={p.quote} color={p.color} tile={p.story?.identity?.tile ?? '#F4EFE5'} story={`/work/${p.slug}`} />)}
          </div>
        </section>
      )}

      <section id="approach" className="wrap approach" aria-labelledby="approach-title">
        <h2 id="approach-title">Identity first. Then the website.</h2>
        <p className="approach-lead">A website needs something real to say, so the brand is decided before the first page is designed.</p>
        <ol className="steps" aria-label="How I work">
          <li>
            <LoopVideo name="identity" width={237} height={230} />
            <h3>Identity</h3>
            <span>We define who the brand is and how it looks.</span>
            <ul className="gets"><li>Logo</li><li>Colors</li><li>Typography</li><li>Tone of voice</li></ul>
          </li>
          <li>
            <LoopVideo name="website" width={303} height={230} />
            <h3>Website</h3>
            <span>I design and build the site to match it.</span>
            <ul className="gets"><li>Looks and feels like the brand, on desktop and mobile</li><li>Fast, search-friendly, built with Next.js</li><li>An easy way to edit your content</li></ul>
          </li>
          <li>
            <LoopVideo name="launch" width={196} height={230} />
            <h3>Launch</h3>
            <span>We go live, and I stay close for what comes next.</span>
          </li>
        </ol>
      </section>

      <section id="about" className="wrap about">
        <div className="about-img">
          <Image src="/img/about-photo.webp" alt="Portrait of Kareem Rashad" width={1100} height={825} sizes="(max-width: 820px) 90vw, 420px" />
        </div>
        <div>
          <p className="pull">A website should feel like the brand behind it.</p>
          <p>That&apos;s why I don&apos;t start with layouts or code. I start by understanding the business, finding its visual voice, and building an identity that gives the website something real to say.</p>
          <p className="worked"><span>Worked in</span> Travel · Retreats · Hospitality · Wellness · Coffee · Fashion</p>
          <p className="service-links">{services.map((s) => <Link key={s.path} className="text-link" href={s.path}>{s.heading} <LuArrowUpRight aria-hidden="true" /></Link>)}</p>
        </div>
      </section>

      <section id="in-progress" className="concepts" aria-label="Projects in progress">
        <div className="wrap">
          <h2>Projects in progress.</h2>
          <p>Real projects I am building now with their owners. Each one has a client and is on its way to launch.</p>
          <div className="concept-row">
            {concepts.map((c) => {
              const body = (
                <>
                  {c.image && <Browser src={c.image} alt={`${c.name} website in progress`} focus={c.focus} sizes="(max-width: 820px) 90vw, 520px" />}
                  <span className="badge">{c.status}</span>
                  <h3>{c.name}{c.url && <> <LuArrowUpRight className="ext" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></>}</h3>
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

      <section id="faq" className="wrap faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions people ask.</h2>
        {faqs.map((f, i) => <FaqItem key={f.q} id={`faq-${i + 1}`} q={f.q} a={f.a} />)}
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

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div>
            <h2 id="contact-title">Something good starts with a conversation.</h2>
            <p>Tell me what you have in mind and we will talk about the best way to start. Send it on WhatsApp or by email, whichever you prefer.</p>
            <Consult whatsapp={contact.whatsapp} email={contact.email} />
            <div className="socials">
              <a className="wa" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="/icons/social-whatsapp.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="ig" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/icons/social-instagram.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="fb" href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="/icons/social-facebook.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="li" href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/icons/social-linkedin.webp" alt="" width={56} height={56} loading="lazy" /></a>
              <a className="be" href={contact.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance"><img src="/icons/social-behance.webp" alt="" width={56} height={56} loading="lazy" /></a>
            </div>
          </div>
          <div className="contact-img">
            <Image src="/img/lets-talk.webp" alt="Kareem inviting you to talk" width={1100} height={1365} sizes="(max-width: 820px) 90vw, 440px" />
          </div>
        </div>
        <p className="slogan" aria-hidden="true">Identity first. Then the website.</p>
      </section>
    </main>
  );
}
