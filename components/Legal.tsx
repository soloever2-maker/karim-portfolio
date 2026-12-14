import Link from 'next/link';
import Image from 'next/image';
import { LuArrowLeft } from 'react-icons/lu';

type Section = { h: string; p: React.ReactNode[] };

export function Legal({ kicker, title, tldr, sections, updated, tone }: { kicker: string; title: string; tldr: string[]; sections: Section[]; updated: string; tone: string }) {
  return (
    <main>
      <header className="case-nav">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Solo, home"><Image src="/img/logo.webp" alt="" width={138} height={40} /></Link>
          <nav className="case-nav-links" aria-label="Page navigation">
            <Link href="/" className="back" aria-label="Back to home"><LuArrowLeft aria-hidden="true" /> <span>Home</span></Link>
            <Link href="/#contact" className="btn sm">Free consultation</Link>
          </nav>
        </div>
      </header>
      <article className="wrap legal">
        <p className="legal-kicker">{kicker}</p>
        <h1>{title}</h1>
        <div className="tldr" style={{ background: tone }}>
          <h2>The short version</h2>
          <ul>{tldr.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        {sections.map((s, i) => (
          <section key={s.h} className="legal-sec">
            <span className="legal-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2>{s.h}</h2>
              {s.p.map((t, n) => <p key={n}>{t}</p>)}
            </div>
          </section>
        ))}
        <p className="legal-updated">Last updated {updated}. Questions? Email <a href="mailto:Soloever2@gmail.com">Soloever2@gmail.com</a>.</p>
      </article>
    </main>
  );
}
