import React, { useState } from 'react';
import { Layers, ArrowUpRight, CheckCircle2, ShieldCheck, Database, Zap, Cpu, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

interface BlueprintsPageProps {
  onNavigate: (page: string) => void;
}

export const BlueprintsPage: React.FC<BlueprintsPageProps> = ({ onNavigate }) => {
  const [activeBlueprint, setActiveBlueprint] = useState<number>(0);

  const blueprints = [
    {
      id: '01',
      title: 'Aura Logistics & Global Commerce',
      domain: 'Omnichannel Retail & Supply Chain',
      region: 'Lahore, Karachi & Dubai',
      challenge: 'High customer cart abandonments due to slow load times, paired with a chaotic manual Excel dispatch process that resulted in missed shipments and overdue FBR monthly sales tax filings.',
      solution: 'Engineered a headless Shopify Plus storefront with sub-300ms edge rendering, integrated with a bespoke PostgreSQL warehouse dispatch CRM, and automated FBR Iris Annexure-C e-filing directly from orders.',
      architecture: [
        'Surface: Headless Shopify Plus with Next.js 15 App Router on Edge',
        'Nervous System: Custom warehouse CRM with barcode scanning & auto-dispatch',
        'Discovery: Generative Engine Optimization (GEO) structured schema for AI engines',
        'Regulatory: FBR Iris API automated sales tax invoicing with QR validation',
      ],
      metrics: [
        { label: 'Page Load Speed', value: '0.28s', sub: 'Previously 4.2s' },
        { label: 'Dispatch Velocity', value: '+340%', sub: 'Zero manual Excel entries' },
        { label: 'FBR Tax Compliance', value: '100%', sub: 'Auto-reconciled monthly' },
        { label: 'Conversion Lift', value: '+54%', sub: 'Within 90 days of rollout' },
      ],
      tags: ['Shopify Plus', 'Next.js 15', 'Custom CRM', 'GEO', 'FBR Iris Sales Tax'],
    },
    {
      id: '02',
      title: 'Apex Global Capital & Holdings',
      domain: 'Private Equity & Venture Governance',
      region: 'Islamabad & London',
      challenge: 'Multi-entity corporate holding group faced severe regulatory exposure due to mismanaged SECP Form 29 filings, alongside fragmented client reporting scattered across email attachments.',
      solution: 'Developed a high-security encrypted investor extranet portal, complete with automated SECP statutory governance tracking, verified electronic board resolutions, and AI knowledge graph indexing.',
      architecture: [
        'Surface: Custom Next.js 15 Client Portal with biometric authentication',
        'Nervous System: Proprietary deal pipeline and investor capital-call engine',
        'Discovery: Authoritative GEO entity mapping across ChatGPT, Perplexity & Claude',
        'Regulatory: SECP statutory register automation, Form A & 29 compliance vault',
      ],
      metrics: [
        { label: 'SECP Audit Risk', value: 'Zero', sub: 'Audited & certified standing' },
        { label: 'Investor Due Diligence', value: '3x Faster', sub: 'Automated data room' },
        { label: 'Perplexity AI Ranking', value: '#1', sub: 'For regional private equity' },
        { label: 'SaaS Tool Savings', value: '$1,950/mo', sub: 'Replaced 4 external tools' },
      ],
      tags: ['Next.js Enterprise', 'Investor Portal', 'SECP Statutory Vault', 'GEO', 'RBAC'],
    },
    {
      id: '03',
      title: 'Volt Mobility & Fleet Network',
      domain: 'On-Demand Urban Logistics',
      region: 'Karachi & Faisalabad',
      challenge: 'Legacy mobile app suffered frequent crashes and 15-second dispatch latencies. Driver payouts were calculated by hand, leading to withholding tax errors under FBR Section 153.',
      solution: 'Engineered a real-time Flutter mobile app with 60FPS map animations, backed by a microservices dispatch engine and an automated withholding tax deduction ledger.',
      architecture: [
        'Surface: Native Flutter mobile app (iOS & Android) with WebSockets',
        'Nervous System: Custom fleet telematics & dispatch queue (Redis + Go)',
        'Discovery: Local SEO & conversational AI location entities',
        'Regulatory: Automated FBR withholding tax certificates (CPR generation)',
      ],
      metrics: [
        { label: 'App Crash Rate', value: '0.01%', sub: 'Down from 6.8%' },
        { label: 'Dispatch Latency', value: '450ms', sub: 'Down from 15 seconds' },
        { label: 'Tax CPR Generation', value: 'Instant', sub: 'Zero manual calculation' },
        { label: 'Monthly Active Rides', value: '180,000+', sub: 'Scaled seamlessly' },
      ],
      tags: ['Flutter', 'WebSockets', 'Go Microservices', 'FBR Withholding Tax', 'Redis'],
    },
  ];

  const current = blueprints[activeBlueprint];

  return (
    <div className="relative min-h-screen pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-20 right-1/4 w-[600px] h-[300px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="max-w-3xl mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
          <Layers className="w-3.5 h-3.5" />
          <span>PRODUCTION ARCHITECTURES</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Engineered Systems in Production
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Examine the exact technical and regulatory blueprints we deploy. Notice how front-end conversions, bespoke operational machinery, and corporate compliance operate as one unified engine.
        </p>

        {/* Blueprint Selector Tabs */}
        <div className="pt-4 flex flex-wrap gap-2 font-mono text-xs">
          {blueprints.map((bp, index) => (
            <button
              key={bp.id}
              onClick={() => {
                sounds.playClick();
                setActiveBlueprint(index);
              }}
              className={`px-4 py-2.5 rounded-xl border transition-all duration-200 flex items-center gap-2 ${
                activeBlueprint === index
                  ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-[0_0_20px_rgba(0,210,255,0.3)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span className="opacity-70">BP_{bp.id}</span>
              <span>{bp.title.split(':')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Blueprint Detail Card */}
      <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span className="text-cyan-400 font-bold">BLUEPRINT SPEC: {current.id}</span>
            <span>•</span>
            <span className="text-white">{current.domain}</span>
            <span>•</span>
            <span>{current.region}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {current.tags.map((t, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded text-[10px] bg-slate-900 border border-slate-800 text-cyan-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Title */}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-6 tracking-tight">
          {current.title}
        </h2>

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-8">
          {current.metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-400">
                {m.value}
              </div>
              <div className="text-xs font-mono text-white font-semibold mt-1">{m.label}</div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Challenge vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 text-sm">
          <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/20 space-y-2">
            <div className="font-mono text-xs text-rose-400 font-bold">THE INHERITED CHAOS</div>
            <p className="text-slate-300 leading-relaxed">{current.challenge}</p>
          </div>

          <div className="p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
            <div className="font-mono text-xs text-cyan-400 font-bold">THE SOVEREIGN RESOLUTION</div>
            <p className="text-slate-300 leading-relaxed">{current.solution}</p>
          </div>
        </div>

        {/* Architectural Layers */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="font-mono text-xs text-slate-400 uppercase tracking-wider">
            Technical & Regulatory Continuum:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-300">
            {current.architecture.map((layer, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{layer}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400 font-mono">
            Want a tailored architecture diagram for your venture?
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/diagnostic');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-colors shadow-[0_0_15px_rgba(0,210,255,0.25)] flex items-center justify-center gap-2"
          >
            <span>Generate Your System Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
