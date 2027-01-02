import Image from 'next/image';
import type { Screen, SystemStory as Story } from '@/data/projects';
import s from './SystemStory.module.css';

function Device({ screen, priority }: { screen: Screen; priority?: boolean }) {
  const phone = screen.device === 'phone';
  return (
    <div className={phone ? s.phone : s.desktop}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={phone ? 640 : 1600}
        height={phone ? 1385 : 1000}
        sizes={phone ? '(max-width: 820px) 60vw, 240px' : '(max-width: 820px) 92vw, 800px'}
        priority={priority}
      />
    </div>
  );
}

function Side({ screen }: { screen: Screen }) {
  return (
    <figure className={`${s.side} ${s[screen.side]} ${screen.device === 'phone' ? s.narrow : s.wide}`}>
      <figcaption><b>{screen.side === 'admin' ? 'Admin' : 'Agent'}</b> {screen.caption}</figcaption>
      <Device screen={screen} />
    </figure>
  );
}

export function SystemHero({ story, compact }: { story: Story; compact?: boolean }) {
  return (
    <div className={s.hero}>
      <Device screen={story.hero[0]} priority={!compact} />
      <Device screen={story.hero[1]} priority={!compact} />
    </div>
  );
}

export function SystemStory({ story }: { story: Story }) {
  return (
    <>
      <section className={s.day} aria-labelledby="story-day">
        <div className="wrap">
          <h2 id="story-day">One day, seen from both sides</h2>
          <p className={s.intro}>{story.dayIntro}</p>
          <ol className={s.moments}>
            {story.moments.map((m) => (
              <li key={m.title}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <div className={s.pair}>{m.screens.map((x) => <Side key={x.src} screen={x} />)}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {story.portals.map((p) => (
        <section className={`wrap ${s.portal}`} key={p.id} aria-labelledby={`story-${p.id}`}>
          <h2 id={`story-${p.id}`}>{p.title}</h2>
          <div className={p.screens[0].device === 'phone' ? s.withPhones : s.withDesktops}>
            <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className={s.shots}>{p.screens.map((x) => <Device key={x.src} screen={x} />)}</div>
          </div>
        </section>
      ))}
      <p className={`wrap ${s.note}`}>{story.note}</p>
    </>
  );
}
