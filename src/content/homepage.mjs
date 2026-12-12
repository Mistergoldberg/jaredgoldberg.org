export const site = {
  identity: 'jaredgoldberg.org',
  origin: 'https://jaredgoldberg.org',
  footerIdentity: 'JAREDGOLDBERG.ORG',
  name: 'Jared Goldberg',
  nameLines: ['Jared', 'Goldberg'],
  title: 'Art, Archives and Systems | Practice Index',
  role: 'Artist · Systems designer · Writer',
  copyright: '© 2026 Jared Goldberg',
  googleTagId: 'G-N6X517GEQ2',
};

export const sectionRoutes = [
  { key: 'media', label: 'Media, Archives and Memory', href: '/media-archives-and-memory/' },
  { key: 'community', label: 'Learning, Work and Agency', href: '/community-service/' },
  { key: 'systems', label: 'Systems and Institutions', href: '/systems-and-institutions/' },
  { key: 'art', label: 'Art', href: '/art/' },
];

export const navigation = [
  { label: 'Home', href: '/' },
  { label: "Explore Jared's practice", children: sectionRoutes.map(({ label, href }) => ({ label, href })) },
];

export const homepage = {
  introduction: [
    'Jared Goldberg makes art, software, public projects and large work systems. The forms change. The main question does not: how do rules shape what people see, value and do?',
  ],
  indexHeading: 'Four ways into the work',
  sections: [
    {
      media: {src:'/images/index-picarty.jpg', alt:'Picarty Mashup: a composite photographic portrait in a gold frame against a colourful patterned background.', width:1920, height:1080},
      caption: 'Picarty · Participatory media',
      title: 'Media, archives and memory',
      href: '/media-archives-and-memory/',
      summary: 'How does a photograph change when it becomes a sequence, a playable archive or material for another artist\'s self-portrait? Follow 640 × 480, Pixilation and Narcissus as Narcosis through Picarty.',
      action: 'Explore the image archives and participatory media',
    },
    {
      media: {src:'/images/index-the-money-club.webp', alt:'Three young people gathered around a tablet in The Money Club’s project image.', width:1280, height:585},
      caption: 'The Money Club · Learning through participation',
      title: 'Learning, work and agency',
      href: '/community-service/',
      summary: 'What must a system provide before a person can act? The Money Club tests an education method with young people. Capability Works proposes a way to rebuild jobs around actual capabilities.',
      action: 'Explore the education and employment projects',
    },
    {
      media: {src:'/images/index-photography.webp', alt:'Two models with colourful swimming rings beside the sea.', width:1200, height:675},
      caption: 'Commercial photography · The China years',
      title: 'Systems and institutions',
      href: '/systems-and-institutions/',
      summary: 'How do factories and retailers turn decisions into products, shelf space and media? Read an institutional account of the roles, measures and incentives behind Goldberg\'s work in China and Canadian retail.',
      action: 'Explore the systems and institutions',
    },
    {
      media: {src:'/images/index-duchamped.jpg', alt:'A small metal can labelled Artist’s Shit, signed Piero Manzoni, on a white background.', width:1920, height:1080},
      caption: 'Duchamped · Art and the manufacture of value',
      title: 'Art and the manufacture of value',
      href: '/art/',
      summary: 'What happens when an artist changes the frame around an object, an institution or a price? Through The Subversive Artist and Duchamped, Goldberg examines how cultural significance is constructed, how economic value is manufactured and where the two become indistinguishable.',
      action: 'Explore the art practice',
    },
  ],
  about: {
    title: 'About this index',
    paragraphs: [
      'The projects are connected by recurring acts of selection, arrangement, participation and circulation. Those connections are a way to read the work, not a claim that all the projects mean the same thing. This index supplies context. The photographs, interfaces, artworks, programs and first-person accounts live at their own sites.',
    ],
    links: [
      { label: "Read Jared Goldberg's first-person essays and work accounts", href: 'https://jaredgoldberg.ca/writing/' },
      { label: 'Visit the art practice at Duchamped', href: 'https://duchamped.com/' },
    ],
  },
};
