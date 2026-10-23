import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion, useViewportSize } from '../utils/motion';

interface Section3ScrollCardsProps {
  onNavigate?: (path: string) => void;
}

export const Section3ScrollCards: React.FC<Section3ScrollCardsProps> = () => {
  const viewport = useViewportSize();
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  // Height of the mobile cards, measured so the cards sit ~20px under the
  // heading instead of being pushed apart by `justify-between`.
  const [mobileCardHeight, setMobileCardHeight] = useState(380);
  const [desktopCardHeight, setDesktopCardHeight] = useState(380);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(1, Math.max(0, currentScroll / totalScrollable));
      setScrollProgress(progress);
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Size the mobile cards to the leftover space in the pinned viewport:
  // heading block -> 20px gap -> cards -> comfortable gap that keeps the
  // floating Treo-Bot widget clear of the card copy.
  useEffect(() => {
    const HEADING_TO_CARDS_GAP = 20;
    const WIDGET_CLEARANCE = 72;
    const MIN_CARD_HEIGHT = 240;
    const MAX_CARD_HEIGHT = 560;

    const measure = () => {
      const sticky = stickyRef.current;
      if (!sticky) return;

      const styles = window.getComputedStyle(sticky);
      const paddingTop = parseFloat(styles.paddingTop) || 0;
      const paddingBottom = parseFloat(styles.paddingBottom) || 0;
      const headerHeight = headerRef.current?.offsetHeight ?? 92;

      const available =
        sticky.clientHeight -
        paddingTop -
        paddingBottom -
        headerHeight -
        HEADING_TO_CARDS_GAP -
        WIDGET_CLEARANCE;

      setDesktopCardHeight(Math.max(280, Math.min(MAX_CARD_HEIGHT, Math.floor(available + WIDGET_CLEARANCE - 16))));
      setMobileCardHeight(
        Math.max(MIN_CARD_HEIGHT, Math.min(MAX_CARD_HEIGHT, Math.round(available)))
      );
    };

    measure();

    window.addEventListener('resize', measure);
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(measure).catch(() => undefined);
    }

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && headerRef.current) {
      observer = new ResizeObserver(measure);
      observer.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [viewport.width, viewport.height, reduced]);

  // Smooth ease-out cubic
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  // 1. DESKTOP STAGGERED REVEAL: All cards rise in an overlapping cascading wave
  const c1Raw = Math.min(1, Math.max(0, (scrollProgress - 0.02) / 0.22));
  const c1Prog = easeOut(c1Raw);
  const h1 = c1Prog * 100;

  const c2Raw = Math.min(1, Math.max(0, (scrollProgress - 0.14) / 0.28));
  const c2Prog = easeOut(c2Raw);
  const h2 = c2Prog * 100;

  const c3Raw = Math.min(1, Math.max(0, (scrollProgress - 0.30) / 0.30));
  const c3Prog = easeOut(c3Raw);
  const h3 = c3Prog * 100;

  // 2. DYNAMIC ROAD BUMPINESS (Synchronized across ALL cards)
  const bumpiness = 1 - Math.min(1, Math.max(0, (scrollProgress - 0.26) / 0.68));

  // Dynamic SVG path for the road across a 300-unit card:
  const peakY = 24 - 18 * bumpiness;
  const wavePath = `M 0 24 Q 37.5 ${peakY} 75 24 Q 112.5 ${peakY} 150 24 Q 187.5 ${peakY} 225 24 Q 262.5 ${peakY} 300 24`;

  // Mobile Road SVG path (scaled to 40-unit height)
  const mobilePeakY = 20 - 15 * bumpiness;
  const mobileWavePath = `M 0 20 Q 37.5 ${mobilePeakY} 75 20 Q 112.5 ${mobilePeakY} 150 20 Q 187.5 ${mobilePeakY} 225 20 Q 262.5 ${mobilePeakY} 300 20`;

  // 3. ROLLING SHAPE PROGRESS & ROTATION ACROSS THE ROW (from Card 1 to Card 3)
  const ballProg = Math.min(1, Math.max(0, (scrollProgress - 0.26) / 0.68));
  const ballRotation = ballProg * 720;
  const rad = (ballRotation * Math.PI) / 180;

  // Desktop Shape Geometry (56px shape):
  let desktopShapeCenterHeight = 28;
  if (ballProg < 0.33) {
    desktopShapeCenterHeight = 28 * (Math.abs(Math.sin(rad)) + Math.abs(Math.cos(rad)));
  } else if (ballProg < 0.67) {
    const modAngle = ((ballRotation % 30) - 15) * (Math.PI / 180);
    desktopShapeCenterHeight = 28 / Math.max(0.85, Math.cos(modAngle));
  } else {
    desktopShapeCenterHeight = 28;
  }

  const desktopBumpOffset = Math.abs(Math.sin(ballProg * Math.PI * 12)) * (10 * bumpiness);
  const desktopShapeCenterY = (viewport.width >= 1024 ? 208 : 204) + desktopShapeCenterHeight + desktopBumpOffset;
  const desktopBallLeftPercent = 4 + ballProg * 92;

  // Mobile Shape Geometry (40px shape on mobile):
  let mobileShapeCenterHeight = 20;
  if (ballProg < 0.33) {
    mobileShapeCenterHeight = 20 * (Math.abs(Math.sin(rad)) + Math.abs(Math.cos(rad)));
  } else if (ballProg < 0.67) {
    const modAngle = ((ballRotation % 30) - 15) * (Math.PI / 180);
    mobileShapeCenterHeight = 20 / Math.max(0.85, Math.cos(modAngle));
  } else {
    mobileShapeCenterHeight = 20;
  }

  const mobileBumpOffset = Math.abs(Math.sin(ballProg * Math.PI * 12)) * (6 * bumpiness);
  const mobileShapeCenterY = 160 + mobileShapeCenterHeight + mobileBumpOffset;

  // Mobile Horizontal Track Calculations:
  const mobileCardWidth = Math.min(300, Math.max(260, windowWidth - 56));
  const mobileGap = 12;
  const mobileTrackWidth = 3 * mobileCardWidth + 2 * mobileGap;
  const mobileViewportWidth = Math.max(280, windowWidth - 28);
  const mobileMaxTranslateX = Math.max(0, mobileTrackWidth - mobileViewportWidth);
  const mobileTranslateX = ballProg * mobileMaxTranslateX;
  const mobileBallX = (mobileCardWidth * 0.12) + ballProg * (mobileTrackWidth - mobileCardWidth * 0.24);

  if (reduced || (viewport.width < 768 && viewport.height < 600)) return <section id="systems" className="short-offerings">
    <h2>What we can help you build</h2>
    {[
      ['Business analysis & planning', 'Understand the work, define the requirements and agree a useful first version.'],
      ['Websites, apps & systems', 'Build a better customer experience or the tools your team needs behind it.'],
      ['AI & automation', 'AI assistants, document processing and connected workflows for your team’s daily work.'],
    ].map(([title, body], index) => <article key={title}><span className="editorial-kicker">0{index + 1} / TREO STUDIOS</span><h3>{title}</h3><p>{body}</p></article>)}
  </section>;
  return (
    <div id="systems" ref={containerRef} className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport: Pinned still while cards reveal and road transforms */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full flex flex-col justify-start md:justify-between pt-24 pb-4 sm:pb-10 px-3 sm:px-8 bg-white overflow-hidden"
      >
        
        {/* Top Header: Section 3 Title */}
        <div
          ref={headerRef}
          className="w-full max-w-7xl mx-auto flex flex-col items-center border-b border-slate-200/60 pb-2 sm:pb-3 shrink-0 space-y-1"
        >
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-petrol leading-tight text-center">
            What we can help you build
          </h2>

          <p className="font-sans text-[13px] sm:text-sm text-slate-500 text-center max-w-xl leading-relaxed">
            The work starts with understanding the requirements. From there, we design the customer experience, build the software and connect the parts that need to work together.
          </p>
        </div>

        {/* ----------------- DESKTOP VIEW (md:flex) ----------------- */}
        <div className="service-card-row hidden md:flex w-full max-w-7xl mx-auto items-end justify-between gap-5 relative shrink-0 mt-5" style={{ height: desktopCardHeight, '--service-card-height': `${desktopCardHeight}px` } as React.CSSProperties}>
          
          {/* Card 01: Business Analysis */}
          <div
            data-service-card className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm"
            style={{
              height: `${h1}%`,
              maxHeight: `${h1}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[var(--service-card-height)] flex flex-col justify-between p-5 sm:p-6 lg:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl lg:text-3xl text-petrol">01</span>
                <span className="text-[11px] font-semibold text-petrol/80 tracking-wider uppercase">BUSINESS ANALYSIS</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg lg:text-xl text-petrol leading-snug">
                  Business analysis &amp; planning
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-sans leading-snug">
                  From a new idea to existing sales data, we turn requirements and daily work into a written brief and build plan.
                </p>
              </div>
            </div>
          </div>

          {/* Card 02: Custom Systems */}
          <div
            data-service-card className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm"
            style={{
              height: `${h2}%`,
              maxHeight: `${h2}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[var(--service-card-height)] flex flex-col justify-between p-5 sm:p-6 lg:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl lg:text-3xl text-petrol">02</span>
                <span className="text-[11px] font-semibold text-petrol/80 tracking-wider uppercase">WEBSITES &amp; SYSTEMS</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg lg:text-xl text-petrol leading-snug">
                  Websites, apps &amp; systems
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-sans leading-snug">
                  Websites, mobile apps and internal systems built around your brand, your customers and the people doing the work.
                </p>
              </div>
            </div>
          </div>

          {/* Card 03: AI Automation */}
          <div
            data-service-card className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm"
            style={{
              height: `${h3}%`,
              maxHeight: `${h3}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[var(--service-card-height)] flex flex-col justify-between p-5 sm:p-6 lg:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl lg:text-3xl text-petrol">03</span>
                <span className="text-[11px] font-semibold text-petrol/80 tracking-wider uppercase">AI AUTOMATION</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg lg:text-xl text-petrol leading-snug">
                  AI automation
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-sans leading-snug">
                  AI assistants, document processing and connected workflows that help your team handle enquiries, find answers and keep work moving.
                </p>
              </div>
            </div>
          </div>

          {/* DESKTOP ROLLING OBJECT */}
          <div
            data-service-wheel data-progress={ballProg} className="absolute pointer-events-none z-20"
            style={{
              opacity: scrollProgress >= .24 ? 1 : 0,
              bottom: `${desktopShapeCenterY}px`,
              left: `${desktopBallLeftPercent}%`,
              transform: 'translate(-50%, 50%)',
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                transform: `rotate(${ballRotation}deg)`,
                transformOrigin: 'center center',
              }}
            >
              {ballProg < 0.33 ? (
                // Square on Card 1
                <div className="w-14 h-14 border-2 border-white bg-white/20 rounded-none flex items-center justify-center shadow-lg">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-md" />
                </div>
              ) : ballProg < 0.67 ? (
                // 12-sided Polygon on Card 2
                <div className="w-14 h-14 relative flex items-center justify-center">
                  <svg className="w-14 h-14 overflow-visible" viewBox="-30 -30 60 60">
                    <polygon
                      points="26,0 22.5,13 13,22.5 0,26 -13,22.5 -22.5,13 -26,0 -22.5,-13 -13,-22.5 0,-26 13,-22.5 22.5,-13"
                      fill="rgba(255, 255, 255, 0.2)"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                  <div className="absolute w-2.5 h-2.5 bg-white rounded-full shadow-md" />
                </div>
              ) : (
                // Smooth Circle on Card 3
                <div className="w-14 h-14 border-2 border-white bg-white/20 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-md" />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ----------------- MOBILE VIEW (Horizontal Track, Compact for Viewport) ----------------- */}
        <div className="md:hidden mt-5 w-full overflow-hidden relative shrink-0">
          <div
            className="flex items-center gap-3 transition-transform duration-75 ease-out relative pb-2"
            style={{
              transform: `translateX(-${mobileTranslateX}px)`,
              width: `${mobileTrackWidth}px`,
            }}
          >
            {/* Mobile Card 01 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-4 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: `${mobileCardHeight}px`,
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl text-petrol">01</span>
                <span className="text-[9px] font-semibold text-petrol/80 tracking-wider uppercase">BUSINESS ANALYSIS</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-8 mt-auto mb-1 flex items-center">
                <svg className="w-full h-8 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1 shrink-0 h-[115px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg text-petrol leading-tight">
                  Business analysis &amp; planning
                </h3>
                <p className="text-xs text-petrol/90 font-sans leading-snug">
                  From a new idea to existing sales data, we turn requirements and daily work into a written brief and build plan.
                </p>
              </div>
            </div>

            {/* Mobile Card 02 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-4 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: `${mobileCardHeight}px`,
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl text-petrol">02</span>
                <span className="text-[9px] font-semibold text-petrol/80 tracking-wider uppercase">WEBSITES &amp; SYSTEMS</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-8 mt-auto mb-1 flex items-center">
                <svg className="w-full h-8 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1 shrink-0 h-[115px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg text-petrol leading-tight">
                  Websites, apps &amp; systems
                </h3>
                <p className="text-xs text-petrol/90 font-sans leading-snug">
                  Websites, mobile apps and internal systems built around your brand, your customers and the people doing the work.
                </p>
              </div>
            </div>

            {/* Mobile Card 03 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-4 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: `${mobileCardHeight}px`,
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-medium text-2xl text-petrol">03</span>
                <span className="text-[9px] font-semibold text-petrol/80 tracking-wider uppercase">AI AUTOMATION</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-8 mt-auto mb-1 flex items-center">
                <svg className="w-full h-8 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1 shrink-0 h-[115px] flex flex-col justify-start">
                <h3 className="font-display font-medium text-lg text-petrol leading-tight">
                  AI automation
                </h3>
                <p className="text-xs text-petrol/90 font-sans leading-snug">
                  AI assistants, document processing and connected workflows that help your team handle enquiries, find answers and keep work moving.
                </p>
              </div>
            </div>

            {/* MOBILE ROLLING OBJECT */}
            <div
              data-service-wheel data-progress={ballProg} className="absolute pointer-events-none z-20"
              style={{
                opacity: scrollProgress >= .24 ? 1 : 0,
                bottom: `${mobileShapeCenterY}px`,
                left: `${mobileBallX}px`,
                transform: 'translate(-50%, 50%)',
              }}
            >
              <div
                className="flex items-center justify-center"
                style={{
                  transform: `rotate(${ballRotation}deg)`,
                  transformOrigin: 'center center',
                }}
              >
                {ballProg < 0.33 ? (
                  // Square on Card 1
                  <div className="w-10 h-10 border-2 border-white bg-white/20 rounded-none flex items-center justify-center shadow-sm">
                    <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                  </div>
                ) : ballProg < 0.67 ? (
                  // 12-sided Polygon on Card 2
                  <div className="w-10 h-10 relative flex items-center justify-center">
                    <svg className="w-10 h-10 overflow-visible" viewBox="-30 -30 60 60">
                      <polygon
                        points="26,0 22.5,13 13,22.5 0,26 -13,22.5 -22.5,13 -26,0 -22.5,-13 -13,-22.5 0,-26 13,-22.5 22.5,-13"
                        fill="rgba(255, 255, 255, 0.2)"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="absolute w-2 h-2 bg-white rounded-full shadow-sm" />
                  </div>
                ) : (
                  // Circle on Card 3
                  <div className="w-10 h-10 border-2 border-white bg-white/20 rounded-full flex items-center justify-center shadow-sm">
                    <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
