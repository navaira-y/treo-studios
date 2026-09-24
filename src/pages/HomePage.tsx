import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  FileCheck2, 
  Code2, 
  Database, 
  Globe2, 
  Search,
  MessageCircle,
  ChevronDown
} from 'lucide-react';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';
import { sounds } from '../utils/sound';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// LineWipe: Reveals text from left to right on scroll
const LineWipe: React.FC<{
  text: string;
  highlightWord?: string;
  progress: number; // 0 to 1
}> = ({ text, highlightWord, progress }) => {
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div className="relative inline-block text-center font-display text-lg sm:text-2xl lg:text-3xl font-extrabold leading-snug">
      {/* Base Muted Layer */}
      <span className="text-slate-300">{text}</span>

      {/* Active Layer: Wiped from left to right */}
      <span
        className="absolute inset-0 text-petrol pointer-events-none"
        style={{
          clipPath: `inset(0 ${(1 - clamped) * 100}% 0 0)`,
          WebkitClipPath: `inset(0 ${(1 - clamped) * 100}% 0 0)`,
        }}
      >
        {highlightWord ? (
          text.split(highlightWord).map((part, i, arr) => (
            <React.Fragment key={i}>
              {part}
              {i < arr.length - 1 && <span className="text-[#E28B6D]">{highlightWord}</span>}
            </React.Fragment>
          ))
        ) : (
          text
        )}
      </span>
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll within the pinned hero container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

      // Distance scrolled through the pinned container
      const scrolled = -rect.top;
      const maxScroll = containerHeight - windowHeight;

      if (maxScroll <= 0) return;
      const progress = Math.min(1, Math.max(0, scrolled / maxScroll));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute sub-progress for the 3 revealing lines
  // Line 1: reveals between progress 0.12 and 0.38
  const line1Progress = Math.min(1, Math.max(0, (scrollProgress - 0.12) / 0.26));
  // Line 2: reveals between progress 0.38 and 0.64
  const line2Progress = Math.min(1, Math.max(0, (scrollProgress - 0.38) / 0.26));
  // Line 3: reveals between progress 0.64 and 0.90
  const line3Progress = Math.min(1, Math.max(0, (scrollProgress - 0.64) / 0.26));

  // CTA button reveal
  const ctaProgress = Math.min(1, Math.max(0, (scrollProgress - 0.88) / 0.12));

  // Heading and Robot smooth scales
  const headlineScale = 1 - scrollProgress * 0.18; // 1.0 down to 0.82
  const robotScale = 1 - scrollProgress * 0.22;   // 1.0 down to 0.78

  return (
    <div className="w-full bg-white text-slate-900">
      
      {/* 1. PINNED SCROLL-REVEAL HERO SECTION (260vh container) */}
      <div ref={containerRef} className="relative w-full h-[270vh] bg-white">
        
        {/* Sticky Viewport (Locks until text reveal completes) */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between items-center py-12 px-4 sm:px-8 overflow-hidden bg-white border-b border-slate-100">
          
          {/* Top: One Clean, Authoritative Tagline */}
          <div
            className="text-center max-w-4xl mx-auto pt-6 transition-transform duration-75 ease-out"
            style={{
              transform: `scale(${headlineScale})`,
              transformOrigin: 'top center',
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#014E62]/10 text-petrol font-mono text-xs font-bold border border-petrol/20 mb-3">
              <span className="w-2 h-2 rounded-full bg-peach" />
              <span>ENTERPRISE SYSTEMS & SOFTWARE</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-petrol tracking-tight leading-[1.12]">
              Treo is your business's digital systems partner.
            </h1>
          </div>

          {/* Middle: Text Reveals Line-by-Line (Left to Right) as you Scroll */}
          <div className="my-auto py-4 flex flex-col items-center justify-center space-y-3.5 max-w-3xl px-4">
            
            {/* Line 1 */}
            <LineWipe
              text="We replace fragmented agencies and brittle tools."
              highlightWord="fragmented agencies"
              progress={line1Progress}
            />

            {/* Line 2 */}
            <LineWipe
              text="Engineering custom web apps, mobile platforms & bespoke CRMs."
              highlightWord="custom web apps"
              progress={line2Progress}
            />

            {/* Line 3 */}
            <LineWipe
              text="Built to give your business speed, clarity, and sovereign scale."
              highlightWord="speed, clarity"
              progress={line3Progress}
            />

            {/* Revealed CTA buttons (Appear after text completes) */}
            <div
              className="pt-4 flex flex-col sm:flex-row items-center gap-3 transition-all duration-200"
              style={{
                opacity: ctaProgress,
                transform: `translateY(${(1 - ctaProgress) * 15}px)`,
                pointerEvents: ctaProgress > 0.5 ? 'auto' : 'none',
              }}
            >
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/contact');
                }}
                className="px-6 py-2.5 rounded-lg btn-peach text-xs font-bold flex items-center gap-2 shadow-sm"
              >
                <span>Initiate Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  const el = document.getElementById('systems');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-lg btn-petrol text-xs font-semibold"
              >
                Explore Capabilities ↓
              </button>
            </div>

          </div>

          {/* Lower Half: Symmetrical Front-Facing Robot Looking Directly at the Camera */}
          <div className="flex flex-col items-center pb-2">
            <StandingRobotWithEyes
              width={260}
              scale={robotScale}
            />
            {scrollProgress < 0.2 && (
              <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[11px] animate-pulse mt-1">
                <span>Scroll down to reveal</span>
                <ChevronDown className="w-3.5 h-3.5 text-petrol" />
              </div>
            )}
          </div>

        </div>
      </div>

      {/* 2. THE THREE CORE BOTTLENECKS MODERN BUSINESSES FACE */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              The Reality
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-petrol">
              Why scaling businesses outgrow standard agencies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              When a company crosses $500k in revenue, template websites and disjointed freelance work become liabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="editorial-card p-8 rounded-2xl space-y-3 bg-white">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-sm">
                01
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                SaaS Sprawl & Data Fragmentation
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Paying for 6 different monthly subscriptions (HubSpot, Typeform, Zapier, Airtable) that don't sync properly, leaving your team drowning in manual data reconciliations.
              </p>
            </div>

            <div className="editorial-card p-8 rounded-2xl space-y-3 bg-white">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-sm">
                02
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                The Template Speed Trap
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Shopify or WordPress templates weighed down by 30 third-party plugins. They crash during ad surges and fail Generative Engine Optimization (GEO) when customers search via AI.
              </p>
            </div>

            <div className="editorial-card p-8 rounded-2xl space-y-3 bg-white">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-sm">
                03
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                The Regulatory Blindspot
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Growing fast while ignoring SECP statutory registers (Form 29) or FBR sales tax rules until bank accounts get blocked or penalties eat into annual profit margins.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. CORE ENGINEERING PRACTICE (WHAT WE DELIVER) */}
      <section id="systems" className="py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
                Engineering Practice
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-petrol mt-1">
                Custom Systems Built for Sovereign Scale
              </h2>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md font-mono">
              We engineer production assets you own 100%. No recurring vendor lock-in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            
            {/* 01 Web & Mobile */}
            <div className="editorial-card p-8 rounded-2xl space-y-4 bg-white">
              <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-slate-100">
                <span className="text-petrol font-bold">DIGITAL PLATFORMS</span>
                <span className="text-slate-400">Next.js • Flutter • React</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-petrol">
                Custom Web & Mobile Applications
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Sub-second edge rendered web applications and 60FPS native mobile apps (iOS & Android). Designed with conversion-first UI/UX and structured with Generative Engine Optimization (GEO) so AI engines cite your brand.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 font-medium pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>Next.js 15 App Router & TypeScript Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>Cross-platform Flutter mobile deployment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>GEO Schema for Perplexity, ChatGPT & Claude citations</span>
                </li>
              </ul>
            </div>

            {/* 02 E-Commerce */}
            <div className="editorial-card p-8 rounded-2xl space-y-4 bg-white">
              <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-slate-100">
                <span className="text-petrol font-bold">SCALED COMMERCE</span>
                <span className="text-slate-400">Shopify Plus • WooCommerce</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-petrol">
                High-Volume E-Commerce Infrastructure
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Bespoke Shopify Plus storefronts and enterprise WooCommerce setups engineered without plugin drag. Instant checkouts, localized payment gateways, and real-time inventory hooks.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 font-medium pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>Custom Liquid & Headless Storefront Storefront API</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>Multi-warehouse automated inventory syncing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-petrol" />
                  <span>Instant checkout with card, COD, and Raast integration</span>
                </li>
              </ul>
            </div>

            {/* 03 Bespoke CRMs */}
            <div className="editorial-card p-8 rounded-2xl space-y-4 bg-white md:col-span-2">
              <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-slate-100">
                <span className="text-petrol font-bold">OPERATIONAL MACHINERY</span>
                <span className="text-slate-400">PostgreSQL • Custom APIs • Webhooks</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-petrol">
                Proprietary CRMs & Internal Client Portals
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
                Replace fragmented spreadsheets with a bespoke operating console built specifically for your workflow. Includes client extranets for documents and statements, role-based access control, and automated WhatsApp/email alert pipelines.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono text-petrol font-semibold">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  ✓ Zero SaaS seat fees
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  ✓ Tailored customer pipelines
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  ✓ Automated order dispatch
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. DEDICATED DIVISION: PAKISTAN CORPORATE GOVERNANCE & E-FILING */}
      <section className="py-24 bg-[#014E62] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-peach font-mono text-xs font-bold border border-peach/30">
                <ShieldCheck className="w-4 h-4 text-peach" />
                <span>DEDICATED REGULATORY DESK</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                Corporate Infrastructure & E-Filing for Pakistan
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Most software developers have no idea how corporate tax works, and most tax clerks have no idea how modern digital systems work. We bridged the divide.
              </p>

              <p className="text-slate-200 text-sm leading-relaxed">
                Treo's corporate advisory practice manages statutory corporate governance and tax e-filing for Pakistani enterprises—integrated directly with your software and accounting pipelines.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                <div className="p-5 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="font-mono text-xs text-peach font-bold">SECP STATUTORY DESK</div>
                  <h4 className="font-bold text-white text-base">Annual Returns & Governance</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    SECP Form A & Form 29 statutory filings, corporate structuring, share allotments, and electronic board resolutions.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="font-mono text-xs text-peach font-bold">FBR IRIS TAX DESK</div>
                  <h4 className="font-bold text-white text-base">Corporate Tax & Sales Tax</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Monthly Sales Tax (Annexure-C & STRN), annual corporate income tax returns, withholding reconciliation, and FBR POS/digital invoicing.
                  </p>
                </div>

              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="px-6 py-3 rounded-lg btn-peach text-xs font-bold inline-flex items-center gap-2 shadow-sm"
                >
                  <span>Inquire About Corporate E-Filing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Side: Trust & Certification Proof Box */}
            <div className="lg:col-span-5 bg-[#003847] p-8 rounded-2xl border border-white/10 space-y-5">
              <h3 className="font-display font-bold text-xl text-white">
                The Sovereign Standard
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">SECP eServices Standing:</span>
                  <span className="text-peach font-bold">VERIFIED</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">FBR Iris Integration:</span>
                  <span className="text-peach font-bold">ACTIVE</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">Statutory Fine Risk:</span>
                  <span className="text-emerald-400 font-bold">0.00%</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">Code & Data Custody:</span>
                  <span className="text-white font-bold">100% Client Owned</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Whether you need a full enterprise software build, automated sales tax invoicing, or continuous annual corporate governance, we handle the entire lifecycle.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. DIRECT ENGAGEMENT CALL TO ACTION */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-petrol">
            Ready to upgrade your infrastructure?
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
            Schedule a direct 20-minute architecture discussion. We will analyze your software stack and evaluate your corporate compliance standing.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-sm font-bold flex items-center gap-2 shadow-sm"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/projects');
              }}
              className="px-6 py-3.5 rounded-lg btn-petrol text-sm font-semibold text-white"
            >
              View Case Studies →
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
