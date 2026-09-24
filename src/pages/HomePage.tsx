import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck
} from 'lucide-react';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';
import { Section3ScrollCards } from '../components/Section3ScrollCards';
import { sounds } from '../utils/sound';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// Single line reveal: completely invisible until its scroll window starts, then wipes left-to-right
const ScrollLineReveal: React.FC<{
  text: string;
  progress: number; // 0 to 1
  highlightWord?: string;
}> = ({ text, progress, highlightWord }) => {
  // Completely invisible until scroll progress begins for this line
  if (progress <= 0) {
    return <div className="h-6 opacity-0 select-none pointer-events-none" aria-hidden="true">{text}</div>;
  }

  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div className="relative text-center text-sm sm:text-base text-slate-800 font-sans font-medium leading-relaxed h-6 flex items-center justify-center">
      {/* Container with clip-path wipe from left to right */}
      <span
        className="inline-block text-slate-800 font-semibold"
        style={{
          clipPath: `inset(0 ${(1 - clamped) * 100}% 0 0)`,
          WebkitClipPath: `inset(0 ${(1 - clamped) * 100}% 0 0)`,
          transition: 'clip-path 0.04s ease-out',
        }}
      >
        {highlightWord ? (
          text.split(highlightWord).map((part, i, arr) => (
            <React.Fragment key={i}>
              {part}
              {i < arr.length - 1 && <span className="text-petrol font-bold">{highlightWord}</span>}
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

  // Measure pinned scroll progress accurately
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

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

  // Phase 1 (0.00 -> 0.15): Heading & Bot shrink slightly to open up space
  const phase1Progress = Math.min(1, Math.max(0, scrollProgress / 0.15));

  // Phase 2 (0.15 -> 0.85): Line-by-line sequential reveals (16px dark grey text)
  // Line 1: reveals between 0.15 and 0.38
  const line1Prog = Math.min(1, Math.max(0, (scrollProgress - 0.15) / 0.23));
  // Line 2: reveals between 0.38 and 0.61
  const line2Prog = Math.min(1, Math.max(0, (scrollProgress - 0.38) / 0.23));
  // Line 3: reveals between 0.61 and 0.84
  const line3Prog = Math.min(1, Math.max(0, (scrollProgress - 0.61) / 0.23));

  // Phase 3 (0.85 -> 1.00): Clean professional buttons appear
  const buttonsProg = Math.min(1, Math.max(0, (scrollProgress - 0.84) / 0.16));

  // Heading & Robot smooth scales on scroll
  const headingScale = 1 - phase1Progress * 0.12; // from 1.0 to 0.88
  const robotScale = 1 - phase1Progress * 0.28;   // from 1.0 to 0.72

  return (
    <div className="w-full bg-white text-slate-900">
      
      {/* 1. PINNED SCROLL HERO (260vh for smooth choreography) */}
      <div ref={containerRef} className="relative w-full h-[260vh] bg-white">
        
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between items-center pt-[115px] sm:pt-[130px] pb-16 sm:pb-20 px-2 sm:px-6 bg-white overflow-hidden">
          
          {/* Top: Broad-width headline with just a bit of line spacing */}
          <div
            className="w-full max-w-5xl mx-auto text-center transition-transform duration-75 ease-out"
            style={{
              transform: `scale(${headingScale})`,
              transformOrigin: 'top center',
            }}
          >
            {/* Just a bit of line spacing (leading-[1.18] sm:leading-[1.20]), tight and punchy */}
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-black text-petrol tracking-tight leading-[1.18] sm:leading-[1.20]">
              Treo is your business's dedicated software<br className="hidden sm:inline" /> & <span className="text-[#E28B6D]">digital systems partner</span>.
            </h1>
          </div>

          {/* Middle: Sequential Line-by-Line Reveal (Compact, does not push robot down) */}
          <div className="w-full max-w-3xl mx-auto my-auto flex flex-col items-center justify-center min-h-[96px] px-2 space-y-1.5">
            
            {/* Line 1 */}
            <ScrollLineReveal
              text="We replace disconnected agencies, chaotic spreadsheets, and brittle tools."
              highlightWord="disconnected agencies"
              progress={line1Prog}
            />

            {/* Line 2 */}
            <ScrollLineReveal
              text="Engineering custom web apps, e-commerce platforms, and bespoke CRMs."
              highlightWord="custom web apps"
              progress={line2Prog}
            />

            {/* Line 3 */}
            <ScrollLineReveal
              text="Built to give your business operational speed, clean data, and scalable revenue."
              highlightWord="operational speed"
              progress={line3Prog}
            />

            {/* Clean Professional Buttons (Short, High-Status B2B) */}
            <div
              className="pt-2 flex items-center justify-center gap-3 transition-all duration-200"
              style={{
                opacity: buttonsProg,
                transform: `translateY(${(1 - buttonsProg) * 12}px)`,
                pointerEvents: buttonsProg > 0.5 ? 'auto' : 'none',
              }}
            >
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('/contact');
                }}
                className="px-5 py-2.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm"
              >
                <span>Talk to us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  const el = document.getElementById('systems');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-lg btn-petrol text-xs font-semibold tracking-wide"
              >
                <span>Our systems</span>
              </button>
            </div>

          </div>

          {/* Lower Section: Robot brought UP so feet are 100% visible on all screens */}
          <div className="flex flex-col items-center shrink-0 mb-6 sm:mb-10 relative -top-6 sm:-top-8">
            <StandingRobotWithEyes
              width={150}
              scale={robotScale}
            />
          </div>

        </div>
      </div>

      {/* 2. WHERE COMPANIES BLEED TIME & REVENUE (Short, Visceral, 5-Second Scan) */}
      <section className="py-24 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              The Operational Choke
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-petrol leading-tight">
              Where does your company bleed time and revenue?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Fast-growing brands don't stall from lack of ambition. They stall when three invisible operational drags quietly choke their momentum:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 01 */}
            <div className="editorial-card p-7 sm:p-8 rounded-2xl space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  01
                </span>
                <span className="text-[11px] font-mono font-bold text-[#E28B6D] bg-[#FAAA8C]/15 px-2.5 py-0.5 rounded-full">
                  35%+ DROP-OFF
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                Silent Latency Bleed
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Your store takes 4+ seconds to load on mobile. Clashing plugins and checkout lag quietly bleed high-intent buyers before money ever clears.
              </p>
            </div>

            {/* Card 02 */}
            <div className="editorial-card p-7 sm:p-8 rounded-2xl space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  02
                </span>
                <span className="text-[11px] font-mono font-bold text-[#E28B6D] bg-[#FAAA8C]/15 px-2.5 py-0.5 rounded-full">
                  20+ HRS / WEEK
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                The "Human API" Trap
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Orders, chats, and inventory are glued together by WhatsApp and fragile spreadsheets. Your team wastes days manually retyping data.
              </p>
            </div>

            {/* Card 03 */}
            <div className="editorial-card p-7 sm:p-8 rounded-2xl space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  03
                </span>
                <span className="text-[11px] font-mono font-bold text-[#E28B6D] bg-[#FAAA8C]/15 px-2.5 py-0.5 rounded-full">
                  ENDLESS REBUILDS
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-petrol">
                Agency Hostage Code
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Agencies pitched senior directors, then assigned junior temps. You received undocumented code that breaks on every update.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. HOW TREO SOLVES THIS: SECTION HEADER */}
      <section id="systems" className="pt-24 pb-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              How Treo Solves This
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-petrol leading-tight">
              We Turn Operational Drag Into an Unfair Advantage
            </h2>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm max-w-md font-mono">
            Bespoke digital revenue engines, private operating CRMs, and sovereign architecture you own 100%.
          </p>
        </div>
      </section>

      {/* 3B. INTERACTIVE 3-CARD SCROLL PINNED REVEAL (Ditto section3.mp4) */}
      <Section3ScrollCards onNavigate={onNavigate} />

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
                  <span>Inquire about corporate e-filing</span>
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
              className="px-7 py-3.5 rounded-lg btn-peach text-sm font-bold tracking-wide flex items-center gap-2 shadow-sm"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/projects');
              }}
              className="px-6 py-3.5 rounded-lg btn-petrol text-sm font-semibold text-white tracking-wide"
            >
              <span>View our work</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
