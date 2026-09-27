import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles, ExternalLink, ShieldCheck, Smartphone, Monitor, Database, FileCode2, ShoppingBag } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

interface ScreenPreview {
  id: string;
  title: string;
  client: string;
  category: string;
  domain: string;
  aspect: 'desktop' | 'mobile' | 'square';
  theme?: 'dark' | 'light' | 'peach';
  width: number;
  height: number;
  orbitRadiusX: number; // Percentage or pixels multiplier
  orbitRadiusY: number;
  baseAngle: number; // In degrees (0 to 360)
  highlightStat: string;
  uiType: 'storefront' | 'extranet' | 'mobileApp' | 'analytics' | 'dispatch' | 'taxEngine' | 'customPortal' | 'checkout' | 'codeAudit' | 'lims';
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  // Track window size for responsive orbital sizing
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Measure pinned scroll progress: exactly ONE full 360-degree spin across the pinned scroll height
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const normX = (clientX / windowSize.w - 0.5) * 20;
    const normY = (clientY / windowSize.h - 0.5) * 16;
    setMouseOffset({ x: normX, y: normY });
  };

  const isMobile = windowSize.w < 768;

  // 12 Authentic Screen Previews arranged in an elliptical orbit constellation around the center
  const screenPreviews: ScreenPreview[] = [
    {
      id: 'aura-store',
      title: 'Aura Headless Storefront',
      client: 'Aura Fashion & Retail',
      category: 'Headless E-Commerce',
      domain: 'aura-retail.com',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 180 : 250,
      height: isMobile ? 120 : 160,
      orbitRadiusX: isMobile ? 140 : 430,
      orbitRadiusY: isMobile ? 120 : 280,
      baseAngle: 0,
      highlightStat: '0.3s Mobile Speed',
      uiType: 'storefront',
    },
    {
      id: 'apex-vault',
      title: 'Apex Investor Extranet',
      client: 'Apex Capital Holdings',
      category: 'Fintech Portal',
      domain: 'apex-capital.internal',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 175 : 240,
      height: isMobile ? 125 : 165,
      orbitRadiusX: isMobile ? 145 : 440,
      orbitRadiusY: isMobile ? 125 : 290,
      baseAngle: 30,
      highlightStat: 'Encrypted Vault',
      uiType: 'extranet',
    },
    {
      id: 'volt-driver',
      title: 'Volt Fleet Mobile App',
      client: 'Volt Mobility',
      category: 'Native iOS & Android',
      domain: 'volt-mobility.app',
      aspect: 'mobile',
      width: isMobile ? 110 : 140,
      height: isMobile ? 170 : 220,
      orbitRadiusX: isMobile ? 135 : 380,
      orbitRadiusY: isMobile ? 130 : 270,
      baseAngle: 60,
      highlightStat: '60FPS Native Flutter',
      uiType: 'mobileApp',
    },
    {
      id: 'kite-lims',
      title: 'Kite Lab Diagnostics OS',
      client: 'Kite Health',
      category: 'Clinical LIMS CRM',
      domain: 'kite-health.io',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 170 : 230,
      height: isMobile ? 120 : 155,
      orbitRadiusX: isMobile ? 140 : 420,
      orbitRadiusY: isMobile ? 120 : 280,
      baseAngle: 90,
      highlightStat: '3-Min Report Dispatch',
      uiType: 'lims',
    },
    {
      id: 'fbr-tax',
      title: 'Automated FBR Iris Engine',
      client: 'Pakistan Tax Operations',
      category: 'Tax Compliance & POS',
      domain: 'iris.compliance.internal',
      aspect: 'square',
      theme: 'peach',
      width: isMobile ? 140 : 185,
      height: isMobile ? 140 : 185,
      orbitRadiusX: isMobile ? 130 : 360,
      orbitRadiusY: isMobile ? 115 : 240,
      baseAngle: 120,
      highlightStat: '100% Tax Auto-Filed',
      uiType: 'taxEngine',
    },
    {
      id: 'nisa-global',
      title: 'Nisa Cross-Border Store',
      client: 'Nisa Artisans Global',
      category: 'Multi-Currency Commerce',
      domain: 'nisa-artisans.com',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 180 : 250,
      height: isMobile ? 120 : 160,
      orbitRadiusX: isMobile ? 140 : 440,
      orbitRadiusY: isMobile ? 125 : 290,
      baseAngle: 150,
      highlightStat: '3.2x Global Sales',
      uiType: 'storefront',
    },
    {
      id: 'warehouse-crm',
      title: 'Omnichannel Dispatch CRM',
      client: 'Aura Retail Group',
      category: 'Internal Logistics CRM',
      domain: 'dispatch.aura.internal',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 175 : 240,
      height: isMobile ? 125 : 165,
      orbitRadiusX: isMobile ? 145 : 430,
      orbitRadiusY: isMobile ? 120 : 280,
      baseAngle: 180,
      highlightStat: '0 Sync Latency',
      uiType: 'dispatch',
    },
    {
      id: 'secp-governance',
      title: 'SECP Statutory Return Vault',
      client: 'Apex Corporate Advisory',
      category: 'SECP Form 29 & A',
      domain: 'secp.vault.internal',
      aspect: 'square',
      theme: 'peach',
      width: isMobile ? 140 : 185,
      height: isMobile ? 140 : 185,
      orbitRadiusX: isMobile ? 135 : 370,
      orbitRadiusY: isMobile ? 115 : 250,
      baseAngle: 210,
      highlightStat: 'Zero Audit Risk',
      uiType: 'customPortal',
    },
    {
      id: 'volt-telematics',
      title: 'Fleet Telematics Dashboard',
      client: 'Volt Operations',
      category: 'Real-time Map Dispatch',
      domain: 'fleet.volt-mobility.app',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 180 : 250,
      height: isMobile ? 120 : 160,
      orbitRadiusX: isMobile ? 140 : 440,
      orbitRadiusY: isMobile ? 125 : 290,
      baseAngle: 240,
      highlightStat: '180,000+ Completed Rides',
      uiType: 'dispatch',
    },
    {
      id: 'edge-checkout',
      title: 'High-Conversion Checkout Flow',
      client: 'Nisa Global Store',
      category: 'Edge Checkout API',
      domain: 'checkout.nisa.com',
      aspect: 'mobile',
      width: isMobile ? 110 : 140,
      height: isMobile ? 170 : 220,
      orbitRadiusX: isMobile ? 130 : 390,
      orbitRadiusY: isMobile ? 125 : 260,
      baseAngle: 270,
      highlightStat: '+54% Checkout Rate',
      uiType: 'checkout',
    },
    {
      id: 'revenue-os',
      title: 'Executive Revenue OS',
      client: 'Treo Partner Suite',
      category: 'Analytics Dashboard',
      domain: 'analytics.treo.internal',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 175 : 240,
      height: isMobile ? 125 : 165,
      orbitRadiusX: isMobile ? 140 : 430,
      orbitRadiusY: isMobile ? 120 : 280,
      baseAngle: 300,
      highlightStat: 'Clean Database Models',
      uiType: 'analytics',
    },
    {
      id: 'code-audit',
      title: 'Clean Code Pipeline & Testing',
      client: 'Kite Healthcare Group',
      category: 'Automated CI/CD',
      domain: 'pipeline.kite.io',
      aspect: 'square',
      theme: 'light',
      width: isMobile ? 140 : 190,
      height: isMobile ? 135 : 180,
      orbitRadiusX: isMobile ? 135 : 360,
      orbitRadiusY: isMobile ? 115 : 240,
      baseAngle: 330,
      highlightStat: '100% Code Ownership',
      uiType: 'codeAudit',
    },
  ];

  // Exactly ONE full 360-degree spin across the scroll progression
  const spinAngle = scrollProgress * 360;

  // Active central project index (changes smoothly as the wheel spins)
  const centralProjectIdx = Math.floor(scrollProgress * 5) % 5;
  const centralProject = screenPreviews[centralProjectIdx];

  const handlePreviewClick = (item: ScreenPreview) => {
    sounds.playClick();
    // Modal popup trigger ready for expansion
  };

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol">
      
      {/* 1. HERO TITLE HEADER */}
      <section className="pt-28 sm:pt-36 pb-8 sm:pb-12 max-w-6xl mx-auto px-4 sm:px-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAAA8C]/15 border border-[#FAAA8C]/40 text-[#E28B6D] font-mono text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PRODUCTION SYSTEMS & SCREEN PREVIEWS</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-petrol tracking-tight leading-[1.08]">
          Software & Systems <br className="hidden sm:inline" />
          <span className="text-[#E28B6D]">We've Engineered</span>.
        </h1>

        <p className="text-slate-600 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
          Scroll through live system previews across our client engagements. Custom web applications, mobile platforms, internal business CRMs, and automated Pakistan tax e-filing.
        </p>

        <div className="pt-2 flex items-center justify-center gap-2 font-mono text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Scroll down to spin through screen previews</span>
        </div>
      </section>

      {/* 2. THE ORBITAL ROTATING CONSTELATION (MATCHING project section.mp4) */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[320vh] bg-white border-b border-slate-200 overflow-visible"
      >
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-6 px-4 sm:px-8 overflow-hidden select-none bg-white">
          
          {/* Top Status Bar: Matching project section.mp4 clean minimalistic header */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between z-30 shrink-0">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="font-bold text-petrol uppercase">SCREEN PREVIEWS</span>
              <span className="text-slate-300">•</span>
              <span className="text-[#E28B6D] font-bold">12 ACTIVE SYSTEMS</span>
            </div>

            {/* Spin Progress Bar */}
            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <span className="hidden sm:inline text-[11px] text-slate-400">ONE FULL SPIN:</span>
              <div className="w-24 sm:w-36 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-petrol transition-all duration-75"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span className="font-bold text-petrol">{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>

          {/* Central Orbital Stage: All preview cards rotate in an orbit around the center */}
          <div className="flex-1 w-full relative flex items-center justify-center">
            
            {/* Center Focal Card: Prominent screen preview in the center of the orbital ring */}
            <div
              onClick={() => handlePreviewClick(centralProject)}
              className="absolute z-20 rounded-2xl bg-white border-2 border-slate-200 shadow-2xl overflow-hidden cursor-pointer hover:border-peach transition-all group"
              style={{
                width: isMobile ? '230px' : '330px',
                height: isMobile ? '160px' : '220px',
                transform: `translate(-50%, -50%) translate(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.4}px)`,
                left: '50%',
                top: '50%',
                transition: 'transform 0.1s ease-out, box-shadow 0.2s',
              }}
            >
              {/* Chrome bar */}
              <div className="h-7 bg-[#F1F5F9] border-b border-slate-200 px-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-600 font-semibold">{centralProject.domain}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Preview Body */}
              <div className="p-4 flex flex-col justify-between h-[calc(100%-28px)] bg-gradient-to-b from-white to-[#F8FAFC]">
                <div>
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-[10px] font-mono font-bold text-[#E28B6D] uppercase">{centralProject.category}</span>
                    <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{centralProject.highlightStat}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-petrol leading-tight mt-1">{centralProject.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{centralProject.client}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">Click to view details</span>
                  <div className="w-6 h-6 rounded-full bg-[#FAAA8C]/20 flex items-center justify-center text-[#E28B6D] group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Orbiting Constellation of Screen Previews: Exactly matching project section.mp4 motion */}
            {screenPreviews.map((item) => {
              // Current orbital angle: baseAngle + spinAngle
              const currentAngleRad = ((item.baseAngle + spinAngle) * Math.PI) / 180;
              const posX = Math.cos(currentAngleRad) * item.orbitRadiusX + mouseOffset.x;
              const posY = Math.sin(currentAngleRad) * item.orbitRadiusY + mouseOffset.y;

              const isHovered = hoveredId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => handlePreviewClick(item)}
                  onMouseEnter={() => {
                    sounds.playHover();
                    setHoveredId(item.id);
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`absolute rounded-xl overflow-hidden cursor-pointer transition-all duration-75 select-none ${
                    item.theme === 'dark'
                      ? 'bg-[#012833] text-white border border-slate-800'
                      : item.theme === 'peach'
                      ? 'bg-[#FAAA8C] text-petrol border border-[#E28B6D]/60'
                      : 'bg-white text-slate-900 border border-slate-200'
                  } ${
                    isHovered
                      ? 'z-40 scale-110 shadow-2xl ring-2 ring-peach'
                      : 'z-10 shadow-md hover:shadow-xl'
                  }`}
                  style={{
                    width: `${item.width}px`,
                    height: `${item.height}px`,
                    left: `calc(50% + ${posX}px)`,
                    top: `calc(50% + ${posY}px)`,
                    transform: 'translate(-50%, -50%)',
                    willChange: 'left, top',
                  }}
                >
                  {/* Miniature Browser / App Chrome Bar */}
                  <div
                    className={`h-6 px-2.5 flex items-center justify-between text-[9px] font-mono shrink-0 border-b ${
                      item.theme === 'dark'
                        ? 'bg-[#001D24] border-slate-800/80 text-slate-400'
                        : item.theme === 'peach'
                        ? 'bg-[#F29F80] border-[#E28B6D]/60 text-petrol font-semibold'
                        : 'bg-[#F1F5F9] border-slate-200 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="truncate max-w-[110px]">{item.domain}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>

                  {/* UI Screen Content Mockup */}
                  <div className="p-2.5 h-[calc(100%-24px)] flex flex-col justify-between text-left overflow-hidden">
                    
                    {/* Header info inside screen */}
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] font-mono font-bold uppercase tracking-wider opacity-75">
                          {item.category}
                        </span>
                        <span
                          className={`text-[8px] font-mono font-bold px-1 py-0.2 rounded ${
                            item.theme === 'dark'
                              ? 'bg-peach/20 text-peach'
                              : item.theme === 'peach'
                              ? 'bg-petrol text-white'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {item.highlightStat}
                        </span>
                      </div>

                      <h5 className="font-display font-bold text-xs truncate leading-snug">
                        {item.title}
                      </h5>
                    </div>

                    {/* Visual UI Graphics per Screen Type */}
                    <div
                      className={`p-1.5 rounded-lg border my-auto ${
                        item.theme === 'dark'
                          ? 'bg-white/5 border-white/10'
                          : item.theme === 'peach'
                          ? 'bg-white/20 border-white/20'
                          : 'bg-[#F8FAFC] border-slate-100'
                      }`}
                    >
                      {item.uiType === 'mobileApp' ? (
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-peach shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-2/3" />
                          </div>
                        </div>
                      ) : item.uiType === 'storefront' ? (
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-[#E28B6D] shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-3/4" />
                          </div>
                        </div>
                      ) : item.uiType === 'taxEngine' || item.uiType === 'customPortal' ? (
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-petrol shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-40 rounded w-full" />
                            <div className="h-1 bg-current opacity-25 rounded w-1/2" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-petrol shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-4/5" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Client footer pill */}
                    <div className="flex items-center justify-between text-[8px] font-mono opacity-80 pt-1 border-t border-current/10">
                      <span className="truncate max-w-[120px]">{item.client}</span>
                      <ArrowUpRight className="w-2.5 h-2.5 shrink-0" />
                    </div>

                  </div>
                </div>
              );
            })}

          </div>

          {/* Bottom Controls / Instruction: Matches project section.mp4 minimal aesthetic */}
          <div className="w-full max-w-4xl mx-auto z-30 shrink-0 text-center pb-2">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-md font-mono text-xs text-slate-600">
              <span className="w-2 h-2 rounded-full bg-[#E28B6D]" />
              <span>Scroll down to complete 360° rotation • Click any screen preview to inspect</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. CALL TO ACTION SECTION: "HAVE A PROJECT IN MIND? LET'S TALK" */}
      <section className="py-24 bg-[#014E62] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-peach/30 text-peach font-mono text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>DIRECT FOUNDER COMMUNICATION</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            Have a project in mind? Let's talk.
          </h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Whether you need a custom web application, an internal CRM to clean up operations, or corporate SECP & FBR tax e-filing in Pakistan—we respond within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="https://wa.me/?text=Hi%20Treo%20Studios,%20I'd%20like%20to%20discuss%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white tracking-wide flex items-center gap-2 transition-all"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-peach" />
            </a>
          </div>

          <div className="pt-6 font-mono text-xs text-slate-300 flex flex-wrap justify-center gap-6">
            <span>Direct SLA: Reply within 24 Hours</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span>Zero Junior Outsourcing</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span>100% Client Code Ownership</span>
          </div>
        </div>
      </section>

    </div>
  );
};
