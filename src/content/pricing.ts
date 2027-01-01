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
  'Fixed price in writing before we build. No hourly meter, no surprise extras.';

export const PRICING: PricingTier[] = [
  {
    id: 'planning',
    problem: 'Something is not working. You are not sure what to build.',
    name: 'Business planning',
    from: '$650',
    blurb: 'A rough problem, turned into a clear first plan.',
    scope: 'One session, one written plan. Yours to keep either way.',
    includes: [
      'One session on your business and workflow',
      'Your current tools and pain points, reviewed',
      'Where the work gets stuck, mapped',
      'What is needed now, what can wait',
      'A simple flow sketch',
      'Honest options: build, buy, or simplify',
      'Written plan with scope and fixed quote',
    ],
    excludes: ['Full brand work', 'Full interface design', 'Detailed technical architecture', 'Market research', 'Copywriting'],
  },
  {
    id: 'website',
    problem: 'Your website does not bring the right enquiries.',
    name: 'Website or store',
    from: '$1,950',
    blurb: 'Clear, credible, built to be skimmed.',
    scope: 'A small-business website. Complex stores are quoted after planning.',
    includes: [
      'Design around your customers and offer',
      'Mobile-first, easy to skim',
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
    problem: 'The same enquiries and follow-ups keep eating the week.',
    name: 'AI automation',
    from: '$2,450',
    blurb: 'One workflow, handled. A person checks what matters.',
    scope: 'One workflow, start to finish.',
    includes: [
      'Workflow review and a clear first use case',
      'Replies, documents or follow-ups, automated',
      'Connection to the tools in the agreed workflow',
      'What data AI can see, agreed first',
      'Human review for important outputs',
      'Running costs agreed before launch',
    ],
    excludes: ['Several unrelated workflows in one starting price', 'Unreviewed decisions on sensitive customer matters'],
  },
  {
    id: 'software',
    problem: 'Spreadsheets and disconnected tools are running the operation.',
    name: 'Custom software',
    from: '$4,500',
    blurb: 'One calm tool for the job spreadsheets keep failing at.',
    scope: 'One focused tool, one core workflow.',
    includes: [
      'Planning and a working prototype',
      'One core workflow built end to end',
      'Working versions you can review and try',
      'Testing on real tasks',
      'Team handover and training',
      'Ownership and support in writing',
    ],
    excludes: ['A large multi-department system in one starting price', 'Unlimited integrations or user groups'],
  },
];
