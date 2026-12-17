/**
 * Tulasi Foundation - Central Company Data Configuration
 * Verified against the client corporate & partnership presentation PDF.
 */

export const companyData = {
  name: 'Tulasi Foundation',
  tagline: 'A Landmark of Developments',
  website: 'www.tulasifoundation.com',
  websiteUrl: 'https://www.tulasifoundation.com',

  experienceYears: 31,
  experienceDisplay: '31 yrs',
  experienceLabel: '31 Years',

  villasBuilt: 50,
  villasBuiltDisplay: '50+',

  completedAjraProjects: 5,
  completedAjraDisplay: '5',

  sqFtSold: 1023600,
  sqFtSoldFormatted: '10,23,600',
  sqFtSoldShort: '10L+',

  // Configurable financial metric — keep hidden until approved for public display
  approximateTurnover: '₹350 crore',
  showTurnover: false,

  establishedRegion: 'Kanyakumari',
  expansionRegion: 'Chennai',

  leadership: {
    managingDirector: {
      name: 'R. Subramanian',
      designation: 'Managing Director',
      region: 'Nagercoil',
    },
    projectDirector: {
      name: 'T.T. Arasu',
      designation: 'Project Director',
      region: 'Chennai',
    },
  },

  offerings: ['Plots', 'Villas', 'Apartments'],

  coreStrengths: [
    'DTCP approval expertise',
    'Quality construction',
    'In-house development',
  ],

  values: [
    'Honest dealing',
    'Quality construction',
    'Commitment to delivering promises',
  ],

  hero: {
    eyebrow: 'TULASI FOUNDATION',
    headingPrefix: 'A Landmark of',
    headingHighlight: 'Developments',
    description:
      'DTCP-approved layouts and quality construction, from the team behind five AJRA Garden projects in Kanyakumari.',
    stats: [
      { numeric: 31, suffix: ' yrs', label: 'in real estate' },
      { numeric: 50, suffix: '+', label: 'villas built' },
      { numeric: 10, suffix: 'L+', label: 'sq. ft. sold' },
    ],
  },

  trackRecord: [
    {
      value: '31',
      numeric: 31,
      suffix: ' Years',
      label: 'Real Estate Experience',
      detail: 'Experience across land, DTCP-approved layouts, and finished homes.',
    },
    {
      value: '5',
      numeric: 5,
      suffix: '',
      label: 'Completed AJRA Garden Projects',
      detail: 'Delivered in Kanyakumari district with transparent dealing.',
    },
    {
      value: '50+',
      numeric: 50,
      suffix: '+',
      label: 'Villas Built',
      detail: 'From architectural design to complete handover by our own teams.',
    },
    {
      value: '10,23,600',
      numeric: 1023600,
      suffix: '',
      label: 'Square Feet Sold',
      detail: 'Proven market demand across residential plots and homes.',
    },
  ],

  timelineMilestones: [
    {
      id: '31-years',
      badge: 'Milestone · 01',
      title: '31 Years in Real Estate',
      subtitle: 'Decades of Experience',
      image: '/projects/ajra-garden/asaripallam.jpg',
      description:
        'Decades of experience in land, layouts and homes — built on honest dealing, quality construction, and keeping our word.',
    },
    {
      id: 'kanyakumari',
      badge: 'Milestone · 02',
      title: 'Kanyakumari',
      subtitle: '5 AJRA Garden Projects · 50+ Villas Built',
      image: '/projects/ajra-garden/marthandam.jpg',
      description:
        'AJRA Garden projects and more than 50 villas built in Kanyakumari district, handled by our own teams from design to handover.',
    },
    {
      id: 'chennai',
      badge: 'NOW · Expansion',
      title: 'Chennai',
      subtitle: 'Expanding Our Footprint',
      image: '/projects/ajra-garden/karunkulam.jpg',
      description:
        'Expanding into Chennai with the same commitment to approvals first, quality construction, and transparent dealing.',
    },
  ],

  developmentProcess: [
    {
      step: '01',
      title: 'Land',
      description: 'Careful identification and evaluation of well-located land parcels.',
    },
    {
      step: '02',
      title: 'DTCP Approval',
      description: 'Clear planning and statutory approvals handled before development.',
    },
    {
      step: '03',
      title: 'Construction',
      description: 'Quality building and layout execution by our own experienced teams.',
    },
    {
      step: '04',
      title: 'Plot or Home',
      description: 'A legally sound plot or finished home delivered ready for ownership.',
    },
  ],

  inHouseCapabilities: [
    {
      number: '01',
      title: 'Architecture',
      description: 'Experienced in-house design team.',
    },
    {
      number: '02',
      title: 'Construction',
      description: 'Quality building on approved land.',
    },
    {
      number: '03',
      title: 'Interiors',
      description: 'Finished homes, ready to move in.',
    },
    {
      number: '04',
      title: 'CCTV Security',
      description: 'In-house surveillance solutions.',
    },
    {
      number: '05',
      title: 'Home Theatre',
      description: 'In-house audio-visual solutions.',
    },
    {
      number: '06',
      title: 'Handover',
      description: 'Complete delivery to customers.',
    },
  ],
};

