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
  { key: 'community', label: 'Learning, Work and Agency', href: '/community-service/' },
  { key: 'systems', label: 'Systems and Institutions', href: '/systems-and-institutions/' },
  { key: 'art', label: 'Art', href: '/art/' },
  { key: '640x480', label: '640 × 480', href: '/640x480/' },
  { key: 'picarty', label: 'Picarty', href: '/picarty/' },
  { key: 'insert-catchy-title-here', label: 'Insert Catchy Title Here', href: '/insert-catchy-title-here/' },
];

export const navigation = [
  { label: 'Home', href: '/' },
  { label: "Explore Jared's practice", children: sectionRoutes.map(({ label, href }) => ({ label, href })) },
];

export const homepage = {
  introduction: [
    'Jared Goldberg makes art, software, public projects and large work systems. The forms change. The main question does not: how do rules shape what people see, value and do?',
  ],
  indexHeading: 'Six ways into the work',
  sections: [
    {
      media: {src:'/images/index-the-money-club.webp', alt:'Three young people gathered around a tablet in The Money Club’s project image.', width:1280, height:585},
      caption: 'The Money Club · Learning through participation',
      title: 'Learning, work and agency',
      href: '/community-service/',
      summary: 'What must a system provide before a person can act? The Money Club tests an education method with young people. Capability Works proposes a way to rebuild jobs around actual capabilities.',
      action: 'Explore the education and employment projects',
    },
    {
      media: {src:'/images/systems-and-institutions.png', alt:'A compass surrounded by shipping, transit, energy and industrial infrastructure.', width:1536, height:1024},
      caption: 'Systems and institutions · Manufacturing and retail',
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
    {
      "media": {
        "src": "/images/media-archives-and-memory.png",
        "alt": "A six-frame collage of a person holding a Pretec DC530 camera, the camera alone, and overexposed light.",
        "width": 1920,
        "height": 1080
      },
      "caption": "Photography, Technology and Memory",
      "title": "640 × 480",
      "href": "/640x480/",
      "summary": "What began in 2002 with a second-hand digital camera became a decades-long experiment in photography, movement and memory. Working within the constraints of early digital imaging, Goldberg examines how the technologies used to record our lives shape the way we remember them.",
      "action": "Explore the project"
    },
    {
      "media": {
        "src": "/images/index-picarty.jpg",
        "alt": "Picarty Mashup: a composite photographic portrait in a gold frame against a colourful patterned background.",
        "width": 1920,
        "height": 1080
      },
      "caption": "Participation, Identity and Authorship",
      "title": "Picarty",
      "href": "/picarty/",
      "summary": "Originally released as the mobile application Mashup in 2012, Picarty transforms the familiar act of taking a self-portrait into an experiment in collective authorship. The work questions where artistic agency resides when the participant, the artist and the software each contribute to the image.",
      "action": "Explore the project"
    },
    {
      "media": {
        "src": "/images/insert-catchy-title-here.jpg",
        "alt": "Still from Insert Catchy Title Here, Jared Goldberg's documentary filmed at a Chinese toy factory.",
        "width": 1920,
        "height": 1080
      },
      "caption": "Consumer Culture, Production and Complicity",
      "title": "Insert Catchy Title Here",
      "href": "/insert-catchy-title-here/",
      "summary": "An eight-part documentary filmed during Jared Goldberg's time at a Chinese toy factory. What begins as an investigation into industrial production becomes a personal examination of consumer culture, advertising and the contradictions of participating in the systems one seeks to understand.",
      "action": "Explore the project"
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
