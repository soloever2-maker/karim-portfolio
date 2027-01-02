export type Screen = { side: 'agent' | 'admin'; device: 'phone' | 'desktop'; src: string; alt: string; caption?: string };

// An internal tool shown from both sides. Every screen uses invented data.
export type SystemStory = {
  hero: [Screen, Screen];
  dayIntro: string;
  moments: { title: string; text: string; screens: [Screen, Screen] }[];
  portals: { id: string; title: string; points: string[]; screens: Screen[] }[];
  note: string;
};

export type Story = {
  identity?: { bottom?: boolean; tile?: string; logo?: string; logoWidth?: number; logoHeight?: number; pattern?: { src: string; label: string }; symbols?: { src: string; label: string }; note?: string; palette: { name: string; hex: string }[]; fonts: { name: string; role: string }[] };
  site?: { points: string[]; mobile: string };
  system?: SystemStory;
  app?: { appStore: string; playStore: string; points: string[]; screens: string[] };
};

// Copied word for word from what the client wrote. Do not edit the wording. `url` is the public post, when there is one.
export type ClientQuote = { thanks: string; arabic?: string; result: string; by: string; role: string; url?: string };

export type Project = {
  slug: string;
  name: string;
  line: string;
  categories: string[];
  detail: string;
  body?: string[];
  url: string;
  color: string;
  text: string;
  image: string | null;
  imageAlt?: string;
  websitePreview?: { brand: string; label: string; headline: string; accent: string; background: string; ink: string; accentColor: string };
  focus: string;
  seoTitle: string;
  status: string;
  sector: string;
  own?: boolean;
  // The live site is offline: keep the case study, hide every link to the site. Remove the flag to bring the links back.
  paused?: boolean;
  // Internal tool with no public site: no live links, and the facts show who it was made for.
  internal?: { client: string; team: string };
  story?: Story;
  quote?: ClientQuote;
};

export const projects: Project[] = [
  {
    slug: 'align-with-enjy',
    status: 'Live',
    sector: 'Wellness',
    seoTitle: 'Align with Enjy: yoga brand, website, apps',
    name: 'Align with Enjy',
    line: 'A calm, sage and terracotta identity for a ladies-only yoga and wellness studio, carried through its website and its booking apps.',
    categories: ['Identity', 'Website', 'App'],
    detail: 'The full brand for a ladies-only yoga, fitness and wellness studio in Egypt: the identity, an Arabic-first website with an English switch, and booking apps on the App Store and Google Play.',
    body: [
      'The first big question was whether to build a website or an app. Before answering it we had to be clear on what the studio needed to do and who it was really serving.',
      'Defining the audience settled it. The coach is a yoga teacher who wears the hijab, and the studio is made for women, so every decision was shaped around them.',
      'We decided to build both, because the studio needed both: a website people find and trust, and an app clients use every week to book.',
      'The result is a very feminine app that draws women in and still carries the coach\'s own identity. Clients love it, and the app has been a real success.',
    ],
    url: 'https://enjy-flow-wa.vercel.app',
    color: '#35483E',
    text: '#F4EFE5',
    image: '/work/align-with-enjy.webp',
    focus: '50% 0%',
    story: {
      identity: {
        tile: '#F4EFE5',
        logo: '/work/align-enjy-logo.webp',
        logoWidth: 548,
        logoHeight: 700,
        palette: [
          { name: 'Deep Sage', hex: '#35483E' },
          { name: 'Soft Sage', hex: '#A8B59A' },
          { name: 'Ivory', hex: '#F4EFE5' },
          { name: 'Dusty Terracotta', hex: '#C58F79' },
          { name: 'Charcoal', hex: '#35332F' },
        ],
        fonts: [
          { name: 'Playfair Display', role: 'Headlines' },
          { name: 'Jost', role: 'Body' },
          { name: 'IBM Plex Sans Arabic', role: 'Arabic body' },
          { name: 'El Messiri', role: 'Arabic headlines' },
        ],
      },
      site: {
        mobile: '/work/align-enjy-mobile.webp',
        points: [
          'Arabic first, with a one tap English switch.',
          'A step by step path from first visit to first class.',
          'Download buttons for both stores, always one tap away.',
        ],
      },
      app: {
        appStore: 'https://apps.apple.com/eg/app/align-with-enjy/id6789882055',
        playStore: 'https://play.google.com/store/apps/details?id=com.alignwithenjy.app',
        points: [
          'Weekly schedule and one tap class booking.',
          'Packages with the remaining sessions always visible.',
          'Class reminders and QR check in.',
          'Instructor profiles, package freeze and biometric sign in.',
        ],
        screens: [
          '/work/align-enjy-app-1.webp',
          '/work/align-enjy-app-2.webp',
          '/work/align-enjy-app-3.webp',
          '/work/align-enjy-app-4.webp',
        ],
      },
    },
  },
  {
    slug: 'harmony-breath',
    status: 'Live',
    sector: 'Wellness',
    seoTitle: 'Harmony Breath: Squarespace website refresh in Zürich',
    name: 'Harmony Breath',
    line: 'A calmer, more personal Squarespace website for a breathwork and yoga practitioner in Zürich, with an easier way to discover sessions and events.',
    categories: ['Website refresh', 'Squarespace'],
    detail: 'Harmony Breath is Lara’s breathwork and yoga practice in Zürich, Switzerland. The project was a visual and structural refresh of her existing Squarespace website, retaining her existing brand and content while making the experience feel warmer, clearer and more cohesive.',
    body: [
      'The aim was to help visitors find the right way to begin, whether they were looking for a private breathwork session, a group session, a yoga class or an upcoming workshop.',
      'A softer, more natural visual language carries through the pages: an earthy palette, generous typography, a flowing line inspired by the rhythm of breathing, and photography from Lara’s own practice.',
      'The sessions and events were reorganised into clear pathways, with upcoming dates on the homepage and categorised event listings that Lara can maintain in Squarespace herself.',
      'The work also refined navigation, the mobile experience and contact pathways, preserving direct enquiries through WhatsApp and keeping the site manageable without a platform migration.',
    ],
    url: 'https://www.harmonybreath.ch/',
    color: '#E1E5D6',
    text: '#34352D',
    image: '/work/harmony-breath.webp',
    imageAlt: 'Lara guiding a breathwork participant, from the Harmony Breath website',
    websitePreview: {
      brand: 'Harmonybreath',
      label: 'BREATHWORK & YOGA · ZÜRICH',
      headline: 'Balance beginnt im',
      accent: 'Atem.',
      background: '#E1E5D6',
      ink: '#34352D',
      accentColor: '#A56B4E',
    },
    focus: '50% 22%',
  },
  {
    slug: 'nefertiti-retreats',
    status: 'Live',
    sector: 'Retreats',
    seoTitle: 'Nefertiti Retreats: retreat website design',
    name: 'Nefertiti Retreats',
    line: 'A thoughtful digital experience for a retreat brand, shaped by calm visuals and a distinctive Ankh-inspired introduction.',
    categories: ['Website'],
    detail: 'A plum and cream website that opens with an Ankh-inspired scroll introduction.',
    body: [
      'The goal was to make visitors feel they are stepping into a different world the moment the site opens, not landing on just another retreat booking page.',
      'That is why the introduction works differently. Before anything else appears, an Ankh-inspired scroll sequence sets the mood and invites people in.',
      'The brand identity gave the site its own look. The plum, gold and mint palette and the Ankh carry through every page, so it feels like Nefertiti and nothing else.',
      'The hardest part was explaining the services. We solved it with a clear design, a clear journey from the first page to booking, and very plain wording, so a visitor always knows what is offered and what to do next.',
    ],
    url: 'https://nefertitiretreats.com',
    quote: {
      thanks: "Thanks Kareem I couldn't do it without you.",
      result: "I had such a great experience working with him on my business website! He was always there whenever I had a comment or wanted to make a change, and he got things done quickly. He also shared lots of helpful tips to make the site look and work even better. I’m really happy with how it turned out and would definitely ask for professional help in any future projects.",
      by: 'Azza',
      role: 'Founder, Nefertiti Retreats',
    },
    color: '#7E3560',
    text: '#FBF6EC',
    image: '/work/nefertiti.webp',
    focus: '50% 0%',
    story: {
      identity: {
        bottom: true,
        tile: '#F3F0E8',
        logo: '/work/nefertiti-ankh.svg',
        logoWidth: 568,
        logoHeight: 941,
        note: 'The Ankh, the key of life, opens the website: a scroll introduction built around it.',
        palette: [
          { name: 'Plum', hex: '#8D4C65' },
          { name: 'Deep Plum', hex: '#6B3A4E' },
          { name: 'Gold', hex: '#F1D288' },
          { name: 'Mint', hex: '#A2D1B1' },
          { name: 'Teal', hex: '#65C0B7' },
        ],
        fonts: [],
      },
    },
  },
  {
    slug: 'leley-camp',
    status: 'Live',
    sector: 'Hospitality',
    seoTitle: 'Leley Camp: Nuweiba camp website design',
    name: 'Leley Camp',
    line: 'A digital experience inspired by the textures, colors, and spirit of Bedouin life in Nuweiba.',
    categories: ['Identity', 'Website', 'Booking', 'Menu'],
    detail: 'A hospitality website in Nuweiba, Egypt, with Bedouin rug inspired textures, a booking flow and a food menu.',
    body: [
      'Leley Camp needed to look like itself. The place had a warm, family feeling, but its identity was hard to put across, so we built a friendly new one with colors taken straight from its setting: the deep sea, the reef, the desert sand and the red of a Bedouin carpet.',
      'The website had to make guests feel they are coming to a place like them, somewhere relaxed and familiar where they belong, before they even arrive.',
      'Then came the menu. Guests should not have to leave their cabin and walk to the buffet to ask for food or a coffee. With the digital menu they order everything from bed, so the stay stays quiet and fully restful.',
      'The site was also built for search, so travelers from abroad can find the camp on Google. It worked: Leley Camp now gets foreign guests through the website.',
    ],
    url: 'https://www.leleycamp.com',
    color: '#0F3A49',
    text: '#FBF6EC',
    image: '/work/leley-camp.webp',
    focus: '50% 0%',
    story: {
      identity: {
        tile: '#9B2C2C',
        pattern: { src: '/work/leley-rug.svg', label: 'The Bedouin rug band' },
        palette: [
          { name: 'Deep Sea', hex: '#0F3A4A' },
          { name: 'Reef', hex: '#1F8F98' },
          { name: 'Desert Sand', hex: '#EFE4D2' },
          { name: 'Bedouin Carpet', hex: '#9B2C2C' },
          { name: 'Sinai Dawn', hex: '#C9A7A1' },
        ],
        fonts: [
          { name: 'Fraunces', role: 'Headlines' },
          { name: 'IBM Plex Sans Arabic', role: 'Body and Arabic' },
          { name: 'Aref Ruqaa', role: 'Arabic headlines' },
        ],
      },
    },
  },
  {
    slug: 'tima-silver',
    status: 'Live',
    sector: 'Jewelry',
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
    status: 'Identity evolution',
    sector: 'Coaching',
    seoTitle: 'The Inner Meridian: coaching website design',
    name: 'The Inner Meridian',
    line: 'A personal digital experience built around a signature line that connects the journey through the page.',
    categories: ['Identity evolution', 'Website'],
    detail: 'A website for a Swiss coaching client, built around The Inner Line, a signature line that draws itself down the page.',
    body: [
      'The first thing the coach told me was: this website does not look like me.',
      'Through our conversations and the ideas we shaped together, we built a website that expresses who she is: her own identity and the tone she wants people to hear.',
      'Out of that came The Inner Meridian Line, or simply The Inner Line. It is how the site speaks to clients, showing that we understand their problems and the weight they carry, and that we are reaching out a hand to anyone who needs help.',
      'The coach loves the design exactly as it is now.',
    ],
    url: 'https://www.theinnermeridian.com/',
    quote: {
      thanks: 'A HUGE thank you to my friend Kareem Rashad - for the support, the dedication and for being you 🤍',
      arabic: 'تسلم إيدك يا كابتن!',
      result: 'So the new Inner Meridian is genuinely me, inviting you into my world, with no performance mask. Just me, between my worlds, and the richness that comes with it.',
      by: 'Elisa Papi',
      role: 'The Inner Meridian',
      url: 'https://lnkd.in/p/e3Z2wcAT',
    },
    color: '#A94B35',
    text: '#FBF6EC',
    image: '/work/inner-meridian.webp',
    focus: '0% 0%',
    story: {
      identity: {
        tile: '#F7F1E8',
        symbols: { src: '/work/inner-meridian-symbols.webp', label: 'The symbol family: Seed, Root, Threshold, Alignment and Horizon' },
        note: 'The Inner Line is the signature of the identity: one continuous line that draws itself down the page and grows into a living network of roots. The client\'s own logo stays unchanged.',
        palette: [
          { name: 'Warm Sand', hex: '#F7F1E8' },
          { name: 'Soft Sand', hex: '#EFE5D6' },
          { name: 'Clay', hex: '#B4634A' },
          { name: 'Deep Clay', hex: '#99543F' },
          { name: 'Roasted Brown', hex: '#3A2A24' },
          { name: 'Ink Brown', hex: '#2F2420' },
        ],
        fonts: [
          { name: 'Fraunces', role: 'Headlines' },
          { name: 'Inter', role: 'Body' },
          { name: 'Aref Ruqaa', role: 'Arabic accents' },
        ],
      },
    },
  },
  {
    slug: 'white-desert-trips',
    status: 'In progress',
    sector: 'Travel',
    seoTitle: 'White Desert Trips: desert safari website',
    name: 'White Desert Trips',
    line: 'A warm, sun-baked website for a Bedouin-run desert safari company in Egypt\'s Bahariya Oasis, built to turn a first look into a WhatsApp booking.',
    categories: ['Website', 'Booking', 'Admin dashboard'],
    detail: 'A tours website for a desert safari company in the Bahariya Oasis: one to eight day trips to the White Desert, the Black Desert, Siwa and Fayoum, with day-by-day itineraries, a booking form, WhatsApp on every page, a blog, and a private dashboard where the owners manage bookings, trips, posts and reviews.',
    body: [
      'The trips are led by Bedouin guides who were born in the oasis, so the site had to feel like the desert itself: sand and clay colours, a hand-drawn badge of the White Desert rocks, a tent and a campfire, and big photos of the real camp under the stars.',
      'Most travelers find the trip from abroad and want to talk to a person before they book. So WhatsApp sits on every page, and the booking form can send the request straight to WhatsApp, already filled in with the trip, the dates and the group size, so the conversation starts in the right place.',
      'Each trip has its own page with a day-by-day plan, what is included and the best months to go. Travelers can save the trips they like and come back to compare them later.',
      'Behind the site is a simple dashboard. The owners add and edit trips, write blog posts, manage reviews and follow every booking request without touching any code.',
    ],
    url: 'https://white-desert-trips.vercel.app',
    color: '#A94F22',
    text: '#FBF6EC',
    image: '/work/white-desert.webp',
    focus: '0% 0%',
    story: {
      identity: {
        tile: '#F6EFE3',
        logo: '/work/white-desert-logo.webp',
        logoWidth: 480,
        logoHeight: 480,
        palette: [
          { name: 'Sand', hex: '#F6EFE3' },
          { name: 'Dune', hex: '#EFE4D0' },
          { name: 'Desert Sun', hex: '#E3A857' },
          { name: 'Canyon', hex: '#C2622D' },
          { name: 'Burnt Clay', hex: '#9C4A1D' },
          { name: 'Campfire Ink', hex: '#2A1F17' },
        ],
        fonts: [
          { name: 'Alegreya', role: 'Headlines' },
          { name: 'Inter', role: 'Navigation and labels' },
        ],
      },
    },
  },
  {
    slug: 'solo-retreats',
    status: 'Own brand',
    sector: 'Retreats',
    seoTitle: 'Solo Retreats: retreat brand and website',
    name: 'Solo Retreats',
    line: 'A small-group retreat brand with a sunset-inspired identity and a digital experience built around its spirit.',
    categories: ['Own brand', 'Identity', 'Website'],
    detail: 'My own small-group retreats brand: a small figure walking towards a setting sun, and a wordmark whose "o" is that sun going down. Pine green, desert sand and a warm amber, with a calm serif for the headlines.',
    body: [
      'I wanted to run a different kind of retreat: a trip that feels special, full of small details, where people also get to meet new people.',
      'From the start I made it clear that we travel with trusted partners, for transport and for the camps, and only to well-known places, never to unknown spots.',
      'Comfort was planned on purpose. The buses are very comfortable, and we never fill a bus completely: there are always one or two empty seats, so anyone who wants to rest or stretch out can sit as they like.',
      'People loved it, and the reviews of the retreats have been amazing.',
    ],
    url: 'https://solo-retreats.vercel.app',
    color: '#D69C55',
    text: '#24332D',
    image: '/work/solo-retreats.webp',
    focus: '0% 0%',
    own: true,
    story: {
      identity: {
        tile: '#F6F3ED',
        logo: '/work/solo-retreats-mark.svg',
        logoWidth: 100,
        logoHeight: 100,
        palette: [
          { name: 'Pine', hex: '#26473D' },
          { name: 'Amber', hex: '#D69C55' },
          { name: 'Clay', hex: '#8F5526' },
          { name: 'Dune', hex: '#E7E1D5' },
          { name: 'Sand', hex: '#F6F3ED' },
          { name: 'Ink', hex: '#24332D' },
        ],
        fonts: [
          { name: 'Newsreader', role: 'Headlines' },
          { name: 'Figtree', role: 'Body' },
          { name: 'IBM Plex Sans Arabic', role: 'Arabic' },
        ],
      },
    },
  },
  {
    slug: 'travel-legends-egypt',
    status: 'Case study',
    paused: true,
    sector: 'Travel',
    seoTitle: 'Travel Legends Egypt: brand and website',
    name: 'Travel Legends Egypt',
    line: 'A distinctive travel identity and a multilingual digital experience inspired by the spirit of Egypt.',
    categories: ['Identity', 'Website', 'Multilingual'],
    detail: 'A Nile blue and gold identity built around a Horus falcon, with a multilingual travel website.',
    body: [
      'We took the website down and rebuilt it three times. Each version taught us more about how the travel market in Egypt really works.',
      'Along the way we did deep research into every competitor and where each one stands, which let us decide exactly where Travel Legends Egypt should sit in the market.',
      'From there the question changed: what do we give travelers so a trip is not just an experience? The aim was loyal clients who come back and bring others with them.',
      'So everything is built around comfort and trust. When travelers feel safe and looked after from the first page to the last day of the trip, they become the brand\'s best marketing by word of mouth. That is what happened.',
    ],
    url: 'https://travellegendsegypt.com',
    color: '#1C4A6B',
    text: '#FBF6EC',
    image: '/work/travel-legends.webp',
    focus: '50% 0%',
    story: {
      identity: {
        tile: '#E8DCC4',
        logo: '/work/travel-legends-falcon-nile.webp',
        logoWidth: 320,
        logoHeight: 294,
        palette: [
          { name: 'Gold', hex: '#B8954F' },
          { name: 'Lapis', hex: '#1F4E6B' },
          { name: 'Turquoise', hex: '#2E8C86' },
          { name: 'Deep Nile', hex: '#10303F' },
          { name: 'Sand', hex: '#E8DCC4' },
          { name: 'Ivory', hex: '#F6F0E4' },
        ],
        fonts: [
          { name: 'Marcellus', role: 'Headlines' },
          { name: 'Cinzel', role: 'Wordmark' },
          { name: 'Cormorant Garamond', role: 'Slogan and pull quotes' },
          { name: 'Jost', role: 'Body' },
        ],
      },
    },
  },
  {
    slug: 'call-center-system',
    status: 'In use',
    sector: 'Real estate',
    internal: { client: 'Real estate company in Egypt', team: '8 to 20 agents' },
    seoTitle: 'Call Center System: agent and admin portals',
    name: 'Call Center System',
    line: 'Two connected portals that run a call center\'s day: one for the agents, and one for the people who manage them.',
    categories: ['Web app', 'Dashboards'],
    detail: 'An internal system for the customer service team of a real estate company in Egypt. Agents see their shift, log their calls and send requests in one portal. Managers plan the week, follow performance and answer those requests in the other.',
    body: [
      'The team used to run on Google Sheets. As the data grew, the sheets started to freeze, and the work slowed down with them.',
      'I take calls on that same team, so I built the system around how a shift really goes. Teams of 8 to 20 agents have worked on it.',
    ],
    url: '',
    color: '#0B1220',
    text: '#F4EFE5',
    image: '/work/call-center-admin-dashboard.webp',
    imageAlt: 'Admin dashboard with agents on shift, calls today and pending requests',
    focus: '0% 0%',
    story: {
      system: {
        hero: [
          { side: 'admin', device: 'desktop', src: '/work/call-center-admin-dashboard.webp', alt: 'Admin dashboard with agents on shift, calls today and pending requests' },
          { side: 'agent', device: 'phone', src: '/work/call-center-agent-day.webp', alt: 'Agent portal on a phone, showing today\'s shift and break times' },
        ],
        dayIntro: 'Both portals share one database. What happens on one side shows up on the other, with no file to send and nothing to copy.',
        moments: [
          {
            title: 'The week is published',
            text: 'The admin fills the week and publishes it. Break times are then set for every agent, spread out to keep people on the queue.',
            screens: [
              { side: 'admin', device: 'desktop', src: '/work/call-center-admin-schedule.webp', alt: 'Weekly schedule with a shift or day off for each agent', caption: 'plans the whole team in one table.' },
              { side: 'agent', device: 'phone', src: '/work/call-center-agent-schedule.webp', alt: 'An agent\'s own week on a phone, with today highlighted', caption: 'opens the phone and sees the week.' },
            ],
          },
          {
            title: 'A customer calls',
            text: 'The agent logs the call while it is still fresh: who called, which project and why. The same call is counted on the admin dashboard, sorted by reason.',
            screens: [
              { side: 'agent', device: 'desktop', src: '/work/call-center-agent-call.webp', alt: 'Call log form with the project, category and customer filled in', caption: 'logs the call in one form.' },
              { side: 'admin', device: 'desktop', src: '/work/call-center-admin-dashboard.webp', alt: 'Admin dashboard with calls by reason for the month', caption: 'sees why people are calling.' },
            ],
          },
          {
            title: 'Plans change',
            text: 'An agent asks to move a break, swap a shift or take a day off. The admin approves or rejects it, and the answer appears on the agent\'s side.',
            screens: [
              { side: 'agent', device: 'phone', src: '/work/call-center-agent-requests.webp', alt: 'An agent\'s requests, one pending and two approved', caption: 'sends it and follows the status.' },
              { side: 'admin', device: 'desktop', src: '/work/call-center-admin-requests.webp', alt: 'All agent requests in one inbox with filters by type', caption: 'answers every request from one inbox.' },
            ],
          },
        ],
        portals: [
          {
            id: 'agent',
            title: 'The agent portal',
            points: [
              'Today\'s shift, break times and who else is available.',
              'A break timer that counts against the daily allowance.',
              'Call and WhatsApp logs, with reminders to follow up.',
              'Calls can still be logged when the internet drops.',
            ],
            screens: [
              { side: 'agent', device: 'phone', src: '/work/call-center-agent-day.webp', alt: 'Today\'s shift, breaks and break timer' },
              { side: 'agent', device: 'phone', src: '/work/call-center-agent-log.webp', alt: 'Follow-up reminders and the agent\'s own call log' },
            ],
          },
          {
            id: 'admin',
            title: 'The admin portal',
            points: [
              'Monthly performance for every agent in one table.',
              'Call quality reviews that turn into a monthly score.',
              'Break coverage checked before it becomes a problem.',
              'Each manager opens only the pages they are allowed to.',
            ],
            screens: [
              { side: 'admin', device: 'desktop', src: '/work/call-center-admin-kpis.webp', alt: 'Monthly performance table for all agents' },
              { side: 'admin', device: 'desktop', src: '/work/call-center-admin-quality.webp', alt: 'Call quality review with star ratings and a live score' },
            ],
          },
        ],
        note: 'These are the real screens, filled with invented names and numbers.',
      },
    },
  },
];

export const published = projects.filter((p) => p.image);

export type Concept = {
  name: string;
  line: string;
  url: string | null;
  color: string;
  text: string;
  image: string | null;
  focus: string;
  status: string;
};

export const concepts: Concept[] = [
  {
    name: 'ZAD Speciality Coffee',
    line: 'A website and brand book for a speciality coffee cafe, in progress with the client.',
    url: 'https://zad-site-nine.vercel.app',
    color: '#5C2A35',
    text: '#FBF6EC',
    image: '/work/zad.webp',
    focus: '50% 0%',
    status: 'In progress',
  },
  {
    name: 'Outfit',
    line: 'A website and brand identity for a clothing store, in progress with the client.',
    url: 'https://out-fit-nu.vercel.app/en',
    color: '#121212',
    text: '#F4F0E6',
    image: '/work/outfit.webp',
    focus: '50% 0%',
    status: 'In progress',
  },
];

export const contact = {
  email: 'Soloever2@gmail.com',
  whatsapp: 'https://wa.me/201111509666',
  linkedin: 'https://www.linkedin.com/in/madebykareem',
  behance: 'https://www.behance.net/kareemsolo',
  instagram: 'https://www.instagram.com/i_am_solo',
  facebook: 'https://www.facebook.com/share/1DhnV4oKgf/',
};
