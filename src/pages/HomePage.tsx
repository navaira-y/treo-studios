import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ShieldCheck, 
  Layers, 
  Terminal, 
  Cpu, 
  Search, 
  Database, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  Shield, 
  Lock,
  Zap,
  Globe2,
  FileCheck
} from 'lucide-react';
import { CuteRobotInteractive } from '../components/CuteRobotInteractive';
import { DualEngineVisualizer } from '../components/DualEngineVisualizer';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { sounds } from '../utils/sound';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeHeroMode, setActiveHeroMode] = useState<'architect' | 'dev' | 'compliance'>('architect');
  const [robotView, setRobotView] = useState<'3d' | 'interactive'>('3d');

  const heroModeDetails = {
    architect: {
      headline: "Where Digital Product Meets Corporate Shield",
      subhead: "Most agencies build slick websites that collapse behind the scenes. Treo Studios engineers the unified corporate continuum: high-velocity web & mobile applications, bespoke internal CRMs, and continuous Pakistan SECP & FBR e-filing infrastructure.",
      metric: "Unified Stack Efficiency: +380%",
      badge: "SOVEREIGN SYSTEM ARCHITECTURE",
    },
    dev: {
      headline: "Custom Web, Mobile, CRM & Generative AI Search (GEO)",
      subhead: "From headless Shopify Plus and high-concurrency Next.js apps to Flutter cross-platform products and custom internal portals. Every line of code is structured with Generative Engine Optimization (GEO) so AI engines cite your brand.",
      metric: "Sub-Second Latency & AI Vector Readiness",
      badge: "ADVANCED SOFTWARE ENGINEERING",
    },
    compliance: {
      headline: "Pakistan Corporate E-Filing & SECP Governance",
      subhead: "Stop treating tax and corporate filings like a dusty paperwork afterthought. We turn statutory SECP compliance, FBR Iris e-filing, and digital sales tax invoicing into automated, audit-proof infrastructure.",
      metric: "0 Statutory Fines • 100% SECP Audit Cleanliness",
      badge: "LEGAL-TECH & REGULATORY DEFENSE",
    },
  };

  const currentMode = heroModeDetails[activeHeroMode];

  return (
    <div className="relative min-h-screen pt-24 pb-20 overflow-hidden">
      {/* Background Gradients & Noise */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-blue-700/15 via-cyan-500/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-20">
        
        {/* Top Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-800/80 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              TREO CORE: ACTIVE
            </span>
            <span className="text-slate-700">|</span>
            <span>JURISDICTION: PAKISTAN (SECP & FBR) & GLOBAL</span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-slate-400">GEO: LLM KNOWLEDGE READY</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              AUDIT SLA: 100%
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              AWWWARDS CANDIDATE
            </span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Strategic Manifesto & Headlines */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Mode Switcher Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {(['architect', 'dev', 'compliance'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    sounds.playClick();
                    setActiveHeroMode(m);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 flex items-center gap-1.5 border ${
                    activeHeroMode === m
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_15px_rgba(0,210,255,0.25)]'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {m === 'architect' && <Cpu className="w-3.5 h-3.5 text-cyan-400" />}
                  {m === 'dev' && <Terminal className="w-3.5 h-3.5 text-blue-400" />}
                  {m === 'compliance' && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                  <span className="capitalize">{m} Mode</span>
                </button>
              ))}
            </div>

            {/* Giant Display Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              {activeHeroMode === 'architect' && (
                <>
                  Systems that <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">scale.</span><br />
                  Compliance that <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">holds.</span>
                </>
              )}
              {activeHeroMode === 'dev' && (
                <>
                  Code that <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">converts.</span><br />
                  Portals that <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-400">automate.</span>
                </>
              )}
              {activeHeroMode === 'compliance' && (
                <>
                  SECP returns <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">filed.</span><br />
                  FBR audits <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">shielded.</span>
                </>
              )}
            </h1>

            {/* Strategic Subhead */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              {currentMode.subhead}
            </p>

            {/* Action Bar (No cheesy "buy service" cards! Instead, strategic intake and diagnostic) */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/diagnostic');
                }}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_0_35px_rgba(0,210,255,0.35)] hover:shadow-[0_0_50px_rgba(0,210,255,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Launch Scope Architect</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/philosophy');
                }}
                className="px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-white font-mono text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>The Clause & Code Thesis</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </button>
            </div>

            {/* Micro proof bar */}
            <div className="pt-4 flex items-center gap-6 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Zero SaaS Sprawl</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>SECP/FBR Audit Protection</span>
              </div>
              <div className="flex items-center gap-2 hidden sm:flex">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Generative Search (GEO)</span>
              </div>
            </div>
          </div>

          {/* Right Column: The Iconic Cute Blue Robot Identity */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Ambient Backlight */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-blue-600/10 to-transparent blur-3xl -z-10 rounded-full scale-90 animate-pulse-glow" />

            {/* High-Fidelity 3D Robot Card */}
            <div className="relative w-full max-w-md rounded-3xl border border-cyan-500/30 bg-slate-950/70 backdrop-blur-2xl p-6 shadow-[0_25px_60px_-15px_rgba(0,180,255,0.25)] overflow-hidden group">
              
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-20 w-full animate-scan pointer-events-none" />

              {/* Card Header with View Toggle */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                  <span className="font-mono text-xs text-white font-semibold tracking-wider">
                    TREO-BOT // STUDIO MASCOT
                  </span>
                </div>
                
                {/* 3D vs Live Interactive Toggle */}
                <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 font-mono text-[10px]">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setRobotView('3d');
                    }}
                    className={`px-2 py-0.5 rounded transition-all ${
                      robotView === '3d'
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    3D Render
                  </button>
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setRobotView('interactive');
                    }}
                    className={`px-2 py-0.5 rounded transition-all ${
                      robotView === 'interactive'
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Live Tracker
                  </button>
                </div>
              </div>

              {/* Robot Visual Area */}
              {robotView === '3d' ? (
                <div className="relative my-4 aspect-[4/3] rounded-2xl overflow-hidden border border-cyan-500/20 bg-slate-900 group-hover:border-cyan-400/50 transition-all duration-500">
                  <img
                    src="/assets/robot/cute-blue-robot.png"
                    alt="Cute Blue Robot Treo Mascot"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-cyan-500/30 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-300">
                      Studio Identity // Single Robot Mascot
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">
                      ACTIVE
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative my-4 py-6 aspect-[4/3] rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900/90 to-slate-950 flex flex-col items-center justify-center">
                  <CuteRobotInteractive size="lg" mode={activeHeroMode} />
                  <p className="text-[10px] font-mono text-cyan-400 mt-2">
                    Move your mouse — robot eyes follow your cursor
                  </p>
                </div>
              )}

              {/* Interactive Robot Telemetry & Interactive Controller */}
              <div className="mt-4 pt-3 border-t border-slate-800 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-slate-400">
                  <span>ACTIVE COGNITIVE PROTOCOL</span>
                  <span className="text-cyan-300 font-bold">{activeHeroMode.toUpperCase()}_ENGINE</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>VELOCITY GAIN</span>
                  <span className="text-emerald-400">{currentMode.metric}</span>
                </div>
              </div>

              {/* Bottom Interactive Trigger */}
              <div className="mt-4 pt-3 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Need immediate strategic direction?</span>
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Dispatch brief</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC TICKER / KINETIC STRIP */}
      <section className="border-y border-cyan-500/20 bg-slate-950/60 backdrop-blur-md py-4 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-mono text-xs uppercase tracking-widest text-slate-400">
          <span className="text-cyan-400 font-bold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> BESPOKE REACT & NEXT.JS PLATFORMS
          </span>
          <span className="text-slate-600">•</span>
          <span>HIGH-CONCURRENCY FLUTTER & REACT NATIVE</span>
          <span className="text-slate-600">•</span>
          <span className="text-white font-bold flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-cyan-400" /> CUSTOM CRM & INTERNAL PORTAL ENGINES
          </span>
          <span className="text-slate-600">•</span>
          <span>ENTERPRISE SHOPIFY PLUS & WORDPRESS VIP</span>
          <span className="text-slate-600">•</span>
          <span className="text-cyan-400 font-bold flex items-center gap-2">
            <Search className="w-3.5 h-3.5" /> GENERATIVE ENGINE OPTIMIZATION (GEO)
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-emerald-400 font-bold flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5" /> PAKISTAN SECP STATUTORY E-FILING
          </span>
          <span className="text-slate-600">•</span>
          <span>FBR IRIS TAX & SALES TAX AUTOMATION</span>
          <span className="text-slate-600">•</span>
          <span>ZERO COMMODITY CARDS — PURE SOVEREIGN ARCHITECTURE</span>
          <span className="text-slate-600">•</span>
        </div>
      </section>

      {/* THE BRAND STRATEGIST THESIS (Modeled after Clause & Code) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
              <Shield className="w-3.5 h-3.5" />
              <span>THE OPERATOR'S RECKONING</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              We clean up the chaos behind the brand.
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We know what it’s like. On the outside, everything looks fine: a polished Instagram, decent sales, maybe a Shopify store or a new app.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              But behind the scenes? Leads slip through WhatsApp chats. Customer data is duct-taped across five SaaS tools. Operations depend on manual spreadsheets. And statutory corporate compliance—SECP annual filings, FBR tax returns, withholding reconciliation—is ignored until a legal notice arrives.
            </p>

            <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 text-slate-200 text-xs sm:text-sm font-mono">
              <p className="text-cyan-300 font-bold mb-1">THE CLAUSE & CODE PRINCIPLE:</p>
              "You cannot scale code without legal compliance, and you cannot run modern compliance without software systems."
            </div>

            <div>
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/philosophy');
                }}
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-mono text-xs sm:text-sm font-bold group"
              >
                <span>Read our full strategic manifesto</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* The Dual Engine Visualizer */}
            <DualEngineVisualizer />
          </div>
        </div>
      </section>

      {/* THE 3 ARCHITECTURAL PILLARS (Positioned, Not Sold as Cheap Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
            <span>FOUNDATIONAL ARCHITECTURE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            The Three Sovereign Vectors
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            We don't offer generic freelance services. We construct the three interconnected layers of modern commercial sovereignty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Vector 1: Surface */}
          <div className="relative rounded-3xl bg-slate-950/80 border border-cyan-500/20 p-8 flex flex-col justify-between hover:border-cyan-400/50 hover:shadow-[0_15px_40px_-10px_rgba(0,210,255,0.2)] transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-cyan-400 text-xs tracking-widest">VECTOR 01</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  CONVERSION
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                Surface Engineering & Platforms
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                The revenue front that customers see, interact with, and pay through. Built for raw velocity and zero friction.
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Custom Web & Mobile Apps (Next.js / Flutter)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Enterprise Shopify Plus & Headless Commerce</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>WordPress VIP & Bespoke CMS Stacks</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Cognitive UI/UX Systems & Conversion Prototyping</span>
                </li>
                <li className="flex items-center gap-2 text-cyan-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>GEO (Generative Engine Optimization) for AI search</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/capabilities');
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 font-mono text-xs transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <span>Inspect Surface Architecture</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Vector 2: Machinery */}
          <div className="relative rounded-3xl bg-slate-950/80 border border-blue-500/20 p-8 flex flex-col justify-between hover:border-blue-400/50 hover:shadow-[0_15px_40px_-10px_rgba(37,99,235,0.25)] transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-blue-400 text-xs tracking-widest">VECTOR 02</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  OPERATIONS
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                Operational Machinery & CRMs
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                The back-office brain. We replace fragile spreadsheets and expensive disjointed SaaS with custom internal systems.
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Bespoke CRM & Enterprise Sales Pipelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Custom Client Portals & Secure Extranets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>ERP Microservices & Warehouse Integrations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Automated Event Webhooks & Notification Bots</span>
                </li>
                <li className="flex items-center gap-2 text-blue-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Role-Based Access Control (RBAC) & Audit Trails</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/capabilities');
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-300 font-mono text-xs transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <span>Inspect Operational Machinery</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Vector 3: Regulatory Shield */}
          <div className="relative rounded-3xl bg-slate-950/80 border border-emerald-500/20 p-8 flex flex-col justify-between hover:border-emerald-400/50 hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-emerald-400 text-xs tracking-widest">VECTOR 03</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  SOVEREIGNTY
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                Corporate E-Filing & Compliance
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                The legal armor. Pakistan SECP and FBR tax governance integrated directly into your digital architecture.
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>SECP Statutory E-Filing (Form A & Form 29)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>FBR Iris Income Tax E-Filing & NTN Structuring</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Monthly Sales Tax (Annexure-C) & STRN Filings</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Withholding Tax Management & Tax Exemption Slips</span>
                </li>
                <li className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Digital POS & FBR Invoicing Integration</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/capabilities');
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 hover:text-white text-slate-300 font-mono text-xs transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <span>Inspect Regulatory Defense</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TERMINAL & STACK SIMULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              <span>LIVE INFRASTRUCTURE KERNEL</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Test The Pipeline Architecture
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Inspect how Treo links Generative Engine Optimization (GEO), bespoke CRM pipelines, and automated SECP/FBR tax filing into a single executable codebase.
            </p>
          </div>

          <div className="font-mono text-xs text-cyan-400">
            Click 'Execute Test' to simulate payload flow →
          </div>
        </div>

        <InteractiveTerminal />
      </section>

      {/* FEATURED BLUEPRINTS (Deep Architectural Case Studies) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>PROVEN OPERATIONAL BLUEPRINTS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Systems We Have Engineered
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Real architectural case studies showing the compounding synergy between digital front, operational portal, and sovereign filing.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/blueprints');
            }}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5"
          >
            <span>View all production blueprints</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Blueprint 1 */}
          <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8 hover:border-cyan-500/40 transition-all duration-300 group">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 font-mono text-xs">
              <span className="text-cyan-400">BLUEPRINT_01 // COMMERCE & LOGISTICS</span>
              <span className="text-slate-400">PAKISTAN & GCC</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white mt-4 group-hover:text-cyan-300 transition-colors">
              Aura Logistics: Headless Shopify + Custom Warehouse CRM + Automated FBR Sales Tax
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
              A scaled luxury brand was leaking 28% of operating profit due to manual order packing, WhatsApp stock checks, and delayed FBR sales tax returns.
            </p>

            <div className="grid grid-cols-3 gap-3 my-6 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center font-mono">
              <div>
                <div className="text-cyan-400 font-bold text-lg">0.3s</div>
                <div className="text-[10px] text-slate-400">Checkout Speed</div>
              </div>
              <div>
                <div className="text-emerald-400 font-bold text-lg">-92%</div>
                <div className="text-[10px] text-slate-400">Order Dispatch Lag</div>
              </div>
              <div>
                <div className="text-white font-bold text-lg">100%</div>
                <div className="text-[10px] text-slate-400">FBR Sales Tax Auto-Filed</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Shopify Plus</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Postgres Custom CRM</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-cyan-300">GEO Entity Engine</span>
              <span className="px-2.5 py-1 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">FBR Iris API Gateway</span>
            </div>
          </div>

          {/* Blueprint 2 */}
          <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8 hover:border-cyan-500/40 transition-all duration-300 group">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 font-mono text-xs">
              <span className="text-cyan-400">BLUEPRINT_02 // FINTECH & CORPORATE HOLDINGS</span>
              <span className="text-slate-400">ISLAMABAD & DUBAI</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white mt-4 group-hover:text-cyan-300 transition-colors">
              Apex Global Capital: Next.js Enterprise Portal + SECP Statutory Vault + AI Search Authority
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
              Multi-entity investment firm requiring enterprise client confidentiality, audited statutory governance for foreign LP due diligence, and Generative Engine Optimization.
            </p>

            <div className="grid grid-cols-3 gap-3 my-6 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center font-mono">
              <div>
                <div className="text-cyan-400 font-bold text-lg">#1</div>
                <div className="text-[10px] text-slate-400">Perplexity AI Citation</div>
              </div>
              <div>
                <div className="text-emerald-400 font-bold text-lg">0 Risk</div>
                <div className="text-[10px] text-slate-400">SECP Form 29 & A Vault</div>
              </div>
              <div>
                <div className="text-white font-bold text-lg">3.4x</div>
                <div className="text-[10px] text-slate-400">LP Inflow Rate</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Next.js 15</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Client Vault Extranet</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-cyan-300">GEO Knowledge Graph</span>
              <span className="px-2.5 py-1 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">SECP Statutory Automation</span>
            </div>
          </div>
        </div>
      </section>

      {/* ROBOT INSPECTOR & PHILOSOPHIC ANCHOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-slate-950/90 via-slate-900/90 to-slate-950/90 p-8 sm:p-12 lg:p-16 overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Robot Image Feature */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-cyan-500/30 shadow-[0_15px_40px_rgba(0,210,255,0.25)] group">
                <img
                  src="/assets/robot/cute-blue-robot-inspecting.png"
                  alt="Cute Blue Robot Inspecting Code and Compliance Shields"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="text-[10px] font-mono text-cyan-300 bg-slate-950/80 px-2 py-1 rounded border border-cyan-500/30">
                    Mascot Identity // Guardian of Code & Sovereign Shield
                  </span>
                </div>
              </div>
            </div>

            {/* Content Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>EXECUTIVE DIAGNOSTIC</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Don’t hire another random freelancer. Architect your sovereign stack.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you need a full enterprise web & mobile build, a proprietary internal CRM that frees your team from spreadsheets, or guaranteed SECP corporate returns and Iris FBR tax filings—we scope your infrastructure comprehensively.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/diagnostic');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(0,210,255,0.3)] transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Configure Your System Blueprint</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-mono text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Request Strategic SLA Review</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
