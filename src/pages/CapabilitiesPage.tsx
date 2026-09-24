import React, { useState } from 'react';
import { 
  Globe, 
  Smartphone, 
  Database, 
  ShoppingCart, 
  Palette, 
  Search, 
  ShieldCheck, 
  FileText, 
  ArrowRight, 
  Check, 
  Zap, 
  Lock,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface CapabilitiesPageProps {
  onNavigate: (page: string) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'surface' | 'operations' | 'compliance'>('all');

  const capabilities = [
    {
      id: 'web-dev',
      category: 'surface',
      title: 'High-Performance Web Platforms',
      badge: 'Surface Engine',
      description: 'Production-grade web applications engineered with Next.js, React, and TypeScript. Sub-second initial load, server-side streaming, and edge caching designed for high-concurrency enterprise traffic.',
      deliverables: [
        'Full-Stack Next.js 15 & React applications',
        'TypeScript end-to-end type safety',
        'Headless API architecture with microservices',
        'Awwwards-level interactive visual engineering',
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind'],
    },
    {
      id: 'mobile-dev',
      category: 'surface',
      title: 'Native & Cross-Platform Mobile Apps',
      badge: 'Surface Engine',
      description: 'iOS and Android applications built via Flutter and React Native. Clean offline-first data caching, biometrics authentication, instantaneous push notifications, and ultra-fluid 120Hz gesture physics.',
      deliverables: [
        'Single-codebase iOS & Android deployment',
        'Native hardware access (Biometrics, Camera, Bluetooth)',
        'Real-time WebSockets & state synchronization',
        'App Store & Google Play compliance & deployment',
      ],
      tech: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'WebSockets'],
    },
    {
      id: 'crm-portals',
      category: 'operations',
      title: 'Bespoke CRMs & Enterprise Portals',
      badge: 'Nervous System',
      description: 'Stop paying $2,000/month for bloated SaaS tools that don’t match your workflows. We engineer tailor-made client extranets, internal operational consoles, and custom CRMs that own your proprietary logic.',
      deliverables: [
        'Custom lead ingestion & deal stage pipelines',
        'Client-facing document vaults & invoice extranets',
        'Granular Role-Based Access Control (RBAC)',
        'Full relational data schemas without arbitrary limits',
      ],
      tech: ['Postgres', 'Prisma', 'Custom REST/GraphQL APIs', 'Redis', 'Docker'],
    },
    {
      id: 'commerce',
      category: 'surface',
      title: 'Scaled E-Commerce & Platform Engineering',
      badge: 'Surface Engine',
      description: 'High-converting digital commerce built on Shopify Plus, headless Shopify Storefront API, and enterprise WordPress/WooCommerce. Zero plugin bloat, custom checkouts, and real-time inventory hooks.',
      deliverables: [
        'Custom Shopify Liquid & Headless Storefronts',
        'Enterprise WordPress/WooCommerce optimization',
        'ERP & multi-warehouse inventory syncing',
        'Localized payment gateways (Credit/Debit, COD, Raast)',
      ],
      tech: ['Shopify Plus', 'Storefront API', 'WooCommerce', 'Stripe', 'PayFast', 'Raast'],
    },
    {
      id: 'geo-seo',
      category: 'surface',
      title: 'Generative Engine Optimization (GEO) & SEO',
      badge: 'Discovery Core',
      description: 'Traditional SEO is obsolete. Modern consumers ask Perplexity, ChatGPT, Claude, and Google AI Overviews. We architect your digital entity graph and JSON-LD schema so LLMs cite and recommend your brand directly.',
      deliverables: [
        'Generative Engine Optimization (GEO) schema engineering',
        'Semantic entity graph establishment across AI models',
        'Core Web Vitals & programmatic technical SEO',
        'High-authority knowledge base structuring',
      ],
      tech: ['Schema.org', 'JSON-LD', 'Perplexity Engine Citation', 'OpenGraph', 'Entity Graph'],
    },
    {
      id: 'ui-ux',
      category: 'surface',
      title: 'Cognitive UI/UX & Design Systems',
      badge: 'Surface Engine',
      description: 'Awwwards-level visual standards meets cognitive ergonomics. We build cohesive Figma design token libraries, conversion wireframes, and interactive prototypes that transition seamlessly into production code.',
      deliverables: [
        'Component token design systems (Figma to Code)',
        'Conversion-first user flows & usability audits',
        'Tactile micro-interactions & motion design',
        'WCAG AA accessibility compliance',
      ],
      tech: ['Figma Tokens', 'Micro-interactions', 'Design Systems', 'Prototyping'],
    },
    {
      id: 'secp-filing',
      category: 'compliance',
      title: 'SECP Corporate Governance & Statutory E-Filing',
      badge: 'Regulatory Shield',
      description: 'Complete corporate compliance for Pakistani enterprises. We handle annual statutory filings (Form A, Form 29), corporate restructuring, share transfers, and board resolutions with SECP eServices.',
      deliverables: [
        'Annual SECP statutory return filings (Form A & 29)',
        'Company incorporation (Pvt. Ltd, Single Member, LLP)',
        'Director appointment, resignations, and share allotments',
        'Statutory register maintenance & legal record keeping',
      ],
      tech: ['SECP eServices Gateway', 'Statutory Registers', 'Form 29 / Form A', 'Corporate Law'],
    },
    {
      id: 'fbr-filing',
      category: 'compliance',
      title: 'FBR Iris Tax & Corporate E-Filing Automation',
      badge: 'Regulatory Shield',
      description: 'Continuous tax defense for modern businesses. We manage corporate annual income tax returns, monthly sales tax declarations (Annexure-C), withholding tax certificates, and digital FBR POS integration.',
      deliverables: [
        'Corporate & Individual Iris income tax e-filing',
        'Monthly Sales Tax Returns (STRN & Annexure-C)',
        'Withholding tax monitoring (Section 153/236)',
        'FBR Digital Invoicing & POS fiscal integration',
      ],
      tech: ['FBR Iris Portal', 'Sales Tax Automation', 'NTN / STRN Verification', 'POS Invoicing'],
    },
  ];

  const filteredCapabilities = selectedCategory === 'all'
    ? capabilities
    : capabilities.filter((c) => c.category === selectedCategory);

  return (
    <div className="relative min-h-screen pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
          <Layers className="w-3.5 h-3.5" />
          <span>FULL ARCHITECTURAL SPECIFICATION</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Capabilities Engineered As An Ecosystem
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Why we don't present services as isolated "cards to add to a cart." In high-value business, your front-end web app, your internal CRM, your AI discovery, and your corporate tax filings are all parts of one machine.
        </p>

        {/* Category Filter Pills */}
        <div className="pt-6 flex flex-wrap justify-center gap-2 font-mono text-xs">
          {[
            { id: 'all', label: 'All Capabilities' },
            { id: 'surface', label: '01. Surface & Platforms' },
            { id: 'operations', label: '02. Portals & CRM Machinery' },
            { id: 'compliance', label: '03. SECP & FBR Compliance' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sounds.playClick();
                setSelectedCategory(cat.id as 'all' | 'surface' | 'operations' | 'compliance');
              }}
              className={`px-4 py-2 rounded-xl transition-all duration-200 border ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-[0_0_15px_rgba(0,210,255,0.3)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCapabilities.map((cap) => (
          <div
            key={cap.id}
            className="rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl p-8 flex flex-col justify-between hover:border-cyan-400/50 hover:shadow-[0_15px_40px_-10px_rgba(0,210,255,0.15)] transition-all duration-300 group"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 font-mono text-xs">
                <span className="text-cyan-400">{cap.badge}</span>
                <span className="text-slate-500 uppercase">{cap.id}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white mt-4 group-hover:text-cyan-300 transition-colors">
                {cap.title}
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                {cap.description}
              </p>

              <div className="mt-6 space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Engineered Deliverables:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {cap.deliverables.map((deliv, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {cap.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/diagnostic');
                }}
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                <span>Include in blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Callout Banner */}
      <div className="mt-16 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            Unsure how your technical stack and corporate filing connect?
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
            Run your infrastructure through our interactive Scope Architect. Get an instantaneous assessment of technical latency, CRM bottlenecks, and SECP/FBR filing status.
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            onNavigate('/diagnostic');
          }}
          className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shrink-0 transition-colors shadow-[0_0_20px_rgba(0,210,255,0.3)]"
        >
          Open Scope Diagnostic →
        </button>
      </div>
    </div>
  );
};
