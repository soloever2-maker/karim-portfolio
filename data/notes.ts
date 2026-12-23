// The guide: the three dots of the Solo logo take turns explaining the part of the page in view, and mark a word in it.
export type DotName = 'coral' | 'yellow' | 'cobalt';
export type Note = { at: string; dot: DotName; mark: 'loop' | 'line'; say: string };

// The dots as drawn characters. They all point left, at their speech bubble.
export const dotArt: Record<DotName, string> = {
  coral: '/char/dot-coral.webp',
  yellow: '/char/dot-yellow.webp',
  cobalt: '/char/dot-cobalt.webp',
};

export const homeNotes: Note[] = [
  { at: '.hero h1 em', dot: 'coral', mark: 'loop', say: 'Hi, I’m your guide. Scroll down and I’ll explain each part.' },
  { at: '.work-head h2', dot: 'yellow', mark: 'line', say: 'These are Kareem’s projects. Open a card to read its story.' },
  { at: '#approach-title', dot: 'coral', mark: 'line', say: 'This is how a project goes: identity, website, then launch.' },
  { at: '.about .pull', dot: 'cobalt', mark: 'line', say: 'Meet Kareem. He does both the design and the code.' },
  { at: '#in-progress h2', dot: 'yellow', mark: 'line', say: 'These are still being built with their owners.' },
  { at: '#faq-title', dot: 'coral', mark: 'line', say: 'Got a question? Open one to see the answer.' },
  { at: '#contact-title', dot: 'yellow', mark: 'line', say: 'Write your idea below and send it on WhatsApp or email.' },
  { at: '#colophon-title', dot: 'cobalt', mark: 'line', say: 'End of the tour. These are the colors of this site.' },
];

export const caseNotes: Note[] = [
  { at: '.case-hero h1', dot: 'coral', mark: 'line', say: 'This is one project, told from start to finish.' },
  { at: '.case-body h2', dot: 'coral', mark: 'line', say: 'First, what the client needed and why.' },
  { at: '#story-identity', dot: 'yellow', mark: 'line', say: 'The brand’s own colors and typefaces.' },
  { at: '#story-site', dot: 'cobalt', mark: 'line', say: 'The website that grew out of that identity.' },
  { at: '#story-app', dot: 'cobalt', mark: 'line', say: 'The same brand, as an app.' },
  { at: '.case-close p', dot: 'coral', mark: 'line', say: 'Like it? Ask Kareem for a free consultation.' },
];

export const travelNotes: Note[] = [
  { at: '.case-hero h1', dot: 'yellow', mark: 'line', say: 'This page is for tour companies, camps and retreats.' },
  { at: '#gets-title', dot: 'coral', mark: 'line', say: 'What your website can have. Pick what you need.' },
  { at: '#work-title', dot: 'cobalt', mark: 'line', say: 'Real travel projects. Open one to see it.' },
  { at: '#faq-title', dot: 'coral', mark: 'line', say: 'Got a question? Open one to see the answer.' },
];
