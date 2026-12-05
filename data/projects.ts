export type Project = {
  slug: string;
  name: string;
  line: string;
  categories: string[];
  detail: string;
  url: string;
  color: string;
  text: string;
  image: string | null;
  focus: string;
  seoTitle: string;
  own?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'travel-legends-egypt',
    seoTitle: 'Travel Legends Egypt: brand and website',
    name: 'Travel Legends Egypt',
    line: 'A distinctive travel identity and a multilingual digital experience inspired by the spirit of Egypt.',
    categories: ['Identity', 'Website', '6 languages'],
    detail: 'A Nile blue and gold identity built around a Horus falcon, with a travel website in six languages.',
    url: 'https://travellegendsegypt.com',
    color: '#1C4A6B',
    text: '#FBF6EC',
    image: '/work/travel-legends.webp',
    focus: '50% 0%',
  },
  {
    slug: 'nefertiti-retreats',
    seoTitle: 'Nefertiti Retreats: retreat website design',
    name: 'Nefertiti Retreats',
    line: 'A thoughtful digital experience for a retreat brand, shaped by calm visuals and a distinctive Ankh-inspired introduction.',
    categories: ['Website'],
    detail: 'A plum and cream website that opens with an Ankh-inspired scroll introduction.',
    url: 'https://nefertitiretreats.com',
    color: '#7E3560',
    text: '#FBF6EC',
    image: '/work/nefertiti.webp',
    focus: '50% 0%',
  },
  {
    slug: 'leley-camp',
    seoTitle: 'Leley Camp: Nuweiba camp website design',
    name: 'Leley Camp',
    line: 'A digital experience inspired by the textures, colors, and spirit of Bedouin life in Nuweiba.',
    categories: ['Website', 'Booking', 'Menu'],
    detail: 'A hospitality website in Nuweiba, Egypt, with Bedouin rug inspired textures, a booking flow and a food menu.',
    url: 'https://www.leleycamp.com',
    color: '#0F3A49',
    text: '#FBF6EC',
    image: '/work/leley-camp.webp',
    focus: '50% 0%',
  },
  {
    slug: 'tima-silver',
    seoTitle: 'Tima Silver: jewelry catalog website',
    name: 'Tima Silver&more',
    line: 'A calm and elegant digital catalog where every detail reflects the character of the jewelry brand.',
    categories: ['Identity', 'Catalog website'],
    detail: 'A beige and sage green jewelry catalog, with a rotating gem detail on the logo.',
    url: 'https://tima-silver.vercel.app',
    color: '#A8BDA0',
    text: '#231F20',
    image: null,
    focus: '50% 0%',
  },
  {
    slug: 'the-inner-meridian',
    seoTitle: 'The Inner Meridian: coaching website design',
    name: 'The Inner Meridian',
    line: 'A personal digital experience built around a signature line that connects the journey through the page.',
    categories: ['Identity evolution', 'Website'],
    detail: 'A website for a Swiss coaching client, built around The Inner Line, a signature line that draws itself down the page.',
    url: 'https://www.theinnermeridian.com',
    color: '#A94B35',
    text: '#FBF6EC',
    image: '/work/inner-meridian.webp',
    focus: '0% 0%',
  },
  {
    slug: 'solo-retreats',
    seoTitle: 'Solo Retreats: retreat brand and website',
    name: 'Solo Retreats',
    line: 'A small-group retreat brand with a sunset-inspired identity and a digital experience built around its spirit.',
    categories: ['Own brand', 'Identity', 'Website'],
    detail: 'My own small-group retreats brand, with a wordmark whose "o" is a setting sun.',
    url: 'https://solo-retreats.vercel.app',
    color: '#E0A25A',
    text: '#231F20',
    image: '/work/solo-retreats.webp',
    focus: '0% 0%',
    own: true,
  },
];

export const published = projects.filter((p) => p.image);

export type Concept = {
  name: string;
  line: string;
  url: string;
  color: string;
  text: string;
  image: string;
  focus: string;
};

export const concepts: Concept[] = [
  {
    name: 'White Desert Trips',
    line: 'A concept website for a desert tours company.',
    url: 'https://white-desert-trips-demo.vercel.app',
    color: '#A94F22',
    text: '#FBF6EC',
    image: '/work/white-desert.webp',
    focus: '0% 0%',
  },
  {
    name: 'ZAD Speciality Coffee',
    line: 'A cafe website and brand book concept.',
    url: 'https://zad-site-nine.vercel.app',
    color: '#5C2A35',
    text: '#FBF6EC',
    image: '/work/zad.webp',
    focus: '50% 0%',
  },
];

export const contact = {
  email: 'Soloever2@gmail.com',
  whatsapp: 'https://wa.me/201111509666',
  linkedin: 'https://www.linkedin.com/in/kareem-rashad-93b258a2',
  instagram: 'https://www.instagram.com/i_am_solo',
  facebook: 'https://www.facebook.com/share/1DhnV4oKgf/',
};
