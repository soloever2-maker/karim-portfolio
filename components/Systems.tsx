import Link from 'next/link';
import { LuArrowUpRight } from 'react-icons/lu';
import { SystemHero } from './SystemStory';
import type { Project } from '@/data/projects';
import s from './Systems.module.css';

// Internal tools made for companies, kept apart from the brand and website work.
export function Systems({ items }: { items: Project[] }) {
  if (!items.length) return null;
  return (
    <section id="systems" className={`wrap ${s.section}`} aria-labelledby="systems-title">
      <h2 id="systems-title">Systems for companies.</h2>
      <p className={s.intro}>Not every project is a public website. I also build the portals and dashboards a team works on all day.</p>
      {items.map((p) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className={s.panel} style={{ background: p.color, color: p.text }}>
          <div className={s.copy}>
            <h3>{p.name}</h3>
            <p>{p.line}</p>
            {p.internal && (
              <ul>
                <li>{p.internal.client}</li>
                <li>{p.internal.team}</li>
              </ul>
            )}
            <span className={s.more}>Read the story <LuArrowUpRight aria-hidden="true" /></span>
          </div>
          {p.story?.system && <SystemHero story={p.story.system} compact />}
        </Link>
      ))}
    </section>
  );
}
