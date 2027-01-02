import Link from 'next/link';
import Image from 'next/image';
import { published, contact } from '@/data/projects';
import { services } from '@/data/services';
import { CairoClock, Swatch } from './FootBits';

const palette = [
  { name: 'Coral', hex: '#F26B4E', role: 'warmth' },
  { name: 'Yellow', hex: '#F4B63F', role: 'energy' },
  { name: 'Cobalt', hex: '#2F5BEA', role: 'action' },
  { name: 'Ink', hex: '#231F20', role: 'words' },
  { name: 'Cream', hex: '#FBF6EC', role: 'space' },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link href="/" className="foot-mark" aria-label="Solo by Kareem Rashad, home">
              <Image src="/img/logo.webp" alt="Solo, Kareem Rashad" width={220} height={64} />
            </Link>
            <p className="foot-line">Brand identities and the websites that grow out of them. Made by one person in Cairo, for brands anywhere.</p>
            <CairoClock />
          </div>
          <Link href="/#contact" className="btn foot-cta">Start a project</Link>
        </div>

        <nav className="foot-cols" aria-label="Footer">
          <div>
            <h2>Work</h2>
            <ul className="foot-work">{published.map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`}><span className="pdot" style={{ background: p.color }} aria-hidden="true" />{p.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Studio</h2>
            <ul>
              {services.map((s) => <li key={s.path}><Link href={s.path}>{s.heading}</Link></li>)}
              <li><Link href="/#approach">How I work</Link></li>
              <li><Link href="/#about">About Kareem</Link></li>
              <li><Link href="/#faq">Questions</Link></li>
              <li><Link href="/#contact">Free consultation</Link></li>
            </ul>
          </div>
          <div>
            <h2>Say hello</h2>
            <ul>
              <li><a href={`mailto:${contact.email}`}>Email</a></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={contact.behance} target="_blank" rel="noopener noreferrer">Behance</a></li>
              <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
          </div>
          <div>
            <h2>Small print</h2>
            <ul>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><a href="/llms.txt">For AI assistants</a></li>
            </ul>
          </div>
        </nav>

        <section className="colophon" aria-labelledby="colophon-title">
          <div className="colophon-head">
            <h2 id="colophon-title">This site&rsquo;s own identity</h2>
            <p>I practise what I preach: this website got its identity before its first page. Tap a colour to copy it.</p>
          </div>
          <div className="foot-swatches">{palette.map((c) => <Swatch key={c.hex} {...c} />)}</div>
          <dl className="specs">
            <div><dt>Headlines</dt><dd className="serif">Fraunces</dd></div>
            <div><dt>Body</dt><dd>DM Sans</dd></div>
            <div><dt>Built with</dt><dd>Next.js, hosted on Vercel</dd></div>
            <div><dt>Tracking</dt><dd>No cookies. No ads following you.</dd></div>
          </dl>
        </section>

        <div className="foot-bottom">
          <p>© {year} Kareem Rashad · Cairo, Egypt</p>
          <a href="#" className="to-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
