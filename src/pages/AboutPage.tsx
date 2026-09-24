import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const team = [
    {
      role: "Engineering & Architecture",
      title: "Senior Systems & Full-Stack Lead",
      focus: "Next.js, Flutter, React, PostgreSQL & Custom CRM Pipelines",
      bio: "10+ years engineering high-concurrency web platforms, mobile applications, and custom internal portals. Focuses on sub-second load speeds, clean database schemas, and zero SaaS bloat.",
    },
    {
      role: "Product & UI/UX Design",
      title: "Senior Product Designer",
      focus: "Figma Design Systems, Conversion UX & Mobile Interfaces",
      bio: "Crafts clean, intuitive user interfaces that convert visitors into paying customers. Replaces confusing templates with bespoke design systems built specifically for your brand.",
    },
    {
      role: "Corporate Compliance & E-Filing",
      title: "SECP & FBR Corporate Partner",
      focus: "Statutory Filings (Form A/29), FBR Iris, Sales Tax & Corporate Law",
      bio: "Licensed corporate advisory specialist with extensive experience across Pakistan's regulatory landscape. Ensures your enterprise maintains flawless legal standing and zero tax penalties.",
    },
  ];

  return (
    <div className="w-full bg-white min-h-screen pt-28 pb-24 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            About Us
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-petrol">
            Why We Built Treo Studios
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We saw a huge gap in the market: traditional web agencies don't understand business operations, and traditional corporate consultants don't understand software. We brought them together.
          </p>
        </div>

        {/* The Short Story / Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-8 editorial-card p-8 rounded-2xl space-y-4 bg-white border border-slate-200">
            <h2 className="font-display text-2xl font-bold text-petrol">
              Built by operators who hate friction
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Most businesses we spoke with were tired of the runaround. They paid an agency for a Shopify store or a WordPress site, but their inventory was a mess on Excel. They had leads coming in, but nobody followed up because they didn't have a CRM. And their corporate tax filings were six months late because their accountant had no idea how online revenue worked.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Treo Studios fixes that completely. When you work with us, your customer-facing website, your internal operational systems, and your corporate compliance (SECP and FBR e-filings) talk to each other seamlessly.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-petrol font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> No junior outsourcing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> 100% Code ownership
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> Direct founder communication
              </span>
            </div>
          </div>

          {/* Treo Bot Companion Feature */}
          <div className="lg:col-span-4 petrol-card p-6 rounded-2xl text-center flex flex-col items-center">
            <div className="w-28 h-28 rounded-xl overflow-hidden bg-white/10 border border-peach/40 mb-3 p-1">
              <img
                src="/assets/robot/eilik-cute-blue-bot-avatar.png"
                alt="Treo Bot Mascot"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Treo-Bot</h3>
            <p className="text-slate-200 text-xs mt-1 leading-relaxed">
              Our studio companion mascot. A reminder that serious enterprise software can still be friendly, clean, and enjoyable to use.
            </p>
          </div>
        </div>

        {/* The Core Team Structure */}
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Leadership & Craft
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-petrol mt-1">
              Who Actually Works on Your Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="editorial-card p-6 rounded-xl flex flex-col justify-between space-y-4 bg-white border border-slate-200"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                    {member.role}
                  </span>
                  <h3 className="font-display font-bold text-lg text-petrol">
                    {member.title}
                  </h3>
                  <div className="text-xs font-mono text-slate-500">
                    Focus: {member.focus}
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-petrol">
            Want to see how we can help your business?
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Let’s jump on a quick 15-minute call. No pitch decks, just honest advice.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-6 py-3 rounded-lg btn-peach text-sm font-bold shadow-sm inline-flex items-center gap-2"
            >
              <span>Get in Touch with the Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
