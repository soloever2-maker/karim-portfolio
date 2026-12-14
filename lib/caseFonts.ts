import { Playfair_Display, Jost, IBM_Plex_Sans_Arabic, El_Messiri, Marcellus, Cinzel, Cormorant_Garamond, Aref_Ruqaa, Inter, Newsreader, Figtree, Alegreya } from 'next/font/google';

// The client typefaces named in each case study, so every font name is shown in its own face.
// Not preloaded: the browser only fetches a face when a case page actually uses it.

const playfair = Playfair_Display({ display: 'swap', preload: false, subsets: ['latin'] });
const jost = Jost({ display: 'swap', preload: false, subsets: ['latin'] });
const plexArabic = IBM_Plex_Sans_Arabic({ display: 'swap', preload: false, subsets: ['latin', 'arabic'], weight: '500' });
const elMessiri = El_Messiri({ display: 'swap', preload: false, subsets: ['latin', 'arabic'] });
const marcellus = Marcellus({ display: 'swap', preload: false, subsets: ['latin'], weight: '400' });
const cinzel = Cinzel({ display: 'swap', preload: false, subsets: ['latin'] });
const cormorant = Cormorant_Garamond({ display: 'swap', preload: false, subsets: ['latin'], weight: '500' });
const arefRuqaa = Aref_Ruqaa({ display: 'swap', preload: false, subsets: ['latin', 'arabic'], weight: '400' });
const inter = Inter({ display: 'swap', preload: false, subsets: ['latin'] });
const newsreader = Newsreader({ display: 'swap', preload: false, subsets: ['latin'] });
const figtree = Figtree({ display: 'swap', preload: false, subsets: ['latin'] });
const alegreya = Alegreya({ display: 'swap', preload: false, subsets: ['latin'] });

const families: Record<string, string> = {
  'Playfair Display': playfair.style.fontFamily,
  Jost: jost.style.fontFamily,
  'IBM Plex Sans Arabic': plexArabic.style.fontFamily,
  'El Messiri': elMessiri.style.fontFamily,
  Marcellus: marcellus.style.fontFamily,
  Cinzel: cinzel.style.fontFamily,
  'Cormorant Garamond': cormorant.style.fontFamily,
  'Aref Ruqaa': arefRuqaa.style.fontFamily,
  Inter: inter.style.fontFamily,
  Newsreader: newsreader.style.fontFamily,
  Figtree: figtree.style.fontFamily,
  Alegreya: alegreya.style.fontFamily,
  Fraunces: 'var(--font-display-stack)',
};

export const fontFamilyFor = (name: string) => families[name];
