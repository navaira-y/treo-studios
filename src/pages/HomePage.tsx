import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Globe, 
  Smartphone, 
  Database, 
  FileCheck, 
  Search,
  MessageCircle,
  Clock,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { CuteRobotInteractive } from '../components/CuteRobotInteractive';
import { sounds } from '../utils/sound';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'code' | 'compliance'>('all');

  const problems = [
    {
      title: "Your Website Doesn't Bring in Sales",
      desc: "You paid for a website or Shopify store, but it takes 4 seconds to load, drops checkouts, and is completely invisible on Google and new AI search engines (ChatGPT, Perplexity).",
      icon: XCircle,
    },
    {
      title: "Running Operations on Spreadsheets",
      desc: "Orders live in Excel, leads get lost in WhatsApp chats, and you are paying for 5 different software tools that don't talk to each other.",
      icon: XCircle,
    },
    {
      title: "SECP & FBR Compliance Anxiety",
      desc: "Late annual returns (Form 29), unreconciled sales tax, or sudden audit notices because legal filing was treated as an afterthought.",
      icon: XCircle,
    },
    {
      title: "Managing 4 Different Freelancers",
      desc: "You are wasting hours coordinating between a web developer, a designer, an SEO guy, and an accountant—who all blame each other when something breaks.",
      icon: XCircle,
    },
  ];

  const benefits = [
    {
      num: "01",
      title: "One Partner Under One Roof",
      desc: "No finger-pointing. We design the interface, write the code, set up the CRM, and handle your SECP and FBR tax e-filing.",
    },
    {
      num: "02",
      title: "Optimized for AI Search (GEO + SEO)",
      desc: "People now search on Perplexity and ChatGPT as much as Google. We engineer your site so search engines and AI models cite and recommend your business.",
    },
    {
      num: "03",
      title: "Custom Systems You Actually Own",
      desc: "Stop paying $1,500/month for rigid SaaS tools. We build custom CRMs and client portals tailored precisely to how your business operates.",
    },
    {
      num: "04",
      title: "Zero Compliance Penalties",
      desc: "We file your SECP statutory returns and FBR Iris declarations accurately and on time, keeping your business audit-clean and bank accounts safe.",
    },
  ];

  const services = [
    {
      title: "Web & Mobile Applications",
      badge: "ENGINEERING",
      points: [
        "Fast, custom web applications built with Next.js and React",
        "Cross-platform iOS and Android mobile apps using Flutter",
        "Clean UI/UX design with high-converting user flows",
        "Generative Engine Optimization (GEO) & Technical SEO",
      ],
      tag: "Next.js • Flutter • React",
    },
    {
      title: "E-Commerce Platforms",
      badge: "COMMERCE",
      points: [
        "Custom Shopify and Shopify Plus store builds",
        "High-performance WordPress & WooCommerce stores",
        "Custom checkout flows with local and global payment gateways",
        "Inventory syncing and automated order alerts",
      ],
      tag: "Shopify • WooCommerce • Stripe",
    },
    {
      title: "Custom CRMs & Internal Portals",
      badge: "SYSTEMS",
      points: [
        "Tailor-made CRMs that replace messy spreadsheets",
        "Client extranets for documents, order tracking, and billing",
        "Automated WhatsApp, SMS, and email notification pipelines",
        "Role-based access so your team sees only what they need",
      ],
      tag: "PostgreSQL • APIs • Webhooks",
    },
    {
      title: "Corporate E-Filing (Pakistan)",
      badge: "COMPLIANCE",
      points: [
        "SECP statutory annual return e-filing (Form A & Form 29)",
        "FBR Iris corporate income tax return filing",
        "Monthly Sales Tax (STRN & Annexure-C) reconciliation",
        "Company incorporation and NTN/STRN registration",
      ],
      tag: "SECP eServices • FBR Iris",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-petrol text-peach font-mono text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-peach" />
              <span>DIGITAL SYSTEMS + CORPORATE E-FILING</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight">
              Your digital front converts.<br />
              <span className="text-peach">Your backend actually works.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              We build custom web & mobile apps, bespoke CRMs, e-commerce stores, and handle your Pakistan SECP & FBR corporate e-filings—all under one roof.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/contact');
                }}
                className="px-6 py-3.5 rounded-lg btn-peach text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Let's Discuss Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  const el = document.getElementById('problems');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-lg btn-petrol text-sm font-semibold flex items-center justify-center gap-2"
              >
                <span>See How We Help</span>
                <ArrowUpRight className="w-4 h-4 text-peach" />
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-5 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-white">
                <CheckCircle2 className="w-4 h-4 text-peach" />
                Zero Freelancer Chaos
              </span>
              <span className="flex items-center gap-1.5 text-white">
                <CheckCircle2 className="w-4 h-4 text-peach" />
                100% SECP/FBR Clean
              </span>
              <span className="flex items-center gap-1.5 text-white">
                <CheckCircle2 className="w-4 h-4 text-peach" />
                GEO & AI Search Ready
              </span>
            </div>
          </div>

          {/* Right Mascot Hero Card: Eilik Style Cute Blue Robot */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm rounded-2xl bg-dark-card border border-white/10 p-6 shadow-xl flex flex-col items-center text-center">
              
              {/* Eilik Style Desktop Robot Mascot */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#0A1015] border border-petrol/40 flex items-center justify-center mb-4">
                <img
                  src="/assets/robot/eilik-cute-blue-bot.png"
                  alt="Treo Bot Desktop Mascot"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 rounded-lg bg-[#060A0D]/90 border border-petrol/60 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-white font-semibold">Treo-Bot</span>
                  <span className="text-peach font-bold">Studio Companion</span>
                </div>
              </div>

              <div className="w-full text-left space-y-1 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>SPECIALTY:</span>
                  <span className="text-peach font-bold">Code + Compliance</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>JURISDICTION:</span>
                  <span className="text-white">Pakistan & Global</span>
                </div>
              </div>

              {/* Direct message prompt */}
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/contact');
                }}
                className="mt-4 w-full py-2.5 rounded-lg bg-petrol hover:bg-petrol-light text-white text-xs font-mono font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Book an introductory call</span>
                <ArrowRight className="w-3.5 h-3.5 text-peach" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. THE REAL PROBLEMS YOU'RE FACING RIGHT NOW */}
      <section id="problems" className="py-20 border-t border-white/10 bg-[#080D11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-mono font-bold text-peach uppercase tracking-wider">
              The Reality
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              The problems scaling businesses face every day
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Most businesses don't fail from lack of hustle—they get bogged down by messy tools, broken websites, and unexpected tax penalties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((prob, idx) => (
              <div
                key={idx}
                className="editorial-card p-6 sm:p-7 rounded-xl space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#140D0E] border border-rose-500/30 text-rose-400 flex items-center justify-center font-mono text-xs font-bold">
                    ✕
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">
                    {prob.title}
                  </h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pl-11">
                  {prob.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. HOW WE BENEFIT YOU (THE VALUE OUTCOME) */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-mono font-bold text-peach uppercase tracking-wider">
              Your Concrete Benefit
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              How Treo Studios fixes this for you
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              We replace fragmented agencies and freelance headaches with a single, reliable team that handles both your engineering and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, idx) => (
              <div
                key={idx}
                className="editorial-card p-6 rounded-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-peach">
                    {item.num}
                  </div>
                  <h3 className="font-display font-bold text-base text-white">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHAT WE DO (CONCISE & FACTUAL SERVICES) */}
      <section id="services" className="py-20 border-t border-white/10 bg-[#080D11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono font-bold text-peach uppercase tracking-wider">
                Our Services
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                What We Build & Deliver
              </h2>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md font-mono">
              Clear deliverables. No hourly fluff. Built to run your business smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, idx) => (
              <div
                key={idx}
                className="editorial-card p-7 rounded-xl flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
                    <span className="text-peach font-bold">{svc.badge}</span>
                    <span className="text-slate-400 text-[11px]">{svc.tag}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mt-3">
                    {svc.title}
                  </h3>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                    {svc.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-peach shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onNavigate('/contact');
                    }}
                    className="text-xs font-mono text-peach hover:text-white flex items-center gap-1 font-bold"
                  >
                    <span>Discuss this for your business</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. INTERACTIVE EILIK BOT SCROLL SPOTLIGHT */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="petrol-card p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-center gap-8">
            
            {/* Interactive SVG Eilik Robot */}
            <div className="shrink-0 flex justify-center">
              <CuteRobotInteractive size="md" />
            </div>

            {/* Content */}
            <div className="space-y-3 text-left">
              <span className="text-xs font-mono font-bold text-peach uppercase tracking-wider">
                Meet Treo-Bot
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Technology should be smart, clean, and friendly.
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                We don't overwhelm you with jargon or 50-page proposals. We look at your business, pinpoint what's broken in your website or backend, and get it built.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/about');
                  }}
                  className="text-xs font-mono text-peach hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Read more about our team and philosophy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-20 border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Ready to fix your systems?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Tell us what you are building. We'll tell you honestly what tech stack you need and whether your corporate filings are compliant.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-sm font-bold flex items-center gap-2 shadow-sm"
            >
              <span>Talk Directly With Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/projects');
              }}
              className="px-6 py-3.5 rounded-lg btn-petrol text-sm font-semibold text-white"
            >
              View Our Work →
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
