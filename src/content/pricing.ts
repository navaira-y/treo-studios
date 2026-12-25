export interface PricingTier {
  id: string;
  problem: string;
  name: string;
  from: string;
  blurb: string;
  scope: string;
  includes: string[];
  excludes: string[];
  featured?: boolean;
}

export const PRICING_NOTE =
  'Starting prices are for a focused first version. Scope and fixed price are agreed in writing before we build. No hourly billing and no surprise extras.';

export const PRICING: PricingTier[] = [
  {
    id: 'planning',
    problem: 'You know something is not working, but not what to build.',
    name: 'Business planning',
    from: '$950',
    blurb: 'A light paid first plan that turns a rough problem into a clear first version.',
    scope: 'One working session and a written plan you keep, whether Treo builds it or not.',
    includes: [
      'One working session on your business, customers and current workflow',
      'Review of your current website, tools, documents and pain points',
      'A simple map of how work happens now and where it gets stuck',
      'First-version scope: what is needed now and what can wait',
      'A simple flow sketch for key screens or automation steps',
      'Honest options: build it, buy a tool, or use a simpler setup',
      'Written plan with scope and fixed quote',
    ],
    excludes: ['Full brand work', 'Full interface design', 'Detailed technical architecture', 'Market research', 'Copywriting'],
  },
  {
    id: 'website',
    problem: 'Your website does not explain the business or bring the right enquiries.',
    name: 'Website or store',
    from: '$2,900',
    blurb: 'A focused first version for a small business that needs to look clear and credible.',
    scope: 'A small-business website first version. A complex store is scoped and quoted after planning.',
    includes: [
      'Custom design around your customers and offer',
      'Mobile-first pages that are easy to skim',
      'Clear service, price and contact paths',
      'Contact and enquiry forms',
      'Basic search and sharing setup',
      'Handover and training',
    ],
    excludes: ['Complex store catalogue or checkout work', 'Large copywriting projects', 'Ongoing marketing campaigns'],
    featured: true,
  },
  {
    id: 'ai-automation',
    problem: 'The same enquiries, documents and follow-ups keep eating the week.',
    name: 'AI automation',
    from: '$3,500',
    blurb: 'One useful workflow, connected carefully and checked by a person where it matters.',
    scope: 'One workflow from start to finish. Multi-system automation is quoted after planning.',
    includes: [
      'Workflow review and a clear first use case',
      'Assistant, document processing or follow-up automation',
      'Connection to the tools in the agreed workflow',
      'Agreement on what data the AI can see before anything is connected',
      'Human review for important outputs',
      'Running costs for tools, usage, hosting or support agreed before launch',
    ],
    excludes: ['Several unrelated workflows in one starting price', 'Unreviewed decisions on sensitive customer matters'],
  },
  {
    id: 'software',
    problem: 'Spreadsheets and disconnected tools are running the operation.',
    name: 'Custom software',
    from: '$6,500',
    blurb: 'A focused tool for one core workflow, built around how your team actually works.',
    scope: 'First version of one focused tool, with limited users and limited integrations.',
    includes: [
      'Planning and a working prototype',
      'One core workflow built end to end',
      'Working versions you can review and try',
      'Testing on real tasks',
      'Team handover and training',
      'Ownership, support and maintenance covered in the written proposal',
    ],
    excludes: ['A large multi-department system in one starting price', 'Unlimited integrations or user groups'],
  },
];
