// The guide: the dots of the Solo logo walk to things on the page, point at them and say what they are for.
export type DotName = 'coral' | 'yellow' | 'cobalt';
export type Stop = {
  at: string; // what to point at
  wideAt?: string; // another target for wide screens, where the layout differs
  dot: DotName;
  say: string;
  mark?: boolean; // underline the words
  on?: boolean; // a big area (photo, card): stand on it instead of beside it
  up?: boolean; // speech bubble above, so it does not hide what comes next
};

// The dots as drawn characters. They all point left.
export const dotArt: Record<DotName, string> = {
  coral: '/char/dot-coral.webp',
  yellow: '/char/dot-yellow.webp',
  cobalt: '/char/dot-cobalt.webp',
};

export const homeStops: Stop[] = [
  { at: '.hero h1', dot: 'coral', mark: true, say: 'Hi, I’m your guide. Tap me and I’ll show you around.' },
  { at: '.hero-photo', dot: 'coral', on: true, say: 'Kareem makes the brand and the website, so both look like one thing.' },
  { at: '.trail-wrap', dot: 'coral', on: true, up: true, say: 'Real logos, colors and patterns Kareem designed. Drag to see more.' },
  { at: '.filters button:last-child', dot: 'yellow', say: 'Looking for something specific? Filter the projects here.' },
  { at: '.scroller', dot: 'yellow', on: true, say: 'Each card is a real project. Tap it to read the full story.' },
  { at: '.work .dots', dot: 'yellow', up: true, say: 'Swipe the cards, there are more projects.' },
  { at: '.words-links a[target]', dot: 'coral', say: 'Elisa wrote this after her website went live. Tap to read her full post.' },
  { at: '.words.plain figcaption span', dot: 'coral', say: 'Azza runs Nefertiti Retreats. This is how she found working with Kareem.' },
  { at: '.steps > li:nth-child(1) h3', dot: 'coral', mark: true, say: 'Step one: decide who your brand is and how it looks.' },
  { at: '.steps > li:nth-child(2) h3', dot: 'yellow', mark: true, say: 'Step two: Kareem designs and builds your website himself.' },
  { at: '.steps > li:nth-child(3) h3', dot: 'cobalt', mark: true, say: 'Step three: it goes live, and he stays around to help.' },
  { at: '.about-img', dot: 'cobalt', on: true, say: 'This is Kareem. He works from Cairo with clients anywhere.' },
  { at: '.about .text-link:last-child', dot: 'cobalt', say: 'Have a travel company or host retreats? These pages are for you.' },
  { at: '#in-progress .concept:nth-child(1) h3', dot: 'yellow', say: 'This one is still being built with its owner.' },
  { at: '#faq-1 summary', dot: 'coral', say: 'Tap any question to open its answer.' },
  { at: '#faq-6 summary', dot: 'coral', say: 'Something else on your mind? This one tells you how to reach him.' },
  { at: '.consult textarea', dot: 'yellow', on: true, up: true, say: 'Write your idea here, then press the yellow button. WhatsApp opens with it ready.' },
  { at: '.contact-img', dot: 'coral', on: true, say: 'The first talk is free, so just say hello.' },
  { at: '.site-foot .clock', dot: 'cobalt', say: 'The time in Cairo right now, so you know when to expect a reply.' },
  { at: '.foot-work li:nth-child(4) a', dot: 'yellow', say: 'All the projects again, in one list.' },
  { at: '.foot-swatches .swatch:last-child', wideAt: '#colophon-title', dot: 'cobalt', up: true, say: 'The colors of this site. Tap one to copy its code. That’s the whole tour!' },
];

export const caseStops: Stop[] = [
  { at: '.case-hero h1', dot: 'coral', say: 'This is one project, from the idea to the live site. Tap me to go on.' },
  { at: '.facts dd a', dot: 'cobalt', say: 'Tap here to open the real website.' },
  { at: '.case-body h2', dot: 'coral', mark: true, say: 'The story: what the client needed and why.' },
  { at: '#story-identity', dot: 'yellow', mark: true, say: 'The colors and typefaces made for this brand.' },
  { at: '#story-site', dot: 'cobalt', mark: true, say: 'The website that grew out of that identity.' },
  { at: '.story-split .phone', dot: 'cobalt', on: true, say: 'And this is how it looks on a phone.' },
  { at: '#story-app', dot: 'yellow', mark: true, say: 'The same brand, as an app you can download.' },
  { at: '.words-links a[target]', dot: 'yellow', say: 'These are the client’s own words. Tap to read her full post.' },
  { at: '.words.plain figcaption span', dot: 'yellow', say: 'These are the client’s own words about working with Kareem.' },
  { at: '.case-close p', dot: 'coral', mark: true, up: true, say: 'Like it? Ask Kareem for a free consultation.' },
];

export const travelStops: Stop[] = [
  { at: '.case-hero h1', dot: 'coral', say: 'This page is for tour companies, camps and retreats. Tap me to go on.' },
  { at: '#gets-title', dot: 'yellow', mark: true, say: 'What your website can have. Pick what you need.' },
  { at: '#work-title', dot: 'cobalt', mark: true, say: 'Real travel projects. Tap one to read its story.' },
  { at: '.faq details:nth-of-type(1) summary', dot: 'coral', say: 'Tap any question to open its answer.' },
  { at: '.case-close p', dot: 'yellow', mark: true, up: true, say: 'Ready? The first talk with Kareem is free.' },
];

export const retreatStops: Stop[] = travelStops.map((s) =>
  s.at === '.case-hero h1' ? { ...s, say: 'This page is for retreat hosts. Tap me to go on.' }
    : s.at === '#work-title' ? { ...s, say: 'Real retreat and wellness projects. Tap one to read its story.' }
      : s);
