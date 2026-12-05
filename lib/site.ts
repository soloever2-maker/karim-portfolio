export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const siteName = 'Karim Rashad';

export function trim(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')) + '.';
}

export const faqs = [
  {
    q: 'What does Karim Rashad do?',
    a: "I'm an independent designer and developer based in Cairo, Egypt. I build brand identities and the websites that go with them, so the logo, colors and tone of voice are decided before the first page is designed. The websites are usually built with Next.js.",
  },
  {
    q: 'Why build the brand identity before the website?',
    a: 'A website needs something real to say. When the identity comes first, the colors, logo and voice are already clear, so the site feels like the brand instead of a template. It also saves rounds of changes later, because the design decisions are made once, in the right order.',
  },
  {
    q: 'Do you work with clients outside Egypt?',
    a: 'Yes. I am based in Cairo and work in English. The Inner Meridian is a website for a coaching client in Switzerland, and Travel Legends Egypt is published in six languages for travelers from around the world.',
  },
  {
    q: 'What kinds of websites have you built?',
    a: 'Travel and tour brands like Travel Legends Egypt, retreat brands like Nefertiti Retreats and Solo Retreats, a Bedouin camp in Nuweiba called Leley Camp, a jewelry catalog for Tima Silver, and a personal brand website for The Inner Meridian.',
  },
  {
    q: 'Do you also do social media?',
    a: "Social media is not my main work, and I'm not a social media agency. Because I build the identity first, I can share a few content ideas that fit the brand as a bonus.",
  },
  {
    q: 'How can I contact you?',
    a: 'Email me at Soloever2@gmail.com, or message me on WhatsApp, LinkedIn, Instagram or Facebook. The links are in the contact section at the bottom of this page.',
  },
];
