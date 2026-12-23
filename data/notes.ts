// The three dots of the Solo logo walk the page, mark something and say one line about it.
export type DotName = 'coral' | 'yellow' | 'cobalt';
export type Note = { at: string; dot: DotName; mark: 'loop' | 'line'; say: string };

// Drawn characters for the dots. Put the file in public/char and its path here;
// while a dot has no drawing it is shown as a plain dot with two eyes.
export const dotArt: Record<DotName, string | null> = {
  coral: null,
  yellow: null,
  cobalt: null,
};

export const homeNotes: Note[] = [
  { at: '.hero h1 em', dot: 'coral', mark: 'loop', say: 'We rolled out of the logo. Follow us.' },
  { at: '.work-head h2', dot: 'yellow', mark: 'line', say: 'Every card wears its own brand’s colors.' },
  { at: '#approach-title', dot: 'coral', mark: 'line', say: 'The order matters. Logo before layout.' },
  { at: '.about .text-link', dot: 'cobalt', mark: 'line', say: 'Selling trips? This page is for you.' },
  { at: '#in-progress h2', dot: 'yellow', mark: 'line', say: 'Careful, the paint is still wet here.' },
  { at: '#faq-title', dot: 'coral', mark: 'line', say: 'Not on the list? Just ask him.' },
  { at: '.contact .socials', dot: 'yellow', mark: 'line', say: 'One line is enough to start.' },
  { at: '.site-foot .clock', dot: 'coral', mark: 'line', say: 'A real clock. That is his time now.' },
];

export const caseNotes: Note[] = [
  { at: '.case-body h2', dot: 'coral', mark: 'line', say: 'Start with the why. The how comes after.' },
  { at: '#story-identity', dot: 'yellow', mark: 'line', say: 'The brand’s own colors and type.' },
  { at: '#story-site', dot: 'cobalt', mark: 'line', say: 'Same brand, now with a browser around it.' },
  { at: '.case-close p', dot: 'coral', mark: 'line', say: 'Your colors could be next.' },
];
