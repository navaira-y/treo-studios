import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';
import { Section3ScrollCards } from '../components/Section3ScrollCards';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';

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
    return <div className="h-5 sm:h-[22px] opacity-0 select-none pointer-events-none" aria-hidden="true">{text}</div>;
  }

  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div className="relative text-center text-xs sm:text-[15px] text-slate-700 font-sans font-medium leading-snug h-5 sm:h-[22px] flex items-center justify-center">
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
  const headingRef = useRef<HTMLDivElement>(null);
  const buttonsWrapperRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [botHeight, setBotHeight] = useState<number>(0);
  const [targetBotScale, setTargetBotScale] = useState<number>(0.75);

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

  // Dynamically analyze where heading and buttons end:
  // At scroll = 0: Robot starts 30px after heading ends and ends 5px before screen ending (bottom: 5px).
  // On scroll: Robot shrinks down so its top starts 10px after buttons end (top = buttonsEnd + 10px),
  // while feet remain pinned at bottom: 5px.
  useEffect(() => {
    const measurePositions = () => {
      if (!headingRef.current) return;
      const headingRect = headingRef.current.getBoundingClientRect();
      // Unscaled heading bottom (in sticky 100vh viewport):
      const headingEnd = headingRect.top + headingRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

      // 1. Initial State (at scroll = 0):
      // Top starts 30px after heading ends; bottom ends 5px before screen ending
      const availableInitialHeight = windowHeight - 5 - (headingEnd + 30);
      const initialHeight = Math.max(140, Math.floor(availableInitialHeight));
      setBotHeight(initialHeight);

      // 2. Shrunk State (on scroll, as buttons appear):
      // Top starts 10px after buttons end; bottom ends 5px before screen ending
      if (buttonsWrapperRef.current) {
        const buttonsRect = buttonsWrapperRef.current.getBoundingClientRect();
        const buttonsEnd = buttonsRect.bottom;
        const availableShrunkHeight = windowHeight - 5 - (buttonsEnd + 10);
        const shrunkHeight = Math.max(100, Math.floor(availableShrunkHeight));

        const computedTargetScale = Math.min(1, Math.max(0.35, shrunkHeight / initialHeight));
        setTargetBotScale(computedTargetScale);
      }
    };

    measurePositions();

    // Re-measure after fonts load to avoid text reflow discrepancies
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(measurePositions);
    }

    window.addEventListener('resize', measurePositions);

    let headingObserver: ResizeObserver | null = null;
    let buttonsObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      if (headingRef.current) {
        headingObserver = new ResizeObserver(measurePositions);
        headingObserver.observe(headingRef.current);
      }
      if (buttonsWrapperRef.current) {
        buttonsObserver = new ResizeObserver(measurePositions);
        buttonsObserver.observe(buttonsWrapperRef.current);
      }
    }

    return () => {
      window.removeEventListener('resize', measurePositions);
      headingObserver?.disconnect();
      buttonsObserver?.disconnect();
    };
  }, []);

  // Phase 1 (0.00 -> 0.15): Heading shrinks slightly to open up space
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

  // Heading smooth scale on scroll
  const headingScale = 1 - phase1Progress * 0.06;

  // Hero Robot Scroll Shrink:
  // Active on scroll as sequential reveals and buttons appear.
  // Reaches targetBotScale (top 10px after buttons, feet locked at bottom 5px) by scrollProgress = 0.90
  const shrinkProgress = Math.min(1, Math.max(0, scrollProgress / 0.90));
  const robotScale = 1 - shrinkProgress * (1 - targetBotScale);

  // Exact 420 / 705 aspect ratio locked width
  const botWidth = botHeight ? Math.round(botHeight * (420 / 705)) : 0;

  return (
    <div className="w-full bg-white text-slate-900">
      
      {/* 1. PINNED SCROLL HERO (260vh for smooth choreography) */}
      <div ref={containerRef} className="relative w-full h-[260vh] bg-white">
        
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center pt-[85px] sm:pt-[98px] px-2 sm:px-6 bg-white overflow-hidden relative">
          
          {/* Top: Broad-width headline with just a bit of line spacing */}
          <div
            ref={headingRef}
            className="w-full max-w-5xl mx-auto text-center transition-transform duration-75 ease-out shrink-0"
            style={{
              transform: `scale(${headingScale})`,
              transformOrigin: 'top center',
            }}
          >
            {/* Just a bit of line spacing (leading-[1.18] sm:leading-[1.20]), tight and punchy */}
            <h1 className="font-display font-bold text-xl sm:text-3xl lg:text-[42px] text-petrol tracking-tight leading-[1.18] sm:leading-[1.20]">
              Treo is your business's dedicated software<br className="hidden sm:inline" /> & <span className="text-[#E28B6D]">digital systems partner</span>.
            </h1>
          </div>

          {/* Middle: Sequential Line-by-Line Reveal with distance shortened by half from heading */}
          <div className="w-full max-w-3xl mx-auto mt-2 sm:mt-2.5 flex flex-col items-center justify-center min-h-[64px] px-2 space-y-0.5 shrink-0 z-20">
            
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
            <div ref={buttonsWrapperRef} className="pt-2 sm:pt-2.5">
              <div
                className="flex items-center justify-center gap-3 transition-all duration-200"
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
                  className="px-5 py-2.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm cursor-pointer"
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
                  className="px-5 py-2.5 rounded-lg btn-petrol text-xs font-semibold tracking-wide cursor-pointer"
                >
                  <span>Our systems</span>
                </button>
              </div>
            </div>

          </div>

          {/* Lower Section: Robot mascot starts 30px after heading ends, ends 5px before screen ending */}
          <div
            className={`absolute bottom-[5px] left-1/2 -translate-x-1/2 flex items-end justify-center pointer-events-none z-10 transition-opacity duration-150 ${botHeight ? 'opacity-100' : 'opacity-0'}`}
            style={{
              width: botWidth ? `${botWidth}px` : undefined,
              height: botHeight ? `${botHeight}px` : 'calc(100vh - 220px)',
              transformOrigin: 'bottom center',
            }}
          >
            <StandingRobotWithEyes
              width={botWidth || undefined}
              height={botHeight || undefined}
              scale={robotScale}
            />
          </div>

        </div>
      </div>

      {/* 2. WHERE COMPANIES LOSE TIME & REVENUE */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-10 sm:mb-14 space-y-2 sm:space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Common Bottlenecks
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-petrol leading-tight">
              Where fast-growing businesses lose <span className="text-[#E28B6D]">time and revenue</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-sans">
              Most companies face the same three operational problems as they scale:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 font-sans">
            
            {/* Card 01 */}
            <div className="editorial-card p-5 sm:p-8 rounded-2xl space-y-2.5 sm:space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  01
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                  35%+ DROP-OFF
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                Slow Mobile Load Times
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                When your store or web app takes 4+ seconds to load, high-intent customers drop off before checkout ever completes.
              </p>
            </div>

            {/* Card 02 */}
            <div className="editorial-card p-5 sm:p-8 rounded-2xl space-y-2.5 sm:space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  02
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                  20+ HRS / WEEK
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                Manual Data Entry & Spreadsheets
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Managing orders, inventory, and customer chats across spreadsheets and WhatsApp wastes hours of valuable team time every week.
              </p>
            </div>

            {/* Card 03 */}
            <div className="editorial-card p-5 sm:p-8 rounded-2xl space-y-2.5 sm:space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  03
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                  HIGH REBUILD COSTS
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                Fragile, Undocumented Code
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Software built quickly without clean architecture or tests breaks whenever you try to add new features or scale.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 2B. STUDIO ECOSYSTEM & DISCIPLINES (TREO STUDIOS ARCHITECTURE) */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Studio Architecture
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-petrol leading-tight">
              One interconnected team for <span className="text-[#E28B6D]">digital growth</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-sans">
              From web applications and advertising to search visibility and brand strategy, we connect engineering with market traction.
            </p>
          </div>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FAF8F5] border border-slate-200/90 shadow-sm p-6 sm:p-10 flex flex-col items-center space-y-8">
            <div className="max-w-[260px] w-full p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-center">
              <img
                src="/assets/logo/treo-logo.svg"
                alt="Treo Studios Official Brand Logo"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 w-full text-center font-mono text-xs">
              <div className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="font-bold text-petrol">Web Design & Dev</div>
                <div className="text-[10px] text-slate-500 mt-0.5">High-speed React & mobile</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="font-bold text-petrol">Advertising</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Targeted acquisition</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="font-bold text-petrol">Marketing</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Growth & messaging</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="font-bold text-petrol">SEO Optimization</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Rankings & organic reach</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/80 shadow-xs col-span-2 sm:col-span-1">
                <div className="font-bold text-petrol">Social Media</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Audience & engagement</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW TREO SOLVES THIS: STAGGERED 3 PEACH CARDS PINNED REVEAL */}
      <Section3ScrollCards onNavigate={onNavigate} />

      {/* 4. DEDICATED DIVISION: PAKISTAN CORPORATE GOVERNANCE & E-FILING */}
      <section className="py-16 sm:py-24 bg-[#014E62] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-peach font-mono text-xs font-bold border border-peach/30">
                <ShieldCheck className="w-4 h-4 text-peach" />
                <span>CORPORATE FILINGS & TAX COMPLIANCE</span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight text-white">
                Corporate Governance & <span className="text-peach">Tax E-Filing</span> for Pakistan
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
                Modern software and statutory compliance rarely connect smoothly. We bridge that gap by aligning technical architecture with legal compliance.
              </p>

              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                Our corporate advisory desk manages statutory filings and tax compliance for Pakistani enterprises—integrated directly with your software and billing workflows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
                
                <div className="p-4 sm:p-5 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="font-mono text-xs text-peach font-bold">SECP STATUTORY DESK</div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Annual Returns & Governance</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    SECP Form A & Form 29 statutory filings, corporate structuring, share allotments, and electronic board resolutions.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-white/10 border border-white/10 space-y-2">
                  <div className="font-mono text-xs text-peach font-bold">FBR IRIS TAX DESK</div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Corporate Tax & Sales Tax</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    Monthly Sales Tax (Annexure-C & STRN), annual corporate income tax returns, withholding reconciliation, and digital invoicing.
                  </p>
                </div>

              </div>

              <div className="pt-2 flex flex-wrap gap-3 font-sans">
                <button
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="px-6 py-3 rounded-lg btn-peach text-xs font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Inquire about corporate e-filing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    openWhatsAppModal();
                  }}
                  className="px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-blue-300" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Right Side: Trust & Certification Proof Box */}
            <div className="lg:col-span-5 bg-[#003847] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4 sm:space-y-5">
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                What You Can Expect
              </h3>

              <div className="space-y-2.5 sm:space-y-3 font-mono text-xs">
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">SECP eServices Standing:</span>
                  <span className="text-peach font-bold">VERIFIED</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">FBR Iris Integration:</span>
                  <span className="text-peach font-bold">ACTIVE</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">Penalty & Audit Risk:</span>
                  <span className="text-emerald-400 font-bold">MINIMIZED</span>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                  <span className="text-slate-300">Code & Data Ownership:</span>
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
      <section className="py-16 sm:py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-4 sm:space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-petrol">
            Ready to upgrade your <span className="text-[#E28B6D]">infrastructure</span>?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
            Schedule a direct 20-minute architecture discussion. We will analyze your software stack and evaluate your corporate compliance standing.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-sm font-bold tracking-wide flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/projects');
              }}
              className="px-6 py-3.5 rounded-lg btn-petrol text-sm font-semibold text-white tracking-wide cursor-pointer"
            >
              <span>View our work</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
