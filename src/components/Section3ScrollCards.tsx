import React, { useRef, useState, useEffect } from 'react';

interface Section3ScrollCardsProps {
  onNavigate?: (path: string) => void;
}

export const Section3ScrollCards: React.FC<Section3ScrollCardsProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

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

  // Smooth ease-out cubic
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  // 1. DESKTOP STAGGERED REVEAL: All cards rise in an overlapping cascading wave
  const c1Raw = Math.min(1, Math.max(0, (scrollProgress - 0.04) / 0.40));
  const c1Prog = easeOut(c1Raw);
  const h1 = 20 + c1Prog * 80;

  const c2Raw = Math.min(1, Math.max(0, (scrollProgress - 0.16) / 0.42));
  const c2Prog = easeOut(c2Raw);
  const h2 = 20 + c2Prog * 80;

  const c3Raw = Math.min(1, Math.max(0, (scrollProgress - 0.28) / 0.44));
  const c3Prog = easeOut(c3Raw);
  const h3 = 20 + c3Prog * 80;

  // 2. DYNAMIC ROAD BUMPINESS (Synchronized across ALL cards):
  // At first (0.00 -> 0.12): Road is bumpy across all cards.
  // Then (0.12 -> 0.68): Bumps smoothly reduce across ALL cards.
  // When rolling shape reaches Card 3 (>= 0.68): Road becomes COMPLETELY STRAIGHT across ALL cards!
  const bumpiness = Math.max(0, Math.min(1, 1 - (scrollProgress - 0.12) / 0.56));

  // Dynamic SVG path for the road across a 300-unit card:
  const peakY = 24 - 18 * bumpiness;
  const wavePath = `M 0 24 Q 37.5 ${peakY} 75 24 Q 112.5 ${peakY} 150 24 Q 187.5 ${peakY} 225 24 Q 262.5 ${peakY} 300 24`;

  // Mobile Road SVG path (scaled to 40-unit height)
  const mobilePeakY = 20 - 15 * bumpiness;
  const mobileWavePath = `M 0 20 Q 37.5 ${mobilePeakY} 75 20 Q 112.5 ${mobilePeakY} 150 20 Q 187.5 ${mobilePeakY} 225 20 Q 262.5 ${mobilePeakY} 300 20`;

  // 3. ROLLING SHAPE PROGRESS & ROTATION ACROSS THE ROW (from Card 1 to Card 3)
  const ballProg = Math.min(1, Math.max(0, (scrollProgress - 0.05) / 0.88));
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
  const desktopShapeCenterY = 208 + desktopShapeCenterHeight + desktopBumpOffset;
  const desktopBallLeftPercent = 4 + ballProg * 92;

  // Mobile Shape Geometry (44px shape):
  let mobileShapeCenterHeight = 22;
  if (ballProg < 0.33) {
    mobileShapeCenterHeight = 22 * (Math.abs(Math.sin(rad)) + Math.abs(Math.cos(rad)));
  } else if (ballProg < 0.67) {
    const modAngle = ((ballRotation % 30) - 15) * (Math.PI / 180);
    mobileShapeCenterHeight = 22 / Math.max(0.85, Math.cos(modAngle));
  } else {
    mobileShapeCenterHeight = 22;
  }

  const mobileBumpOffset = Math.abs(Math.sin(ballProg * Math.PI * 12)) * (7 * bumpiness);
  const mobileShapeCenterY = 183 + mobileShapeCenterHeight + mobileBumpOffset;

  // Mobile Horizontal Track Calculations:
  const mobileCardWidth = Math.min(320, Math.max(280, windowWidth - 64));
  const mobileGap = 16;
  const mobileTrackWidth = 3 * mobileCardWidth + 2 * mobileGap;
  const mobileViewportWidth = Math.max(300, windowWidth - 32);
  const mobileMaxTranslateX = Math.max(0, mobileTrackWidth - mobileViewportWidth);
  const mobileTranslateX = scrollProgress * mobileMaxTranslateX;
  const mobileBallX = (mobileCardWidth * 0.12) + ballProg * (mobileTrackWidth - mobileCardWidth * 0.24);

  return (
    <div id="systems" ref={containerRef} className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport: Pinned still while cards reveal and road transforms */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-6 sm:pt-8 pb-6 sm:pb-10 px-4 sm:px-8 bg-white overflow-hidden">
        
        {/* Top Header: Section 3 Title + Clear Studio Positioning */}
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center border-b border-slate-200/60 pb-3 shrink-0 space-y-1">
          <div className="w-full flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              HOW TREO SOLVES THIS
            </span>

            <div className="hidden sm:inline-flex items-center px-3.5 py-1 rounded-full border border-petrol/20 text-petrol font-serif italic text-xs tracking-wide">
              Our Core Systems
            </div>
          </div>

          <h2 className="font-display text-xl sm:text-3xl lg:text-[34px] font-black text-petrol leading-tight text-center">
            How We Solve These Bottlenecks
          </h2>

          <p className="font-display text-xs sm:text-sm text-slate-500 text-center max-w-xl">
            We replace slow, fragile tools with custom software built for <span className="font-serif italic text-petrol font-semibold">speed</span>, <span className="font-serif italic text-[#E28B6D]">clean data</span>, and reliability.
          </p>
        </div>

        {/* ----------------- DESKTOP VIEW (md:flex) ----------------- */}
        <div className="hidden md:flex w-full max-w-7xl mx-auto items-end justify-between gap-5 relative h-[60vh] lg:h-[65vh]">
          
          {/* Card 01: High-Velocity Storefronts & Apps */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{
              height: `${h1}%`,
              maxHeight: `${h1}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">01</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">SPEED & CONVERSION</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-black text-2xl lg:text-3xl text-petrol leading-[1.12]">
                  High-Velocity <br />
                  <span className="font-serif italic font-normal text-petrol/90">Storefronts & Apps</span>
                </h3>
                
                <p className="text-xs lg:text-[13px] text-petrol/90 font-medium leading-relaxed">
                  We eliminate 4-second latency bleeds and checkout drop-off with sub-800ms edge-rendered Next.js platforms and 60FPS Flutter mobile apps.
                </p>
              </div>
            </div>
          </div>

          {/* Card 02: Proprietary Business CRMs */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{
              height: `${h2}%`,
              maxHeight: `${h2}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">02</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">OPERATIONAL OS</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-black text-2xl lg:text-3xl text-petrol leading-[1.12]">
                  Proprietary <br />
                  <span className="font-serif italic font-normal text-petrol/90">Business CRMs</span>
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-medium leading-relaxed">
                  We replace 20+ hours of weekly spreadsheet and WhatsApp busywork with a central operating dashboard automating order routing with zero per-seat fees.
                </p>
              </div>
            </div>
          </div>

          {/* Card 03: Clean Architecture & Full IP Ownership */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{
              height: `${h3}%`,
              maxHeight: `${h3}%`,
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">03</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">CLEAN CODE & IP</span>
              </div>

              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-black text-2xl lg:text-3xl text-petrol leading-[1.12]">
                  Clean Architecture <br />
                  <span className="font-serif italic font-normal text-petrol/90">& Full IP Ownership</span>
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-medium leading-relaxed">
                  We audit and refactor fragile codebases with automated testing pipelines and complete documentation—giving you 100% ownership of your software.
                </p>
              </div>
            </div>
          </div>

          {/* DESKTOP ROLLING OBJECT */}
          <div
            className="absolute pointer-events-none z-20 transition-transform duration-75"
            style={{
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
                <div className="w-14 h-14 border-2 border-white rounded-none flex items-center justify-center shadow-sm">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />
                </div>
              ) : ballProg < 0.67 ? (
                <div className="w-14 h-14 relative flex items-center justify-center">
                  <svg className="w-14 h-14 overflow-visible" viewBox="-30 -30 60 60">
                    <polygon
                      points="26,0 22.5,13 13,22.5 0,26 -13,22.5 -22.5,13 -26,0 -22.5,-13 -13,-22.5 0,-26 13,-22.5 22.5,-13"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.2"
                    />
                  </svg>
                  <div className="absolute w-2.5 h-2.5 bg-white rounded-full shadow-sm" />
                </div>
              ) : (
                <div className="w-14 h-14 border-2 border-white rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ----------------- MOBILE VIEW (< md): HORIZONTAL SCROLL TRACK WITH ROAD & ROLLING ROCK ----------------- */}
        <div className="md:hidden w-full relative h-[56vh] flex items-end overflow-hidden pb-1">
          {/* Horizontal Track sliding with scroll progress */}
          <div
            className="flex items-end gap-4 relative will-change-transform"
            style={{
              width: `${mobileTrackWidth}px`,
              transform: `translateX(-${mobileTranslateX}px)`,
              transition: 'transform 0.05s linear',
            }}
          >
            {/* Mobile Card 01 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-5 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: '52vh',
                maxHeight: '440px',
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-2xl text-petrol">01</span>
                <span className="text-[10px] font-bold text-petrol/80 tracking-wider uppercase">SPEED & CONVERSION</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-10 mt-auto mb-2 flex items-center">
                <svg className="w-full h-10 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1.5 shrink-0 h-[135px] flex flex-col justify-start">
                <h3 className="font-display font-black text-xl text-petrol leading-[1.12]">
                  High-Velocity <br />
                  <span className="font-serif italic font-normal text-petrol/90">Storefronts & Apps</span>
                </h3>
                <p className="text-[11px] text-petrol/90 font-medium leading-relaxed">
                  Sub-800ms edge-rendered Next.js and 60FPS Flutter apps with 1-click checkout and zero latency bleeds.
                </p>
              </div>
            </div>

            {/* Mobile Card 02 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-5 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: '52vh',
                maxHeight: '440px',
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-2xl text-petrol">02</span>
                <span className="text-[10px] font-bold text-petrol/80 tracking-wider uppercase">OPERATIONAL OS</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-10 mt-auto mb-2 flex items-center">
                <svg className="w-full h-10 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1.5 shrink-0 h-[135px] flex flex-col justify-start">
                <h3 className="font-display font-black text-xl text-petrol leading-[1.12]">
                  Proprietary <br />
                  <span className="font-serif italic font-normal text-petrol/90">Business CRMs</span>
                </h3>
                <p className="text-[11px] text-petrol/90 font-medium leading-relaxed">
                  Central operating dashboard automating order routing, inventory sync, and client chats with zero per-seat fees.
                </p>
              </div>
            </div>

            {/* Mobile Card 03 */}
            <div
              className="rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative flex flex-col justify-between p-5 shadow-sm shrink-0"
              style={{
                width: `${mobileCardWidth}px`,
                height: '52vh',
                maxHeight: '440px',
              }}
            >
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-2xl text-petrol">03</span>
                <span className="text-[10px] font-bold text-petrol/80 tracking-wider uppercase">CLEAN CODE & IP</span>
              </div>

              {/* Road SVG */}
              <div className="relative w-full h-10 mt-auto mb-2 flex items-center">
                <svg className="w-full h-10 stroke-white fill-none" viewBox="0 0 300 40" preserveAspectRatio="none">
                  <path d={mobileWavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="space-y-1.5 shrink-0 h-[135px] flex flex-col justify-start">
                <h3 className="font-display font-black text-xl text-petrol leading-[1.12]">
                  Clean Architecture <br />
                  <span className="font-serif italic font-normal text-petrol/90">& Full IP Ownership</span>
                </h3>
                <p className="text-[11px] text-petrol/90 font-medium leading-relaxed">
                  Automated testing pipelines, clear documentation, and full code handoff so you own 100% of your software.
                </p>
              </div>
            </div>

            {/* MOBILE ROLLING OBJECT: Rolls inside the moving track, remaining in direct viewport sight */}
            <div
              className="absolute pointer-events-none z-20"
              style={{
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
                  <div className="w-11 h-11 border-2 border-white rounded-none flex items-center justify-center shadow-sm">
                    <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                  </div>
                ) : ballProg < 0.67 ? (
                  // 12-sided Polygon on Card 2
                  <div className="w-11 h-11 relative flex items-center justify-center">
                    <svg className="w-11 h-11 overflow-visible" viewBox="-30 -30 60 60">
                      <polygon
                        points="26,0 22.5,13 13,22.5 0,26 -13,22.5 -22.5,13 -26,0 -22.5,-13 -13,-22.5 0,-26 13,-22.5 22.5,-13"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.2"
                      />
                    </svg>
                    <div className="absolute w-2 h-2 bg-white rounded-full shadow-sm" />
                  </div>
                ) : (
                  // Circle on Card 3
                  <div className="w-11 h-11 border-2 border-white rounded-full flex items-center justify-center shadow-sm">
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
