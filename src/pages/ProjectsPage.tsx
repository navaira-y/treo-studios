import React from 'react';
import { ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const projects = [
    {
      id: '01',
      title: 'Aura Logistics & Retail',
      category: 'Headless E-Commerce + Custom CRM + FBR Invoicing',
      summary: 'Replaced a slow template store with a sub-second headless Shopify store, built a custom warehouse order-dispatch CRM, and integrated automated FBR sales tax e-invoicing.',
      metrics: ['0.3s Page Speed', '+54% Checkout Conversion', '100% FBR Tax Auto-Filed'],
      tags: ['Shopify Plus', 'Next.js', 'PostgreSQL CRM', 'FBR Iris'],
    },
    {
      id: '02',
      title: 'Apex Capital Holdings',
      category: 'Enterprise Client Portal + SECP Governance',
      summary: 'Engineered an encrypted investor extranet portal for an investment holding firm, automated annual SECP Form 29 & Form A statutory returns, and structured their AI search entity schema.',
      metrics: ['#1 AI Search Citation', 'Zero SECP Audit Risk', '3x Faster Investor Signoffs'],
      tags: ['Next.js Enterprise', 'Client Extranet', 'SECP Statutory Vault', 'GEO'],
    },
    {
      id: '03',
      title: 'Volt Mobility App',
      category: 'Flutter Mobile App + Fleet CRM + Withholding Tax',
      summary: 'Built a 60FPS native mobile app on iOS & Android for on-demand fleet booking, backed by an automated driver payout engine with FBR Section 153 withholding tax calculation.',
      metrics: ['180,000+ Active Users', '0.01% Crash Rate', 'Instant Tax Certificate Filing'],
      tags: ['Flutter', 'iOS & Android', 'Redis', 'FBR Withholding Tax'],
    },
  ];

  return (
    <div className="w-full bg-white min-h-screen pt-28 pb-24 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            Selected Work
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-petrol">
            Projects & Systems We've Built
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Real production systems where high-performance software and clean compliance work together.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="editorial-card p-8 rounded-2xl flex flex-col lg:flex-row justify-between gap-8 bg-white border border-slate-200"
            >
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-petrol font-bold">PROJECT {proj.id}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500 font-medium">{proj.category}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-petrol">
                  {proj.title}
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {proj.summary}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {proj.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="px-3 py-1.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-xs font-mono text-petrol font-bold"
                    >
                      {m}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {proj.tags.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="lg:self-center shrink-0">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="px-5 py-3 rounded-lg btn-petrol text-xs font-mono font-bold flex items-center gap-2"
                >
                  <span>Build something like this</span>
                  <ArrowRight className="w-3.5 h-3.5 text-peach" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Callout */}
        <div className="mt-16 petrol-card p-8 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Have a project you want to discuss?
            </h3>
            <p className="text-slate-200 text-xs sm:text-sm mt-1 max-w-lg">
              Send us your requirements. We'll give you an honest technical assessment and a clear quote.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/contact');
            }}
            className="px-6 py-3 rounded-lg btn-peach text-xs font-bold shrink-0 tracking-wide"
          >
            Contact Our Team →
          </button>
        </div>
      </div>
    </div>
  );
};
