// Content of the service pages. The layout they share is components/ServicePage.tsx.
export type Service = {
  path: string;
  title: string;
  description: string;
  menuLabel: string;
  menuWords: string;
  heading: string;
  lead: string;
  intro: { title: string; text: string };
  points: string[];
  workTitle: string;
  work: string[]; // project slugs, in the order they are shown
  faqs: { q: string; a: string }[];
  closing: string;
};

export const travelService: Service = {
  path: '/travel-website-design',
  title: 'Travel Website Design',
  description:
    'Travel website design for tour companies, camps and retreat brands: identity, itineraries, booking and WhatsApp. Working with Europe and the Gulf.',
  menuLabel: 'Travel websites',
  menuWords: 'tours camps retreats booking service',
  heading: 'Travel website design',
  lead: 'Websites for tour companies, camps and retreat brands, built around their own identity and made to turn a first look into a booking.',
  intro: {
    title: 'Built for how travelers decide',
    text: 'Most travelers find a trip from abroad, on a phone, and need to trust you before they pay. So the website has to show the place honestly, answer the practical questions and make it easy to reach a person.',
  },
  points: [
    'A brand identity first, when you need one: logo, colors, typography and tone of voice.',
    'Trip pages with day-by-day itineraries, what is included and the best time to go.',
    'A booking form and WhatsApp, so travelers can talk to a person before they book.',
    'More than one language, when your travelers need it.',
    'A simple dashboard to edit trips and follow booking requests.',
    'Built with Next.js to be fast, search-friendly and easy to use on a phone.',
  ],
  workTitle: 'Travel and retreat work',
  work: ['white-desert-trips', 'nefertiti-retreats', 'solo-retreats', 'leley-camp', 'travel-legends-egypt'],
  faqs: [
    {
      q: 'Do you work with travel companies in Europe and the Gulf?',
      a: 'Yes. I am based in Cairo and work remotely, in English or Arabic.',
    },
    {
      q: 'Can travelers book or ask through the website?',
      a: 'Yes. A booking form can send the request straight to WhatsApp, filled in with the trip, the dates and the group size.',
    },
    {
      q: 'Can you design websites for retreats too?',
      a: 'Yes. Nefertiti Retreats and Solo Retreats are retreat websites I built, with their own look and a clear path from the first page to booking.',
    },
    {
      q: 'Do I need a brand identity before the website?',
      a: 'If you already have one, the website is built on it. If not, we decide the identity first so the site feels like your brand and not a template.',
    },
    {
      q: 'How much does a travel website cost?',
      a: 'It depends on the size of the work: how many pages and languages you need, whether you need a brand identity first, and whether you want booking or a dashboard. We talk it through in a free consultation, then agree the scope and price in writing before any work starts.',
    },
    {
      q: 'How long does a travel website take?',
      a: 'That depends on the size of the work too. A few pages take less time than a site with many trips, several languages and booking. Having your texts and photos ready also speeds things up. We agree the timeline in writing before we start.',
    },
  ],
  closing: 'Planning a travel website?',
};

export const retreatService: Service = {
  path: '/retreat-website-design',
  title: 'Retreat Website Design',
  description:
    'Retreat website design by someone who runs his own retreats: brand identity, clear program pages, booking and WhatsApp. For hosts in Europe and the Gulf.',
  menuLabel: 'Retreat websites',
  menuWords: 'retreats wellness yoga hosts booking service',
  heading: 'Retreat website design',
  lead: 'Websites for retreat hosts, made by a designer who runs his own retreats.',
  intro: {
    title: 'I know both sides of a retreat',
    text: 'I design websites, and I also run Solo Retreats, my own small-group retreats in Egypt. So I know what people ask before they join: who is leading, who else is coming, where they will sleep and what is included. A good retreat website answers these before they have to ask.',
  },
  points: [
    'A brand identity first, when you need one.',
    'A page for each retreat: dates, daily program, place, and what is included.',
    'A clear introduction to the host, so people know who they are trusting.',
    'Booking requests by form or straight to WhatsApp.',
    'Real reviews from past guests.',
    'More than one language, when your guests need it.',
    'A simple dashboard to add new retreats and dates yourself.',
  ],
  workTitle: 'Retreat and wellness work',
  work: ['nefertiti-retreats', 'solo-retreats', 'the-inner-meridian', 'harmony-breath'],
  faqs: [
    {
      q: 'What should a retreat website include?',
      a: 'The dates, the place, the daily program, what is included, who is leading it and how to book. Add real photos and guest reviews, because people are choosing who to trust with their time, not only where to go.',
    },
    {
      q: 'How much does a retreat website cost?',
      a: 'It depends on the size of the work: the number of pages and languages, whether you need a brand identity, and whether you want booking or a dashboard. The first consultation is free, and we agree the price in writing before starting.',
    },
    {
      q: 'How long does it take?',
      a: 'It depends on the size of the work and how ready your texts and photos are. We agree the timeline in writing before we start.',
    },
    {
      q: 'Can I update the retreats myself?',
      a: 'Yes. With a dashboard, you can add a new retreat, change dates and replace photos without touching any code.',
    },
  ],
  closing: 'Planning a retreat website?',
};

export const services = [travelService, retreatService];
