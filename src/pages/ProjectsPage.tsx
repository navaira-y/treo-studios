import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/sound';
import {
  AceltMobileScreen,
  AceltSupervisorScreen,
  VantageRevenueScreen,
  TalentPulseScreen,
  BeanPointDemandScreen,
  MedixPharmacyScreen,
  PropValValuationScreen,
  EndoScanClinicalScreen,
} from '../components/ProjectScreens';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export interface ProjectSystem {
  id: string;
  num: string;
  title: string;
  client: string;
  category: string;
  domain: string;
  aspect: 'desktop' | 'mobile' | 'square';
  theme: 'dark' | 'light' | 'peach';
  width: number;
  height: number;
  baseAngle: number; // 0 to 360
  orbitRadiusX: number;
  orbitRadiusY: number;
  highlightStat: string;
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    // Mild parallax offset
    const normX = (clientX / windowSize.w - 0.5) * 14;
    const normY = (clientY / windowSize.h - 0.5) * 10;
    setMouseOffset({ x: normX, y: normY });
  };

  const isMobile = windowSize.w < 768;

  // 8 High-End Industry Projects calibrated to orbit comfortably without cutting off at top or bottom
  // orbitRadiusX: 330px, orbitRadiusY: 155px (Desktop)
  // orbitRadiusX: 125px, orbitRadiusY: 90px (Mobile)
  const projects: ProjectSystem[] = [
    {
      id: 'acelt-app',
      num: '01',
      title: 'Acelt Adaptive Learning & Examination OS',
      client: 'Academic Certification & EdTech Board',
      category: 'Cross-Platform Mobile Suite',
      domain: 'acelt.app',
      aspect: 'mobile',
      theme: 'light',
      width: isMobile ? 120 : 160,
      height: isMobile ? 140 : 185,
      baseAngle: 0,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '10,000+ Completed Exams',
    },
    {
      id: 'acelt-admin',
      num: '02',
      title: 'Acelt Central Operations & Supervisor Suite',
      client: 'Academic Operations & Examination Supervisors',
      category: 'Administrative Operations CRM',
      domain: 'admin.acelt.app',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 150 : 225,
      height: isMobile ? 105 : 142,
      baseAngle: 45,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: 'Real-Time Session Monitoring',
    },
    {
      id: 'vantage-sales',
      num: '03',
      title: 'Vantage Commercial Revenue Intelligence OS',
      client: 'Multi-Region B2B & Wholesale Enterprise',
      category: 'Revenue & Sales Analytics',
      domain: 'vantage.analytics.io',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 150 : 225,
      height: isMobile ? 105 : 142,
      baseAngle: 90,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '+32% Forecast Accuracy',
    },
    {
      id: 'talentpulse-hr',
      num: '04',
      title: 'TalentPulse Enterprise Workforce Analytics',
      client: 'Scaling Technology Enterprise (500+ Staff)',
      category: 'Workforce Intelligence OS',
      domain: 'talentpulse.internal',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 150 : 225,
      height: isMobile ? 105 : 142,
      baseAngle: 135,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '18% Attrition Reduction',
    },
    {
      id: 'beanpoint-demand',
      num: '05',
      title: 'BeanPoint Retail Demand & Yield Engine',
      client: 'Multi-Unit Specialty Retail & F&B Chain',
      category: 'Demand Forecasting & Yield',
      domain: 'beanpoint.operations.internal',
      aspect: 'square',
      theme: 'peach',
      width: isMobile ? 140 : 180,
      height: isMobile ? 115 : 145,
      baseAngle: 180,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '14% Waste Reduction',
    },
    {
      id: 'medix-pharmacy',
      num: '06',
      title: 'Medix Dispensary Management & Batch Ledger',
      client: 'Clinical Dispensary & Retail Pharmacy Group',
      category: 'Healthcare Operations OS',
      domain: 'medix.health.internal',
      aspect: 'desktop',
      theme: 'light',
      width: isMobile ? 150 : 225,
      height: isMobile ? 105 : 142,
      baseAngle: 225,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: 'Zero Expiration Waste',
    },
    {
      id: 'propval-engine',
      num: '07',
      title: 'PropVal Automated Valuation & Real Estate Analytics',
      client: 'Property Asset Fund & Underwriters',
      category: 'Algorithmic Valuation Model',
      domain: 'propval.analytics.io',
      aspect: 'desktop',
      theme: 'dark',
      width: isMobile ? 150 : 225,
      height: isMobile ? 105 : 142,
      baseAngle: 270,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '<3.8% Valuation MAPE',
    },
    {
      id: 'endoscan-clinical',
      num: '08',
      title: 'EndoScan Clinical Diagnostic Decision Platform',
      client: 'Pathology Network & Diagnostic Labs',
      category: 'Diagnostic Decision Support',
      domain: 'endoscan.diagnostics.io',
      aspect: 'square',
      theme: 'peach',
      width: isMobile ? 140 : 180,
      height: isMobile ? 115 : 145,
      baseAngle: 315,
      orbitRadiusX: isMobile ? 125 : 330,
      orbitRadiusY: isMobile ? 90 : 155,
      highlightStat: '98.4% Classification Recall',
    },
  ];

  // Exactly ONE full 360-degree spin across the scroll progression
  const spinAngle = scrollProgress * 360;

  // Direct navigation to dedicated page - NO POP UP
  const handlePreviewClick = (item: ProjectSystem) => {
    sounds.playClick();
    onNavigate(`/project/${item.id}`);
  };

  // Helper to render distinct UI dashboard per project
  const renderProjectDashboard = (id: string, mini: boolean) => {
    switch (id) {
      case 'acelt-app':
        return <AceltMobileScreen mini={mini} />;
      case 'acelt-admin':
        return <AceltSupervisorScreen mini={mini} />;
      case 'vantage-sales':
        return <VantageRevenueScreen mini={mini} />;
      case 'talentpulse-hr':
        return <TalentPulseScreen mini={mini} />;
      case 'beanpoint-demand':
        return <BeanPointDemandScreen mini={mini} />;
      case 'medix-pharmacy':
        return <MedixPharmacyScreen mini={mini} />;
      case 'propval-engine':
        return <PropValValuationScreen mini={mini} />;
      case 'endoscan-clinical':
        return <EndoScanClinicalScreen mini={mini} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol">
      
      {/* 1. HERO TITLE HEADER */}
      <section className="pt-32 sm:pt-40 pb-8 sm:pb-12 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
        <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
          Production Systems Portfolio
        </span>

        <h1 className="font-display font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-petrol tracking-tight leading-[1.08]">
          Software & systems engineered <br className="hidden sm:inline" />
          for <span className="italic text-[#E28B6D]">real operational speed</span>.
        </h1>

        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
          Custom web applications, cross-platform mobile products, internal operational CRMs, and predictive data systems.
        </p>

        <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-mono text-petrol font-semibold">
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
            8 Production Architectures
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
            Scroll 360° to Rotate
          </span>
          <span className="px-3 py-1 rounded-full bg-peach/20 border border-peach text-petrol font-bold">
            Click Any Project to Open Dedicated Workflow Page
          </span>
        </div>
      </section>

      {/* 2. THE ORBITAL ROTATING CONSTELLATION (MATCHING project section.mp4) */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[320vh] bg-white border-b border-slate-200 overflow-visible"
      >
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-5 px-4 sm:px-8 overflow-hidden select-none bg-white">
          
          {/* Subtle Top Bar: Minimal and clean */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between z-30 shrink-0 px-2 font-mono">
            <span className="text-xs font-bold text-petrol tracking-wide">
              SYSTEM CONSTELLATION ARCHIVE
            </span>
            <span className="text-xs text-slate-400">
              2024 — 2026
            </span>
          </div>

          {/* Central Orbital Stage: Preview cards rotate in an orbit around the open center */}
          <div className="flex-1 w-full relative flex items-center justify-center">
            
            {/* Center Callout Indicator */}
            <div className="absolute z-0 pointer-events-none text-center space-y-1 opacity-60">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                ACTIVE CONSTELLATION
              </span>
              <div className="text-xs font-mono text-petrol font-bold">
                8 PRODUCTION SYSTEMS
              </div>
            </div>

            {/* Orbiting Constellation of 8 Screen Previews */}
            {projects.map((item) => {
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
                      ? 'z-40 scale-105 shadow-2xl ring-2 ring-peach'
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
                    className={`h-5 px-2 flex items-center justify-between text-[8px] font-mono shrink-0 border-b ${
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
                    <span className="truncate max-w-[100px]">{item.domain}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>

                  {/* Render Distinct Real Dashboard / UI Screen */}
                  <div className="w-full h-[calc(100%-20px)] overflow-hidden">
                    {renderProjectDashboard(item.id, true)}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Bottom subtle indicator */}
          <div className="w-full max-w-6xl mx-auto z-30 shrink-0 flex items-center justify-between pb-1 font-mono text-xs">
            <span className="text-[11px] text-slate-400">
              Spinning 360° across 8 production platforms
            </span>
            <span className="text-[11px] text-petrol font-bold">
              Click any system to open its dedicated scroll page
            </span>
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

          <h2 className="font-display font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Have a project in mind? Let's talk.
          </h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
            Whether you need a custom web application, an internal CRM to clean up operations, or corporate SECP & FBR tax e-filing in Pakistan—we respond within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4 font-sans">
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
