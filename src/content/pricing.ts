// EDIT THESE NUMBERS — they are shown on the site as "starting from" prices (AUD).
// Keep them honest: only publish what you will actually quote from.
export interface PricingTier {
  name: string;
  from: string;
  timeline: string;
  blurb: string;
  includes: string[];
  featured?: boolean;
}

export const PRICING_NOTE =
  'Every project gets a fixed quote after a free intro call — no hourly billing, no surprise extras. Final price depends on scope, agreed in writing before we start.';

export const PRICING: PricingTier[] = [
  {
    name: 'Business planning',
    from: '$950',
    timeline: '1–2 weeks',
    blurb: 'For founders who know the problem but not the solution yet.',
    includes: ['Discovery call + workflow review', 'Written brief & build plan', 'Fixed quote for the build', 'Clear first version defined'],
  },
  {
    name: 'Website or store',
    from: '$2,900',
    timeline: '3–5 weeks',
    blurb: 'A fast, professional site built around your customers.',
    includes: ['Custom design (no templates)', 'Mobile-first & SEO-ready', 'Contact / enquiry forms', 'Handover + training'],
    featured: true,
  },
  {
    name: 'Custom software / app',
    from: '$6,500',
    timeline: '6–12 weeks',
    blurb: 'Internal systems, portals and apps for daily operations.',
    includes: ['Planning + prototype', 'Working versions to review', 'Testing on real tasks', 'Team handover & support'],
  },
  {
    name: 'AI automation',
    from: '$3,500',
    timeline: '3–6 weeks',
    blurb: 'AI assistants and workflows for enquiries, documents & follow-ups.',
    includes: ['Workflow audit', 'Assistant / document processing', 'Connected to your tools', 'Review & human-in-the-loop'],
  },
];
