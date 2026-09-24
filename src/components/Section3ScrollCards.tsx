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

  // Smooth ease-out curve
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  // Card 1 height grows from 24% to 100% between 0.02 and 0.32
  const c1Raw = Math.min(1, Math.max(0, (scrollProgress - 0.02) / 0.30));
  const c1Prog = easeOut(c1Raw);
  const h1 = 24 + c1Prog * 76;

  // Card 2 height grows from 24% to 100% between 0.32 and 0.62
  const c2Raw = Math.min(1, Math.max(0, (scrollProgress - 0.32) / 0.30));
  const c2Prog = easeOut(c2Raw);
  const h2 = 24 + c2Prog * 76;

  // Card 3 height grows from 24% to 100% between 0.62 and 0.90
  const c3Raw = Math.min(1, Math.max(0, (scrollProgress - 0.62) / 0.28));
  const c3Prog = easeOut(c3Raw);
  const h3 = 24 + c3Prog * 76;

  // Geometric rolling shape progress across the entire 3-card width (0.04 to 0.94)
  const ballProg = Math.min(1, Math.max(0, (scrollProgress - 0.04) / 0.90));
  const ballRotation = ballProg * 720;

  // Calculate horizontal position across the entire 3-card row container (from 5% to 95%)
  const ballLeftPercent = 5 + ballProg * 90;

  return (
    <div id="systems" ref={containerRef} className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport: Stays completely pinned while cards reveal upwards */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-6 sm:pt-8 pb-8 sm:pb-10 px-4 sm:px-8 bg-white overflow-hidden">
        
        {/* Top Header Area: Section 3 Title + Senior Brand Positioning */}
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center border-b border-slate-200/60 pb-4 shrink-0 space-y-1">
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
            {/* Inner Fixed Height Container: Pinned to bottom-0 so bottom content is visible first */}
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] lg:h-[65vh] flex flex-col justify-between p-6 sm:p-7">
              
              {/* Top: 01 (Revealed as height reaches 100%) */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">01</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">SPEED & CONVERSION</span>
              </div>

              {/* Middle: Scalloped Bumpy Road Wave */}
              <div className="relative w-full h-24 my-auto flex items-center">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d="M 0 24 Q 25 6 50 24 T 100 24 T 150 24 T 200 24 T 250 24 T 300 24" strokeWidth="2" />
                </svg>
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-2 shrink-0">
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

              {/* Middle: Smoothing Wave */}
              <div className="relative w-full h-24 my-auto flex items-center">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                <svg className="w-full h-12 stroke-white fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                  <path d="M 0 24 Q 50 14 100 24 T 200 24 T 300 24" strokeWidth="2" />
                </svg>
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-2 shrink-0">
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

              {/* Middle: Perfectly Flat Smooth Horizontal Line */}
              <div className="relative w-full h-24 my-auto flex items-center">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                <div className="w-full h-0.5 bg-white" />
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-2 shrink-0">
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

          {/* SINGLE CONTINUOUS ROLLING OBJECT: Spans across the entire row container */}
          <div
            className="absolute pointer-events-none z-20 flex items-center justify-center transition-transform duration-75"
            style={{
              top: '50%',
              left: `${ballLeftPercent}%`,
              transform: `translate(-50%, -50%) rotate(${ballRotation}deg)`,
            }}
          >
            {/* Shape Morph: Square in Card 1, Dodecagon in Card 2, Circle in Card 3 */}
            {ballProg < 0.33 ? (
              // 1. Square on Card 1
              <div className="w-14 h-14 border-2 border-white rounded-none flex items-center justify-center shadow-sm">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            ) : ballProg < 0.67 ? (
              // 2. 12-sided Polygon on Card 2
              <svg className="w-14 h-14 overflow-visible" viewBox="-30 -30 60 60">
                <polygon
                  points="28,0 24.2,14 14,24.2 0,28 -14,24.2 -24.2,14 -28,0 -24.2,-14 -14,-24.2 0,-28 14,-24.2 24.2,-14"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                />
                <circle cx="0" cy="0" r="3" fill="white" />
              </svg>
            ) : (
              // 3. Perfect Circle on Card 3
              <div className="w-14 h-14 border-2 border-white rounded-full flex items-center justify-center shadow-sm">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            )}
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
                <div className="border-b border-dashed border-white/60 mb-2" />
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
                <div className="border-b border-dashed border-white/60 mb-2" />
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
                <div className="border-b border-dashed border-white/60 mb-2" />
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
