/**
 * Tulasi Foundation - Landowner Partnership Data
 * Sourced from pages 11–15 of the Tulasi Foundation presentation.
 * All legal and financial terms remain subject to a written agreement.
 */

export const partnershipModels = [
  {
    id: 'joint-venture',
    badge: 'Partner Option 1',
    title: 'Joint Venture (JV)',
    summary: 'You keep ownership of your land and we develop it together.',
    stages: [
      {
        label: 'You Bring',
        title: 'Your Land',
        detail: 'Land ownership arrangements are defined in the Joint Venture agreement.',
      },
      {
        label: 'We Bring',
        title: 'Full Development',
        detail: 'Tulasi manages approvals, planning, construction, marketing and sales.',
      },
      {
        label: 'You Receive',
        title: 'Your Agreed Share',
        detail: 'A share of developed area or sale proceeds, as agreed in writing.',
      },
    ],
    bestFor: 'Landowners who want higher total value without managing development.',
    benefit: 'We manage the approval and construction process while you share the upside, subject to the written agreement.',
  },
  {
    id: 'outright-purchase',
    badge: 'Partner Option 2',
    title: 'Outright Purchase',
    summary: 'We buy your land directly for an agreed price.',
    stages: [
      {
        label: 'You Sell',
        title: 'Your Land',
        detail: 'Sell your land directly to Tulasi Foundation at an agreed price.',
      },
      {
        label: 'We Take On',
        title: 'Development Responsibilities',
        detail: 'Tulasi manages approvals, construction, development and sales.',
      },
      {
        label: 'You Receive',
        title: 'A Fixed Price',
        detail: 'Receive the agreed sale consideration according to the transaction terms.',
      },
    ],
    bestFor: 'Owners who want immediate, agreed consideration and a straightforward exit.',
    benefit: 'Simplicity and clarity, without waiting for project completion.',
  },
];

export const partnershipComparisonRows = [
  {
    criterion: 'Land ownership arrangements',
    jv: 'Defined in the Joint Venture agreement; ownership stays with you during development.',
    outright: 'Transfers to Tulasi Foundation upon sale.',
  },
  {
    criterion: 'Type of return',
    jv: 'Agreed share of developed area or sale proceeds.',
    outright: 'Fixed agreed sale consideration.',
  },
  {
    criterion: 'Timeline to returns',
    jv: 'Linked to the project schedule and sales.',
    outright: 'According to the upfront sale transaction terms.',
  },
  {
    criterion: 'Development responsibilities',
    jv: 'Handled by Tulasi Foundation (approvals, planning, construction, sales).',
    outright: 'Handled entirely by Tulasi Foundation.',
  },
  {
    criterion: 'Risk allocation',
    jv: 'Development and market risks are shared as set out in the written agreement.',
    outright: 'Development, approval and sales responsibilities rest with Tulasi Foundation.',
  },
  {
    criterion: 'Potential upside',
    jv: 'Higher potential participation in the developed project value.',
    outright: 'Fixed upfront agreed price.',
  },
  {
    criterion: 'Suitable landowner objectives',
    jv: 'Landowners seeking higher long-term value without managing development.',
    outright: 'Landowners seeking a direct sale and fixed consideration.',
  },
];

export const whyPartnerReasons = [
  {
    title: '31 Years',
    subtitle: 'In Real Estate',
    detail: '31 years of real estate experience, backed by 5 completed AJRA Garden projects.',
  },
  {
    title: 'DTCP',
    subtitle: 'Approval Expertise',
    detail: 'DTCP approval expertise is our core strength, ensuring clear planning from the start.',
  },
  {
    title: '10L+ sq. ft.',
    subtitle: 'Sold Across Projects',
    detail: 'More than 10 lakh square feet sold (10,23,600 sq. ft.) — proof we can sell what we build.',
  },
  {
    title: 'Flexible',
    subtitle: 'Partnership Models',
    detail: 'Joint Venture or Outright Purchase models tailored to your land and objectives.',
  },
];

export const partnershipJourneySteps = [
  {
    step: '01',
    title: 'Share Your Land Details',
    detail: 'Share your land location, extent, and title document availability.',
  },
  {
    step: '02',
    title: 'Site Assessment',
    detail: 'Our team evaluates the site, access, and DTCP approval potential.',
  },
  {
    step: '03',
    title: 'Choose Your Partnership Model',
    detail: 'Select Joint Venture or Outright Purchase based on your goals.',
  },
  {
    step: '04',
    title: 'Agree Terms and Begin',
    detail: 'All terms are finalised clearly in writing before work begins.',
  },
];

