import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
    return <div className="min-h-[1.5rem] sm:min-h-[1.6rem] py-0.5 opacity-0 select-none pointer-events-none" aria-hidden="true">{text}</div>;
  }

  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div className="relative text-center text-xs sm:text-[15px] text-slate-700 font-sans font-medium leading-snug min-h-[1.5rem] sm:min-h-[1.6rem] py-0.5 flex items-center justify-center">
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

const STEPS = [
  {
    id: 'READ',
    num: '01',
    body:
      'We look at the data you already have and how it is kept. Sales exports, stock files, patient or student records, old systems, chat threads. We write down what is reliable and what is guesswork.',
  },
  {
    id: 'MAP',
    num: '02',
    body:
      'We sit with the people doing the work and follow one real order, patient or student through the business. You get a workflow map of how it runs today, workarounds included.',
  },
  {
    id: 'BUILD',
    num: '03',
    body:
      'We build the smallest system that fixes the slowest step first, and put it in front of your team while the rest is still being built. Web, mobile or internal, whichever the work needs.',
  },
  {
    id: 'AUTOMATE',
    num: '04',
    body:
      'Automation and AI go into the steps the map marked as repetitive. Then we check the hours saved against the hours we expected, and report both.',
  },
];

const DELIVERABLES = [
  'A written brief on where the hours and the margin go.',
  'A workflow map of how the business runs today.',
  'A working system, shipped in pieces, with the code and the data in your name.',
  'A short list of what we left alone, and why.',
];

const AI_HELPS = [
  'Sorting and routing inbound messages from WhatsApp, email and web forms.',
  'Reading documents that arrive as PDFs or photos and putting the numbers into your system.',
  'Matching records that should agree: stock against orders, payments against invoices.',
  'Drafting the first version of a reply, a summary or a report that a person then edits.',
  'Watching for what changed: which products, routes or customers moved, and when.',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const buttonsWrapperRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [botHeight, setBotHeight] = useState<number>(340);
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
  const botWidth = Math.round(botHeight * (420 / 705));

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
            <h1 className="font-display font-bold text-xl sm:text-3xl lg:text-[42px] text-petrol tracking-tight leading-[1.18] sm:leading-[1.20]">
              Treo Studios is the <span className="text-[#E28B6D]">software &amp; AI partner</span> for businesses that have outgrown the way they run.
            </h1>
          </div>

          {/* Middle: Sequential Line-by-Line Reveal with distance shortened by half from heading */}
          <div className="w-full max-w-3xl mx-auto mt-2 sm:mt-2.5 flex flex-col items-center justify-center min-h-[64px] px-2 space-y-1 sm:space-y-0.5 shrink-0 z-20">
            
            {/* Line 1 */}
            <ScrollLineReveal
              text="We read how your business runs before we suggest anything to build."
              highlightWord="before we suggest anything"
              progress={line1Prog}
            />

            {/* Line 2 */}
            <ScrollLineReveal
              text="Then we build the web, mobile and internal software your team works in every day."
              highlightWord="web, mobile and internal software"
              progress={line2Prog}
            />

            {/* Line 3 */}
            <ScrollLineReveal
              text="Automation and AI go in last, only to the steps that cost real hours."
              highlightWord="only to the steps"
              progress={line3Prog}
            />

            {/* Clean Professional Buttons (Short, High-Status B2B) */}
            <div ref={buttonsWrapperRef} className="pt-2.5 sm:pt-3">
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
            className="absolute bottom-[5px] left-1/2 -translate-x-1/2 flex items-end justify-center pointer-events-none z-10 transition-opacity duration-150 opacity-100"
            style={{
              width: `${botWidth}px`,
              height: `${botHeight}px`,
              transformOrigin: 'bottom center',
            }}
          >
            <StandingRobotWithEyes
              width={botWidth}
              height={botHeight}
              scale={robotScale}
            />
          </div>

        </div>
      </div>

      {/* 2. WHERE GROWING BUSINESSES GET STUCK */}
      <section id="services" className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          <div className="max-w-2xl mb-10 sm:mb-14 space-y-2 sm:space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Common Bottlenecks
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-petrol leading-tight">
              Where growing businesses <span className="text-[#E28B6D]">get stuck</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-sans">
              None of these are technology problems on their own. They show up as late nights, missed orders and numbers nobody trusts.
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
                  HARD TO HAND OVER
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                The business lives in spreadsheets and chat threads
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Orders, stock and customer history sit in files and WhatsApp groups. The picture is never complete, and it only exists in a few people's heads.
              </p>
            </div>

            {/* Card 02 */}
            <div className="editorial-card p-5 sm:p-8 rounded-2xl space-y-2.5 sm:space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  02
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                  WORKAROUNDS
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                The tools do not match the work
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                An off-the-shelf system pushes your team through steps that do not match how you operate, so people keep a private spreadsheet on the side to survive the week.
              </p>
            </div>

            {/* Card 03 */}
            <div className="editorial-card p-5 sm:p-8 rounded-2xl space-y-2.5 sm:space-y-3 bg-white border border-slate-200/80">
              <div className="flex items-center justify-between pb-1">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 flex items-center justify-center text-petrol font-mono font-bold text-xs">
                  03
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                  AFTER THE FACT
                </span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                The numbers arrive too late
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Reports get put together by hand at month end. By the time the picture is clear, the week it should have informed is already gone.
              </p>
            </div>

          </div>

          <p className="mt-8 sm:mt-10 pt-5 border-t border-slate-200 text-slate-500 text-xs sm:text-sm leading-relaxed font-sans max-w-2xl">
            If what you need is a brochure site or a new logo, we are the wrong studio. That work is faster and cheaper somewhere else.
          </p>

        </div>
      </section>

      {/* 3. WHAT WE DO: STAGGERED 3 PEACH CARDS PINNED REVEAL */}
      <Section3ScrollCards onNavigate={onNavigate} />

      {/* 4. HOW AN ENGAGEMENT RUNS: DATA FIRST, THEN SYSTEMS, THEN AUTOMATION */}
      <section id="ai-automation" className="py-16 sm:py-24 bg-[#014E62] text-white scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-white/10 text-peach font-mono text-[10px] sm:text-xs font-bold border border-peach/30">
                HOW AN ENGAGEMENT RUNS
              </span>

              <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[42px] leading-tight text-white">
                We start with your data, <span className="text-peach">not with a tool</span>
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
                Most work here begins with a look at what you already have: sales exports, stock files, patient or student records, the inbox, and the person everyone asks when a number looks wrong.
              </p>

              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                The work then runs in four steps. Each one ends with something written down or running, so you can stop after any of them.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
                {STEPS.map((step) => (
                  <div key={step.id} className="p-4 sm:p-5 rounded-xl bg-white/10 border border-white/10 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display font-bold text-lg text-peach">{step.num}</span>
                      <span className="font-mono text-xs text-peach font-bold tracking-wider">{step.id}</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* What you get */}
            <div className="lg:col-span-5 bg-[#003847] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4 sm:space-y-5">
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                What you get
              </h3>

              <ul className="space-y-3 font-sans">
                {DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-peach shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1 border-t border-white/10">
                The brief and the workflow map are yours to keep. If you take them to another studio to build from, that is a fair outcome.
              </p>
            </div>

          </div>

          {/* Where AI helps, and where it does not */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 sm:pt-10 border-t border-white/10 items-start">
            
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                Where AI actually helps
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                These are the jobs we have seen it do well, on real data, with a person checking the output.
              </p>
              <ul className="space-y-2.5 font-sans">
                {AI_HELPS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-peach shrink-0 mt-[7px]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                Where we do not use it
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                AI stays out of decisions that need a name attached: pricing, credit, hiring, and anything medical or legal. We test on copies of your data, never on live customers.
              </p>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                If a rule, a form or a spreadsheet template does the job, we build that instead and tell you why. And if a process is not written down yet, a model will only make the mess move faster.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. DIRECT ENGAGEMENT CALL TO ACTION */}
      <section className="py-16 sm:py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-4 sm:space-y-6">
          <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-petrol">
            We build the systems that make growing businesses fly.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
            A 20-minute call to start. Tell us how the business runs today and where it hurts. We will say what we would look at first, and whether the work fits us.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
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
