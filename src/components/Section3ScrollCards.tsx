import React, { useRef, useState, useEffect } from 'react';

interface Section3ScrollCardsProps {
  onNavigate?: (path: string) => void;
}

export const Section3ScrollCards: React.FC<Section3ScrollCardsProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth ease-out cubic
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  // 1. STAGGERED REVEAL: All cards rise in an overlapping cascading wave
  // Card 1 starts at 0.04, reaches full height at 0.44
  const c1Raw = Math.min(1, Math.max(0, (scrollProgress - 0.04) / 0.40));
  const c1Prog = easeOut(c1Raw);
  const h1 = 20 + c1Prog * 80;

  // Card 2 starts at 0.16 (while Card 1 is ~30% high!), reaches full height at 0.58
  const c2Raw = Math.min(1, Math.max(0, (scrollProgress - 0.16) / 0.42));
  const c2Prog = easeOut(c2Raw);
  const h2 = 20 + c2Prog * 80;

  // Card 3 starts at 0.28 (while Card 2 is ~28% and Card 1 is ~60%!), reaches full height at 0.72
  const c3Raw = Math.min(1, Math.max(0, (scrollProgress - 0.28) / 0.44));
  const c3Prog = easeOut(c3Raw);
  const h3 = 20 + c3Prog * 80;

  // 2. DYNAMIC ROAD BUMPINESS (Synchronized across ALL cards):
  // At first (0.00 -> 0.15): Road is deeply bumpy across all cards.
  // Then (0.15 -> 0.68): Bumps smoothly reduce across ALL cards (Card 1 too!).
  // When rolling shape reaches Card 3 (>= 0.68): Road becomes COMPLETELY STRAIGHT across ALL cards!
  const bumpiness = Math.max(0, Math.min(1, 1 - (scrollProgress - 0.12) / 0.56));

  // Dynamic SVG path for the road across a 300-unit card:
  // Baseline is at vertical center (y=24) of the 48-unit SVG.
  // Peak bump goes up to 24 - 18 * bumpiness.
  // When bumpiness = 0: peak is at 24 (100% straight horizontal line at y=24).
  const peakY = 24 - 18 * bumpiness;
  const wavePath = `M 0 24 Q 37.5 ${peakY} 75 24 Q 112.5 ${peakY} 150 24 Q 187.5 ${peakY} 225 24 Q 262.5 ${peakY} 300 24`;

  // 3. ROLLING SHAPE PROGRESS & ROTATION ACROSS THE ROW (from 4% on Card 1 to 96% on Card 3)
  const ballProg = Math.min(1, Math.max(0, (scrollProgress - 0.05) / 0.88));
  const ballRotation = ballProg * 720;
  const ballLeftPercent = 4 + ballProg * 92;

  // Rotation in radians
  const rad = (ballRotation * Math.PI) / 180;

  // The shape's bottom surface sits directly on top of the road line:
  // Dynamically compute exact distance from center of shape to its bottom contact surface
  let shapeCenterHeight = 28;
  if (ballProg < 0.33) {
    // Square rolling on flat/bumpy surface: bottom corners and edges stay flush on line
    shapeCenterHeight = 28 * (Math.abs(Math.sin(rad)) + Math.abs(Math.cos(rad)));
  } else if (ballProg < 0.67) {
    // 12-sided polygon rolling on surface
    const modAngle = ((ballRotation % 30) - 15) * (Math.PI / 180);
    shapeCenterHeight = 28 / Math.max(0.85, Math.cos(modAngle));
  } else {
    // Circle rolling on surface: constant radius 28px
    shapeCenterHeight = 28;
  }

  // When road has bumps, shape rides up and down with the bumps; flattens out to 0 on straight line
  const bumpOffset = Math.abs(Math.sin(ballProg * Math.PI * 12)) * (10 * bumpiness);

  // Road line is at: 28px (padding) + 148px (text) + 8px (margin) + 24px (svg center) = 208px from bottom
  const shapeCenterY = 208 + shapeCenterHeight + bumpOffset;

  return (
    <div id="systems" ref={containerRef} className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport: Pinned still while cards reveal and road transforms */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-6 sm:pt-8 pb-8 sm:pb-10 px-4 sm:px-8 bg-white overflow-hidden">
        
        {/* Top Header: High-Status Section 3 Title + Senior Brand Positioning */}
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center border-b border-slate-200/60 pb-3 shrink-0 space-y-1">
          <div className="w-full flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              HOW TREO SOLVES THIS
            </span>

            <div className="hidden sm:inline-flex items-center px-3.5 py-1 rounded-full border border-petrol/20 text-petrol font-serif italic text-xs tracking-wide">
              Sovereign Solutions
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-black text-petrol leading-tight text-center">
            We Turn Operational Drag Into an Unfair Advantage
          </h2>

          <p className="font-display text-xs sm:text-sm text-slate-500 text-center max-w-xl">
            The operational road gets <span className="font-serif italic text-[#E28B6D]">bumpy</span>. We engineer systems that keep you <span className="font-serif italic text-petrol font-semibold">scaling</span> regardless.
          </p>
        </div>

        {/* 3 Peach Cards Container: Anchored to Bottom (items-end), Sharp 90° Corners (rounded-none) */}
        {/* Desktop View (md:flex) */}
        <div className="hidden md:flex w-full max-w-7xl mx-auto items-end justify-between gap-5 relative h-[60vh] lg:h-[65vh]">
          
          {/* Card 01: High-Velocity Storefronts & Apps */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{
              height: `${h1}%`,
              maxHeight: `${h1}%`,
            }}
          >
            {/* Inner Fixed Height Container: Pinned to bottom-0 so bottom text is visible from start */}
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              
              {/* Top: 01 */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">01</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">SPEED & CONVERSION</span>
              </div>

              {/* Middle: Lowered Road Line (matches user red line right above headings, NO dotted line) */}
              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                {/* The Road: Dynamically smooths out as scroll progresses */}
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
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
            {/* Inner Fixed Height Container */}
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              
              {/* Top: 02 */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">02</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">OPERATIONAL OS</span>
              </div>

              {/* Middle: Lowered Road Line */}
              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                {/* The Road: Dynamically smooths out */}
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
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

          {/* Card 03: Sovereign Code Architecture */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{
              height: `${h3}%`,
              maxHeight: `${h3}%`,
            }}
          >
            {/* Inner Fixed Height Container */}
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              
              {/* Top: 03 */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">03</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">IP SOVEREIGNTY</span>
              </div>

              {/* Middle: Lowered Road Line */}
              <div className="relative w-full h-12 mt-auto mb-2 flex items-center">
                {/* The Road: Dynamically smooths out to flat line */}
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d={wavePath} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-2 shrink-0 h-[148px] flex flex-col justify-start">
                <h3 className="font-display font-black text-2xl lg:text-3xl text-petrol leading-[1.12]">
                  Sovereign <br />
                  <span className="font-serif italic font-normal text-petrol/90">Code Architecture</span>
                </h3>

                <p className="text-xs lg:text-[13px] text-petrol/90 font-medium leading-relaxed">
                  We rescue fragile agency zombie code through forensic audits, automated testing pipelines, and technical documentation—giving you 100% IP ownership.
                </p>
              </div>

            </div>
          </div>

          {/* SINGLE CONTINUOUS ROLLING OBJECT: Bottom surface sits directly on top of the road line */}
          <div
            className="absolute pointer-events-none z-20 transition-transform duration-75"
            style={{
              bottom: `${shapeCenterY}px`,
              left: `${ballLeftPercent}%`,
              transform: 'translate(-50%, 50%)', // Center-anchored so bottom surface stays locked to the road line
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                transform: `rotate(${ballRotation}deg)`,
                transformOrigin: 'center center',
              }}
            >
              {/* Shape Morph: Square in Card 1 (bumpy), Dodecagon in Card 2 (gentler), Circle in Card 3 (flat) */}
              {ballProg < 0.33 ? (
                // 1. Square on Card 1: Bottom surface & corners roll directly on the road line
                <div className="w-14 h-14 border-2 border-white rounded-none flex items-center justify-center shadow-sm">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />
                </div>
              ) : ballProg < 0.67 ? (
                // 2. 12-sided Polygon on Card 2: Surface rolls on top of the road line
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
                // 3. Perfect Circle on Card 3: Bottom surface rolls directly along the road line
                <div className="w-14 h-14 border-2 border-white rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Mobile View (< md): Stacked / Responsive Card Display */}
        <div className="md:hidden flex-1 flex flex-col justify-end pb-2 relative">
          {scrollProgress < 0.35 && (
            <div className="w-full h-[58vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">01</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">SPEED & CONVERSION</span>
              </div>
              <div className="my-auto py-2">
                <p className="font-display font-black text-2xl leading-tight">
                  High-Velocity <br />
                  <span className="font-serif italic font-normal">Storefronts & Apps</span>
                </p>
              </div>
              <p className="text-xs text-petrol/90 font-medium leading-relaxed">
                Sub-800ms edge-rendered Next.js and 60FPS Flutter apps with 1-click checkout and GEO search indexing.
              </p>
            </div>
          )}

          {scrollProgress >= 0.35 && scrollProgress < 0.70 && (
            <div className="w-full h-[58vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">02</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">OPERATIONAL OS</span>
              </div>
              <div className="my-auto py-2">
                <p className="font-display font-black text-2xl leading-tight">
                  Proprietary <br />
                  <span className="font-serif italic font-normal">Business CRMs</span>
                </p>
              </div>
              <p className="text-xs text-petrol/90 font-medium leading-relaxed">
                Central operating dashboard automating order routing, inventory sync, and client chats with zero per-seat fees.
              </p>
            </div>
          )}

          {scrollProgress >= 0.70 && (
            <div className="w-full h-[58vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">03</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">IP SOVEREIGNTY</span>
              </div>
              <div className="my-auto py-2">
                <p className="font-display font-black text-2xl leading-tight">
                  Sovereign <br />
                  <span className="font-serif italic font-normal">Code Architecture</span>
                </p>
              </div>
              <p className="text-xs text-petrol/90 font-medium leading-relaxed">
                Forensic refactoring, automated testing pipelines, and complete technical docs so you own 100% of your software.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
