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

  // Card 1 height grows from 22% to 100% between 0.02 and 0.32
  const c1Raw = Math.min(1, Math.max(0, (scrollProgress - 0.02) / 0.30));
  const c1Prog = easeOut(c1Raw);
  const h1 = 22 + c1Prog * 78;

  // Card 2 height grows from 22% to 100% between 0.32 and 0.62
  const c2Raw = Math.min(1, Math.max(0, (scrollProgress - 0.32) / 0.30));
  const c2Prog = easeOut(c2Raw);
  const h2 = 22 + c2Prog * 78;

  // Card 3 height grows from 22% to 100% between 0.62 and 0.90
  const c3Raw = Math.min(1, Math.max(0, (scrollProgress - 0.62) / 0.28));
  const c3Prog = easeOut(c3Raw);
  const h3 = 22 + c3Prog * 78;

  // Geometric rolling shape progress across the 3 cards (0.04 to 0.92)
  const ballProg = Math.min(1, Math.max(0, (scrollProgress - 0.04) / 0.88));
  const ballRotation = ballProg * 720;

  return (
    <div className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport: Remains completely pinned while cards reveal upwards */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-6 sm:pt-10 pb-8 sm:pb-10 px-4 sm:px-8 bg-white overflow-hidden">
        
        {/* Top Process Header Bar (Echoing the exact architectural layout of section3.mp4) */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between border-b border-slate-200/60 pb-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-petrol uppercase tracking-wider">
              TREO SYSTEMS ARCHITECTURE
            </span>
          </div>

          <div className="text-center px-4">
            <p className="font-display text-xs sm:text-sm md:text-base font-semibold text-petrol">
              The operational road gets <span className="font-serif italic text-[#E28B6D]">bumpy</span>. We engineer systems that keep you <span className="font-serif italic text-petrol">scaling</span> regardless.
            </p>
          </div>

          <div className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full border border-petrol/20 text-petrol font-serif italic text-xs tracking-wide">
            Sovereign Solutions
          </div>
        </div>

        {/* 3 Peach Cards Container: Anchored to Bottom (items-end), Sharp 90° Corners (rounded-none) */}
        {/* Desktop View (md:flex) */}
        <div className="hidden md:flex w-full max-w-7xl mx-auto flex-1 items-end justify-between gap-5 pt-4 pb-0 relative h-[68vh] lg:h-[73vh]">
          
          {/* Card 01: High-Velocity Storefronts & Apps */}
          <div
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/50 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{ height: `${h1}%` }}
          >
            {/* Inner Fixed Height Container (Anchor bottom-0 so bottom text stays grounded as top reveals upward) */}
            <div className="absolute bottom-0 left-0 right-0 h-[68vh] lg:h-[73vh] flex flex-col justify-between p-6 sm:p-8">
              
              {/* Top: 01 (Revealed when card reaches near full height) */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">01</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">SPEED & CONVERSION</span>
              </div>

              {/* Middle: Dashed Horizon Line + Bumpy Scalloped Wave + Rolling Square */}
              <div className="relative w-full h-28 my-auto flex items-center">
                {/* Horizontal Dashed Line running across */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                
                {/* Scalloped Bumpy Road Wave */}
                <svg className="w-full h-14 stroke-white fill-none" viewBox="0 0 300 56" preserveAspectRatio="none">
                  <path d="M 0 28 Q 25 8 50 28 T 100 28 T 150 28 T 200 28 T 250 28 T 300 28" strokeWidth="2" />
                </svg>

                {/* Rolling Square with Center Dot on Card 1 (When ball is here) */}
                {ballProg <= 0.33 && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-14 h-14 border-2 border-white rounded-none flex items-center justify-center transition-transform duration-75 pointer-events-none"
                    style={{
                      left: `${(ballProg / 0.33) * 75 + 5}%`,
                      transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                    }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text (Always visible at bottom) */}
              <div className="space-y-3 shrink-0">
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
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/50 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{ height: `${h2}%` }}
          >
            {/* Inner Fixed Height Container */}
            <div className="absolute bottom-0 left-0 right-0 h-[68vh] lg:h-[73vh] flex flex-col justify-between p-6 sm:p-8">
              
              {/* Top: 02 */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">02</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">OPERATIONAL OS</span>
              </div>

              {/* Middle: Dashed Horizon Line + Smoothing Wave + Rolling 12-sided Polygon */}
              <div className="relative w-full h-28 my-auto flex items-center">
                {/* Horizontal Dashed Line */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                
                {/* Smoothing Wave */}
                <svg className="w-full h-14 stroke-white fill-none" viewBox="0 0 300 56" preserveAspectRatio="none">
                  <path d="M 0 28 Q 50 18 100 28 T 200 28 T 300 28" strokeWidth="2" />
                </svg>

                {/* Rolling Dodecagon (12-sided) with Center Dot on Card 2 */}
                {ballProg > 0.33 && ballProg <= 0.67 && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-14 h-14 border-2 border-white rounded-[18px] flex items-center justify-center transition-transform duration-75 pointer-events-none"
                    style={{
                      left: `${((ballProg - 0.33) / 0.34) * 75 + 5}%`,
                      transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                    }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-3 shrink-0">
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
            className="flex-1 rounded-none bg-[#FAAA8C] text-petrol border border-[#E28B6D]/50 relative overflow-hidden shadow-sm transition-all duration-75"
            style={{ height: `${h3}%` }}
          >
            {/* Inner Fixed Height Container */}
            <div className="absolute bottom-0 left-0 right-0 h-[68vh] lg:h-[73vh] flex flex-col justify-between p-6 sm:p-8">
              
              {/* Top: 03 */}
              <div className="flex items-center justify-between font-mono shrink-0">
                <span className="font-display font-black text-3xl lg:text-4xl text-petrol">03</span>
                <span className="text-[11px] font-bold text-petrol/80 tracking-wider uppercase">IP SOVEREIGNTY</span>
              </div>

              {/* Middle: Dashed Horizon Line + Perfectly Smooth Flat Line + Perfect Rolling Circle */}
              <div className="relative w-full h-28 my-auto flex items-center">
                {/* Horizontal Dashed Line */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/70 w-full" />
                
                {/* Perfectly Flat Smooth Horizontal Line */}
                <div className="w-full h-0.5 bg-white" />

                {/* Perfect Rolling Circle with Center Dot on Card 3 */}
                {ballProg > 0.67 && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-14 h-14 border-2 border-white rounded-full flex items-center justify-center transition-transform duration-75 pointer-events-none"
                    style={{
                      left: `${Math.min(80, ((ballProg - 0.67) / 0.33) * 75 + 5)}%`,
                      transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                    }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>

              {/* Bottom: Title & Real Strategic Problem/System Text */}
              <div className="space-y-3 shrink-0">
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

        </div>

        {/* Mobile View (< md): Stacked / Responsive Card Display */}
        <div className="md:hidden flex-1 flex flex-col justify-end pb-2 relative">
          {scrollProgress < 0.35 && (
            <div className="w-full h-[62vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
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
            <div className="w-full h-[62vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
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
            <div className="w-full h-[62vh] rounded-none bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between border border-[#E28B6D]/60 shadow-sm animate-fade-in">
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
