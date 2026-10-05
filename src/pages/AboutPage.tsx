import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Eye, Clock, Users, Code, Lock, HelpCircle } from 'lucide-react';
import { sounds } from '../utils/sound';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const transparencyPrinciples = [
    {
      icon: Eye,
      title: "Fixed Scope & Upfront Pricing",
      desc: "We scope every project down to the feature, database schema, and delivery milestone before work begins. You get a clear, fixed price with defined deadlines. No surprise hourly billing, no scope creep fees, and no hidden maintenance contracts.",
    },
    {
      icon: Users,
      title: "Direct Access to Senior Engineers",
      desc: "You communicate directly with the software engineers and product designers building your application. There are no account managers, sales reps, or junior middlemen relaying messages back and forth.",
    },
    {
      icon: Code,
      title: "100% Client Code & IP Ownership",
      desc: "Every line of code, design asset, database schema, and cloud deployment configuration belongs entirely to your business from day one. Zero proprietary vendor lock-in. You can take your codebase to an internal team whenever you choose.",
    },
    {
      icon: Clock,
      title: "Weekly Working Builds on Staging",
      desc: "We don't disappear for weeks to work in private. Every Friday, you receive an updated working build on a private staging link with a clear walkthrough of what was completed, tested, and shipped.",
    },
    {
      icon: Lock,
      title: "Straightforward Business Language",
      desc: "We explain architecture, database choices, and technical trade-offs in plain, factual language. We help you make informed decisions about your budget, timeline, and infrastructure without technical fog.",
    },
    {
      icon: ShieldCheck,
      title: "Regulatory & Tax Accuracy",
      desc: "When software interfaces with corporate compliance in Pakistan (SECP statutory filings, FBR Iris, Sales Tax e-invoicing), our advisory specialists verify that your systems meet official statutory requirements with zero penalty risk.",
    },
  ];

  const clientTypes = [
    {
      tag: "FOR INDIVIDUAL FOUNDERS",
      title: "Launching New Products & Stores",
      desc: "You have a validated concept or high-growth consumer brand. We design and engineer your custom web app, mobile application, or headless e-commerce storefront so it loads under 800ms, converts visitors, and handles traffic spikes without breaking.",
      points: [
        "Modern tech stacks (Next.js, Flutter, React)",
        "Sub-second load speeds & mobile optimization",
        "Direct founder-to-engineer communication",
      ],
    },
    {
      tag: "FOR GROWING BUSINESSES",
      title: "Modernizing Operational Systems",
      desc: "Your business has outgrown messy spreadsheets, manual WhatsApp order dispatching, and disconnected off-the-shelf software. We engineer custom internal CRMs and inventory management pipelines that save hours of manual busywork every week.",
      points: [
        "Central operational dashboards & dispatch tools",
        "Automated multi-channel inventory sync",
        "Zero per-seat software license fees",
      ],
    },
    {
      tag: "FOR ENTERPRISES & CORPORATES",
      title: "Compliance & Corporate Governance",
      desc: "You need robust software combined with verified corporate legal standing in Pakistan. We build systems that integrate automated FBR sales tax e-invoicing and manage annual SECP statutory return filings (Form A & Form 29) seamlessly.",
      points: [
        "SECP statutory filings & digital board registers",
        "Monthly FBR Iris tax e-filing & reconciliation",
        "Audit-ready documentation and verified records",
      ],
    },
  ];

  return (
    <div className="w-full bg-white min-h-screen pt-28 sm:pt-36 pb-24 text-slate-900 selection:bg-peach selection:text-petrol">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-20">
        
        {/* 1. HERO HEADER */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            About Treo Studios
          </span>
          <h1 className="font-display font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-petrol tracking-tight leading-[1.08]">
            We engineer reliable software & <span className="italic">digital operations</span> for growing businesses.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Treo Studios is an independent software engineering and digital systems studio. We partner with individual founders launching high-growth products and established companies modernizing their operational workflows.
          </p>
        </div>

        {/* 2. WHO WE WORK WITH (FOUNDERS & ENTERPRISES) */}
        <div className="space-y-8">
          <div className="border-b border-slate-200 pb-4 max-w-2xl">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Client Engagements
            </span>
            <h2 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol mt-1">
              Who We Work With
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              We structure our engineering and advisory services around the exact stage of your business:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clientTypes.map((item, idx) => (
              <div
                key={idx}
                className="editorial-card p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2.5 py-0.5 rounded">
                    {item.tag}
                  </span>
                  <h3 className="font-display font-serif font-bold text-xl text-petrol">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100 font-mono text-xs text-slate-700">
                  {item.points.map((p, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-petrol shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. RADICAL TRANSPARENCY: MAKING IT EASY TO DEAL WITH US */}
        <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-3xl p-8 sm:p-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAAA8C]/20 border border-[#FAAA8C]/40 text-[#E28B6D] font-mono text-xs font-bold uppercase tracking-wider">
              <Eye className="w-3.5 h-3.5" />
              <span>THE TRANSPARENCY STANDARD</span>
            </div>
            <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-petrol">
              How We Make It <span className="italic">Easy to Deal</span> With Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We built our studio to eliminate the friction, confusing invoices, and vague promises common in traditional agency relationships. Here is our direct commitment to every client:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transparencyPrinciples.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-petrol/10 flex items-center justify-center text-petrol">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-petrol">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. STUDIO CRAFT & HOW WE BUILD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 editorial-card p-8 rounded-2xl space-y-4 bg-white border border-slate-200">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Engineering Rigor
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-petrol">
              Direct Senior Execution. Zero Outsourcing.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Many agencies sell you with senior founders and then quietly outsource your code to junior contractors. At Treo Studios, the senior engineers and product designers you speak with during scoping are the exact individuals writing your production code and designing your database schemas.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We focus on high-performance frameworks, clean relational architectures, and verified compliance standards. Whether you are scaling an on-demand mobile app or filing annual corporate tax returns, you receive senior-level execution at every stage.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-petrol font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> Sub-800ms performance benchmarks
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> Automated test coverage
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-petrol" /> Direct founder availability
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 petrol-card p-7 rounded-2xl text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/10 border border-peach/40 mb-3 p-1">
              <img
                src="/assets/robot/treo-bot-avatar.png"
                alt="Treo Bot"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Treo-Bot</h3>
            <p className="text-slate-200 text-xs mt-1 leading-relaxed">
              Our studio mascot. A visual symbol of our philosophy: enterprise-grade software should still be approachable, responsive, and a pleasure to use.
            </p>
          </div>
        </div>

        {/* 5. CALL TO ACTION */}
        <div className="petrol-card p-8 sm:p-12 rounded-3xl text-center space-y-6">
          <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-white">
            Ready to discuss your <span className="italic text-peach">project</span>?
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Send us an overview of your requirements. We evaluate your scope, identify technical trade-offs, and provide a clear, transparent quote within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="https://wa.me/?text=Hi%20Treo%20Studios,%20I'd%20like%20to%20discuss%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white tracking-wide flex items-center gap-2 transition-all"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-peach" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
