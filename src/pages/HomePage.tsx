import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';
import { Section3ScrollCards } from '../components/Section3ScrollCards';
import { sounds } from '../utils/sound';
import { ProcessRail } from '../components/ProcessRail';
import { SelectedWork } from '../components/SelectedWork';
import { BusinessFit } from '../components/BusinessFit';
import { Marquee } from '../components/Marquee';
import { Reveal } from '../components/Reveal';
import { CallToAction } from '../components/CallToAction';
import { useReducedMotion, useViewportSize } from '../utils/motion';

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
    return <div className="min-h-[1.5rem] sm:min-h-[1.6rem] py-0.5 opacity-0 select-none pointer-events-none">{text}</div>;
  }

  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <div className="relative text-center text-xs sm:text-[15px] text-slate-700 font-sans font-normal leading-snug min-h-[1.5rem] sm:min-h-[1.6rem] py-0.5 flex items-center justify-center">
      {/* Container with clip-path wipe from left to right */}
      <span
        className="inline-block text-slate-800 font-medium"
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
              {i < arr.length - 1 && <span className="text-petrol font-semibold">{highlightWord}</span>}
            </React.Fragment>
          ))
        ) : (
          text
        )}
      </span>
    </div>
  );
};

const FAQ_ITEMS = [
  {
    q: 'Can you improve what we already use?',
    a: 'That is where we start. We look at your existing website, tools and workflow before recommending changes. A connection or a focused redesign may make more sense than replacing everything.',
  },
  {
    q: 'What if we know the problem, but not the solution?',
    a: 'You do not need a technical brief to talk to us. Bring the task that takes too long, the information that gets lost, or the experience you want to improve. We can help define what a useful first version should do.',
  },
  {
    q: 'What could AI do for our business?',
    a: 'AI can help answer routine enquiries, pull information from documents, search company knowledge and prepare follow-ups. We build those capabilities into your tools and workflows, so your team can use them in the course of the day.',
  },
  {
    q: 'Can you help before the business launches?',
    a: 'Yes. We can work from an idea, define the customer journey and first build, then give the business its online home.',
  },
  {
    q: 'Do you build websites as well as apps?',
    a: 'Yes. Brand websites, stores, customer portals and mobile products sit alongside the internal systems we build for running a business.',
  },
  {
    q: 'What is the first call for?',
    a: 'To understand what you want to launch or improve, discuss the requirements, and decide whether a planning or build phase with Treo makes sense.',
  },
];

const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  return (
    <section id="faq" className="faq-section scroll-mt-24" aria-labelledby="faq-heading">
      <div className="studio-container">
        <div className="section-eyebrow"><span>04 / GOOD QUESTIONS</span></div>
        <div className="faq-editorial-grid">
        <div className="faq-heading-block">
          <Reveal><h2 id="faq-heading">Before we <span>talk.</span></h2></Reveal>
          <p>No finished brief needed.<br />Start with what needs to work better.</p>
          <img className="faq-robot" src="/assets/robot/treo-friendly-wave.png" alt="Treo robot waving hello" loading="lazy" />
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className="faq-item" data-open={open}>
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span className="faq-row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq-row-title">{item.q}</span>
                    <Plus size={18} aria-hidden="true" className="faq-icon" />
                  </button>
                </h3>
                {open && (
                  <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`}>
                    <p className="faq-answer">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const viewport = useViewportSize();
  const reduced = useReducedMotion();
  const compactHero = viewport.width < 640 || viewport.height < 600 || reduced;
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
      const stageTop = containerRef.current?.firstElementChild?.getBoundingClientRect().top ?? 0;
      const headingEnd = headingRect.top - stageTop + headingRef.current.offsetHeight;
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
        const buttonsEnd = buttonsRect.bottom - stageTop;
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
  const line1Prog = compactHero ? 1 : Math.min(1, Math.max(0, (scrollProgress - 0.15) / 0.23));
  // Line 2: reveals between 0.38 and 0.61
  const line2Prog = compactHero ? 1 : Math.min(1, Math.max(0, (scrollProgress - 0.38) / 0.23));
  // Line 3: reveals between 0.61 and 0.84
  const line3Prog = compactHero ? 1 : Math.min(1, Math.max(0, (scrollProgress - 0.61) / 0.23));

  // Phase 3 (0.85 -> 1.00): Clean professional buttons appear
  const buttonsProg = compactHero ? 1 : Math.min(1, Math.max(0, (scrollProgress - 0.84) / 0.16));

  // Heading smooth scale on scroll
  const headingScale = compactHero ? 1 : 1 - phase1Progress * 0.06;

  // Hero Robot Scroll Shrink:
  // Active on scroll as sequential reveals and buttons appear.
  // Reaches targetBotScale (top 10px after buttons, feet locked at bottom 5px) by scrollProgress = 0.90
  const shrinkProgress = Math.min(1, Math.max(0, scrollProgress / 0.90));
  const robotScale = compactHero ? 1 : 1 - shrinkProgress * (1 - targetBotScale);

  // Exact 968 / 1625 aspect ratio locked width
  const displayBotHeight = compactHero ? 250 : botHeight;
  const botWidth = Math.round(displayBotHeight * (968 / 1625));

  return (
    <div className="w-full bg-white text-slate-900">
      
      {/* 1. PINNED SCROLL HERO (260vh for smooth choreography) */}
      <div ref={containerRef} data-compact-hero={compactHero} className="home-hero relative w-full h-[260vh] bg-white">
        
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
            <span className="block font-mono text-[10px] sm:text-xs text-petrol mb-3">Understand it. Then build it.</span>
            <h1 className="font-display font-medium text-[clamp(1.75rem,5vw,4.5rem)] text-petrol tracking-tight leading-[1.08]">
              Give your business room to grow.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
              Websites, custom software and AI automation for the way your business runs, and where you want to take it.
            </p>
          </div>

          {/* Middle: Sequential Line-by-Line Reveal with distance shortened by half from heading */}
          <div className="w-full max-w-3xl mx-auto mt-2 sm:mt-2.5 flex flex-col items-center justify-center min-h-[64px] px-2 space-y-1 sm:space-y-0.5 shrink-0 z-20">
            
            {/* Line 1 */}
            <ScrollLineReveal
              text="We start with your customers, your team and the work between them."
              highlightWord="your idea, your customers"
              progress={line1Prog}
            />

            {/* Line 2 */}
            <ScrollLineReveal
              text="Then we design and build the website, app or system around those requirements."
              highlightWord="the website, app or system"
              progress={line2Prog}
            />

            {/* Line 3 */}
            <ScrollLineReveal
              text="We put AI to work on the enquiries, documents and daily tasks that slow your team down."
              highlightWord="We put AI to work"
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
                  tabIndex={buttonsProg > 0.5 ? 0 : -1}
                  onClick={() => {
                    sounds.playClick();
                    onNavigate('/contact');
                  }}
                  className="px-4 py-2.5 rounded-lg btn-peach text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>Let’s talk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  tabIndex={buttonsProg > 0.5 ? 0 : -1}
                  onClick={() => {
                    sounds.playClick();
                    const el = document.getElementById('services');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-lg btn-petrol text-xs font-semibold tracking-wide cursor-pointer"
                >
                  <span>Explore our services</span>
                </button>
              </div>
            </div>

          </div>

          {/* Lower Section: Robot mascot starts 30px after heading ends, ends 5px before screen ending */}
          <div
            className="absolute bottom-[5px] left-1/2 -translate-x-1/2 flex items-end justify-center pointer-events-none z-10 transition-opacity duration-150 opacity-100"
            style={{
              width: `${botWidth}px`,
              height: `${displayBotHeight}px`,
              transformOrigin: 'bottom center',
            }}
          >
            <StandingRobotWithEyes
              width={botWidth}
              height={displayBotHeight}
              scale={robotScale}
            />
          </div>

        </div>
      </div>

      <Marquee />

      <BusinessFit onNavigate={onNavigate} />

      <Section3ScrollCards onNavigate={onNavigate} />
      <div id="systems-note" className="qualification-wrap">
        <Reveal><p className="qualification">Not every project needs a custom platform. If a simpler setup fits, you will hear that before we scope a larger build.</p></Reveal>
      </div>
      <SelectedWork onNavigate={onNavigate} />
      <ProcessRail />
      <FaqAccordion />
      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
