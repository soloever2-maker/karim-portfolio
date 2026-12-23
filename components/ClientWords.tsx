import Link from 'next/link';
import { LuArrowUpRight } from 'react-icons/lu';
import type { ClientQuote } from '@/data/projects';
import { fontFamilyFor } from '@/lib/caseFonts';

// A client's own words, quoted exactly as they wrote them, in the colours of their brand.
export function ClientWords({ quote, color, tile, story }: { quote: ClientQuote; color: string; tile: string; story?: string }) {
  return (
    <figure className={quote.url ? 'words' : 'words plain'} style={{ background: tile, '--words': color } as React.CSSProperties}>
      <span className="words-line" aria-hidden="true" />
      <blockquote cite={quote.url}>
        <p className="words-main">{quote.thanks}</p>
        {quote.arabic && <p className="words-ar"><span lang="ar" dir="rtl" style={{ fontFamily: fontFamilyFor('Aref Ruqaa') }}>{quote.arabic}</span></p>}
        <p className="words-more">{quote.result}</p>
      </blockquote>
      <figcaption>
        <span><b>{quote.by}</b>{quote.role}</span>
        {(story || quote.url) && <span className="words-links">
          {story && <Link className="text-link" href={story}>See the project</Link>}
          {quote.url && <a className="text-link" href={quote.url} target="_blank" rel="noopener noreferrer">Read it on LinkedIn <LuArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        </span>}
      </figcaption>
    </figure>
  );
}
