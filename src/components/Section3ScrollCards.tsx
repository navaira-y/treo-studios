import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface Section3ScrollCardsProps {
  onNavigate?: (path: string) => void;
}

export const Section3ScrollCards: React.FC<Section3ScrollCardsProps> = ({ onNavigate }) => {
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

  // Card 1 reveals between 0.02 and 0.32
  const card1Progress = Math.min(1, Math.max(0, (scrollProgress - 0.02) / 0.30));
  // Card 2 reveals between 0.32 and 0.62
  const card2Progress = Math.min(1, Math.max(0, (scrollProgress - 0.32) / 0.30));
  // Card 3 reveals between 0.62 and 0.90
  const card3Progress = Math.min(1, Math.max(0, (scrollProgress - 0.62) / 0.28));

  // The cards translate up from 80% down to 0%
  // Easing: ease-out
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  const c1Y = (1 - easeOut(card1Progress)) * 82;
  const c2Y = (1 - easeOut(card2Progress)) * 82;
  const c3Y = (1 - easeOut(card3Progress)) * 82;

  // Geometric rolling circle progress across the cards
  const ballProgress = Math.min(1, Math.max(0, (scrollProgress - 0.05) / 0.85));
  const ballRotation = ballProgress * 720;

  return (
    <div id="systems" ref={containerRef} className="relative w-full h-[320vh] bg-white border-b border-slate-200/80">
      
      {/* Sticky 100vh Viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-8 sm:pt-12 pb-10 sm:pb-12 px-4 sm:px-8 bg-white overflow-hidden">
        
        {/* Top Process Header Bar (Echoing section3.mp4) */}
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between border-b border-slate-200/60 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-petrol uppercase tracking-wider">A</span>
            <span className="text-petrol/40 font-mono text-xs">→</span>
            <span className="font-mono text-xs font-bold text-[#E28B6D] uppercase tracking-wider">B</span>
          </div>

          <div className="text-center px-4">
            <p className="font-display text-sm sm:text-base font-semibold text-petrol">
              The road can get <span className="font-serif italic text-[#E28B6D]">bumpy</span>. We engineer systems that keep you <span className="font-serif italic text-petrol">scaling</span> regardless.
            </p>
          </div>

          <div className="hidden sm:inline-flex items-center px-4 py-1 rounded-full border border-petrol/20 text-petrol font-serif italic text-xs tracking-wide">
            Our Systems
          </div>
        </div>

        {/* Cards Container */}
        {/* Desktop View: 3 Peach Cards side by side rising from bottom to top on scroll */}
        <div className="hidden md:flex w-full max-w-6xl mx-auto flex-1 items-end justify-center gap-6 pt-6 pb-2 relative">
          
          {/* Card 01 */}
          <div
            className="flex-1 h-[68vh] lg:h-[72vh] rounded-3xl bg-[#FAAA8C] text-petrol border border-[#E28B6D]/40 shadow-sm flex flex-col justify-between p-7 lg:p-8 relative overflow-hidden transition-all duration-75"
            style={{
              transform: `translateY(${c1Y}%)`,
              opacity: card1Progress > 0 ? 1 : 0.85,
            }}
          >
            {/* Top Bar inside Card */}
            <div className="flex items-center justify-between font-mono">
              <span className="font-display font-black text-3xl text-petrol">01</span>
              <span className="text-[11px] font-bold text-petrol/70 tracking-wider uppercase">REVENUE ENGINES</span>
            </div>

            {/* Middle Horizon Wave & Wireframe Diagram */}
            <div className="relative w-full h-24 my-auto flex items-center">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/60 w-full" />
              
              {/* Bumpy Wave Path */}
              <svg className="w-full h-12 stroke-white/80 fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                <path d="M 0 24 Q 25 6 50 24 T 100 24 T 150 24 T 200 24 T 250 24 T 300 24" strokeWidth="1.8" />
              </svg>

              {/* Rolling Bumpy Polygon on Card 1 */}
              {ballProgress <= 0.35 && (
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-white rounded-md transition-transform duration-75 pointer-events-none"
                  style={{
                    left: `${(ballProgress / 0.35) * 80}%`,
                    transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                  }}
                />
              )}
            </div>

            {/* Bottom Content */}
            <div className="space-y-3 z-10">
              <h3 className="font-display font-black text-2xl lg:text-[28px] text-petrol leading-[1.14]">
                High-Velocity <br />
                <span className="font-serif italic font-normal text-petrol/90">Storefronts & Apps</span>
              </h3>
              
              <div className="p-3.5 rounded-xl bg-white/35 backdrop-blur-sm border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold text-petrol uppercase tracking-wider">
                  SOLVES: 4S LATENCY & CHECKOUT BLEED
                </p>
                <p className="text-xs text-petrol font-medium leading-relaxed">
                  Sub-800ms edge-rendered Next.js and 60FPS Flutter apps with 1-click checkout and GEO search indexing.
                </p>
              </div>
            </div>
          </div>

          {/* Card 02 */}
          <div
            className="flex-1 h-[68vh] lg:h-[72vh] rounded-3xl bg-[#FAAA8C] text-petrol border border-[#E28B6D]/40 shadow-sm flex flex-col justify-between p-7 lg:p-8 relative overflow-hidden transition-all duration-75"
            style={{
              transform: `translateY(${c2Y}%)`,
              opacity: card2Progress > 0 ? 1 : 0.85,
            }}
          >
            {/* Top Bar inside Card */}
            <div className="flex items-center justify-between font-mono">
              <span className="font-display font-black text-3xl text-petrol">02</span>
              <span className="text-[11px] font-bold text-petrol/70 tracking-wider uppercase">OPERATIONAL OS</span>
            </div>

            {/* Middle Horizon Wave & Smoothing Wireframe */}
            <div className="relative w-full h-24 my-auto flex items-center">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/60 w-full" />
              
              {/* Transitional Smoother Wave */}
              <svg className="w-full h-12 stroke-white/80 fill-none" viewBox="0 0 300 48" preserveAspectRatio="none">
                <path d="M 0 24 Q 50 14 100 24 T 200 24 T 300 24" strokeWidth="1.8" />
              </svg>

              {/* Rolling 12-sided Polygon on Card 2 */}
              {ballProgress > 0.35 && ballProgress <= 0.70 && (
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-11 h-11 border-2 border-white rounded-xl transition-transform duration-75 pointer-events-none flex items-center justify-center"
                  style={{
                    left: `${((ballProgress - 0.35) / 0.35) * 80}%`,
                    transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                  }}
                >
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              )}
            </div>

            {/* Bottom Content */}
            <div className="space-y-3 z-10">
              <h3 className="font-display font-black text-2xl lg:text-[28px] text-petrol leading-[1.14]">
                Proprietary <br />
                <span className="font-serif italic font-normal text-petrol/90">Business CRMs</span>
              </h3>

              <div className="p-3.5 rounded-xl bg-white/35 backdrop-blur-sm border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold text-petrol uppercase tracking-wider">
                  SOLVES: 20+ HRS SPREADSHEET HELL
                </p>
                <p className="text-xs text-petrol font-medium leading-relaxed">
                  Unified operations dashboard automating order routing, inventory sync, and client chats with 0 per-seat fees.
                </p>
              </div>
            </div>
          </div>

          {/* Card 03 */}
          <div
            className="flex-1 h-[68vh] lg:h-[72vh] rounded-3xl bg-[#FAAA8C] text-petrol border border-[#E28B6D]/40 shadow-sm flex flex-col justify-between p-7 lg:p-8 relative overflow-hidden transition-all duration-75"
            style={{
              transform: `translateY(${c3Y}%)`,
              opacity: card3Progress > 0 ? 1 : 0.85,
            }}
          >
            {/* Top Bar inside Card */}
            <div className="flex items-center justify-between font-mono">
              <span className="font-display font-black text-3xl text-petrol">03</span>
              <span className="text-[11px] font-bold text-petrol/70 tracking-wider uppercase">IP SOVEREIGNTY</span>
            </div>

            {/* Middle Horizon Wave & Perfect Rolling Circle */}
            <div className="relative w-full h-24 my-auto flex items-center">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-white/60 w-full" />
              
              {/* Perfectly Smooth Flat Horizon Line */}
              <div className="w-full h-0.5 bg-white/80" />

              {/* Perfect Rolling Smooth Circle on Card 3 */}
              {ballProgress > 0.70 && (
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-11 h-11 border-2 border-white rounded-full transition-transform duration-75 pointer-events-none flex items-center justify-center"
                  style={{
                    left: `${Math.min(84, ((ballProgress - 0.70) / 0.30) * 84)}%`,
                    transform: `translateY(-50%) rotate(${ballRotation}deg)`,
                  }}
                >
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              )}
            </div>

            {/* Bottom Content */}
            <div className="space-y-3 z-10">
              <h3 className="font-display font-black text-2xl lg:text-[28px] text-petrol leading-[1.14]">
                Sovereign <br />
                <span className="font-serif italic font-normal text-petrol/90">Code Architecture</span>
              </h3>

              <div className="p-3.5 rounded-xl bg-white/35 backdrop-blur-sm border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold text-petrol uppercase tracking-wider">
                  SOLVES: FRAGILE AGENCY ZOMBIE CODE
                </p>
                <p className="text-xs text-petrol font-medium leading-relaxed">
                  Forensic refactoring, automated testing pipelines, and complete technical docs so you own 100% of your software.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Mobile View (< md): High-Impact Single Active Card transitioning on scroll */}
        <div className="md:hidden flex-1 flex flex-col justify-center items-center py-4 relative">
          {scrollProgress < 0.35 && (
            <div className="w-full h-[62vh] rounded-2xl bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between shadow-sm border border-[#E28B6D]/40 animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">01</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">REVENUE ENGINES</span>
              </div>
              <div className="my-auto py-4">
                <div className="border-b border-dashed border-white/60 mb-3" />
                <p className="font-display font-black text-2xl leading-tight">
                  High-Velocity <br />
                  <span className="font-serif italic font-normal">Storefronts & Apps</span>
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/35 border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold uppercase">SOLVES: 4S LATENCY BLEED</p>
                <p className="text-xs font-medium">Sub-800ms edge Next.js & Flutter apps with 1-click checkouts.</p>
              </div>
            </div>
          )}

          {scrollProgress >= 0.35 && scrollProgress < 0.70 && (
            <div className="w-full h-[62vh] rounded-2xl bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between shadow-sm border border-[#E28B6D]/40 animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">02</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">OPERATIONAL OS</span>
              </div>
              <div className="my-auto py-4">
                <div className="border-b border-dashed border-white/60 mb-3" />
                <p className="font-display font-black text-2xl leading-tight">
                  Proprietary <br />
                  <span className="font-serif italic font-normal">Business CRMs</span>
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/35 border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold uppercase">SOLVES: SPREADSHEET HELL</p>
                <p className="text-xs font-medium">Unified operations dashboard automating order routing with 0 seat fees.</p>
              </div>
            </div>
          )}

          {scrollProgress >= 0.70 && (
            <div className="w-full h-[62vh] rounded-2xl bg-[#FAAA8C] text-petrol p-6 flex flex-col justify-between shadow-sm border border-[#E28B6D]/40 animate-fade-in">
              <div className="flex items-center justify-between font-mono">
                <span className="font-display font-black text-3xl">03</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">IP SOVEREIGNTY</span>
              </div>
              <div className="my-auto py-4">
                <div className="border-b border-dashed border-white/60 mb-3" />
                <p className="font-display font-black text-2xl leading-tight">
                  Sovereign <br />
                  <span className="font-serif italic font-normal">Code Architecture</span>
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/35 border border-white/40 space-y-1">
                <p className="text-[10px] font-mono font-bold uppercase">SOLVES: ZOMBIE CODE</p>
                <p className="text-xs font-medium">Forensic refactoring & automated testing so you own 100% of your IP.</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
