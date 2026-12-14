export const productionUrl = 'https://madebykareem.com';

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL ? productionUrl : 'http://localhost:3000');

export const siteName = 'Kareem Rashad';

export function trim(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')) + '.';
}

export const faqs = [
  {
    q: 'What does Kareem Rashad do?',
    a: "I'm an independent designer and developer based in Cairo, Egypt. I build brand identities and the websites that go with them, so the logo, colors and tone of voice are decided before the first page is designed. The websites are usually built with Next.js.",
  },
  {
    q: 'Why build the brand identity before the website?',
    a: 'A website needs something real to say. When the identity comes first, the colors, logo and voice are already clear, so the site feels like the brand instead of a template. It also saves rounds of changes later, because the design decisions are made once, in the right order.',
  },
  {
    q: 'Do you work with clients outside Egypt?',
    a: 'Yes. I am based in Cairo and work in English. The Inner Meridian is a website for a coaching client in Switzerland, and Travel Legends Egypt is published in several languages for travelers from around the world.',
  },
  {
    q: 'What kinds of websites have you built?',
    a: 'Travel and tour brands like Travel Legends Egypt, retreat brands like Nefertiti Retreats and Solo Retreats, a Bedouin camp in Nuweiba called Leley Camp, and a personal brand website for The Inner Meridian.',
  },
  {
    q: 'Do you also do social media?',
    a: "Social media is not my main work, and I'm not a social media agency. Because I build the identity first, I can share a few content ideas that fit the brand as a bonus.",
  },
  {
    q: 'How can I contact you?',
    a: 'Email me at Soloever2@gmail.com, or message me on WhatsApp, LinkedIn, Instagram or Facebook. You can also see more of my work on Behance. The links are in the contact section at the bottom of this page.',
  },
];

// Width and height for a next/image shown at a fixed small size: the longest side becomes `box`,
// so the image gets a 1x/2x srcset close to its real display size instead of every width up to the largest.
export function fit(w: number, h: number, box: number) {
  const s = box / Math.max(w, h);
  return { width: Math.round(w * s), height: Math.round(h * s) };
}
