import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import {
  ValeryResidencesScreen,
  AceltMobileScreen,
  AceltSupervisorScreen,
  PharmaCoreScreen,
  BeanPointDemandScreen,
  SpamShieldScreen,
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
  aspect: 'desktop' | 'mobile' | 'square';
  width: number;
  height: number;
  baseAngle: number; // 0 to 360
  orbitRadiusX: number;
  orbitRadiusY: number;
  highlightStat: string;
  problem: string;
  built: string;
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
    const normX = (clientX / windowSize.w - 0.5) * 12;
    const normY = (clientY / windowSize.h - 0.5) * 8;
    setMouseOffset({ x: normX, y: normY });
  };

  const isMobile = windowSize.w < 768;

  // On phones the orbit has to shrink with the viewport, otherwise the outer
  // cards get clipped by the edges of the pinned stage.
  const mobileOrbitRadiusX = Math.max(60, Math.min(110, (windowSize.w - 24) / 2 - 82));
  const mobileOrbitRadiusY = Math.max(48, Math.min(70, windowSize.h / 2 - 150));

  // 6 Verified Production Systems evenly spaced at 60 degree intervals (360 / 6)
  const projects: ProjectSystem[] = [
    {
      id: 'valery-residences',
      num: '01',
      title: 'Valery Residences Luxury Real Estate',
      client: 'Valery Collection (New York)',
      category: 'Interactive Web Platform (React / GSAP)',
      aspect: 'desktop',
      width: isMobile ? 135 : 230,
      height: isMobile ? 90 : 150,
      baseAngle: 0,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: 'Sub-800ms Paint',
      problem: 'Buyers in New York were judging apartments from a PDF brochure and a photo set.',
      built: 'A single-page site where the building opens as you scroll, with floor plans and a private tour form.',
    },
    {
      id: 'acelt-app',
      num: '02',
      title: 'ACELT English & IELTS Test Prep Mobile App',
      client: 'EdTech Candidates & Language Academies',
      category: 'Cross-Platform Mobile App (Flutter)',
      aspect: 'mobile',
      width: isMobile ? 95 : 155,
      height: isMobile ? 120 : 180,
      baseAngle: 60,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: 'Band 7.2 Average',
      problem: 'IELTS candidates were preparing out of textbooks, audio files and essay feedback in three separate places.',
      built: 'One Flutter app covering listening, reading, writing and speaking, with timed full-length mock tests.',
    },
    {
      id: 'acelt-admin',
      num: '03',
      title: 'ACELT Admin Mock Test & Curriculum CMS',
      client: 'Course Instructors & Academic Operations',
      category: 'Back-Office Portal (Flutter Web)',
      aspect: 'desktop',
      width: isMobile ? 135 : 225,
      height: isMobile ? 90 : 142,
      baseAngle: 120,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: '24 Tests Live',
      problem: 'Instructors were writing mock tests straight into the database by hand.',
      built: 'A Flutter Web portal where they build tests, upload audio and reading passages, and read student feedback.',
    },
    {
      id: 'pharmacore-pos',
      num: '04',
      title: 'PharmaCore Pharmacy Billing & POS System',
      client: 'Retail Pharmacies & Medical Dispensaries',
      category: 'Desktop Operations (Java / MySQL)',
      aspect: 'desktop',
      width: isMobile ? 135 : 225,
      height: isMobile ? 90 : 142,
      baseAngle: 180,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: '< 2s Medicine Search',
      problem: 'Pharmacy staff were losing time at the counter and guessing at what was actually in stock.',
      built: 'A desktop POS that finds any medicine in seconds, prints the invoice and deducts stock with each sale.',
    },
    {
      id: 'beanpoint-sales',
      num: '05',
      title: 'BeanPoint Sales & Profit Optimization Engine',
      client: 'Specialty Cafes & Retail F&B Chains',
      category: 'Sales Analytics & Profit Optimization',
      aspect: 'desktop',
      width: isMobile ? 135 : 225,
      height: isMobile ? 90 : 142,
      baseAngle: 240,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: '33.1% Gross Margin',
      problem: 'A cafe group knew its daily sales but not which items made money after ingredients and spoilage.',
      built: 'A sales analysis engine that cleans raw register logs and shows true margin per item.',
    },
    {
      id: 'spamshield-nlp',
      num: '06',
      title: 'SpamShield NLP Email & Phishing Classifier',
      client: 'Enterprise Mail Gateways & Telecoms',
      category: 'Natural Language Processing (Python / NLP)',
      aspect: 'desktop',
      width: isMobile ? 135 : 225,
      height: isMobile ? 90 : 142,
      baseAngle: 300,
      orbitRadiusX: isMobile ? mobileOrbitRadiusX : 320,
      orbitRadiusY: isMobile ? mobileOrbitRadiusY : 155,
      highlightStat: '99.4% Precision',
      problem: 'Phishing and spam mail was reaching customer inboxes and nobody could triage it by hand.',
      built: 'An NLP pipeline that tokenises incoming messages, vectorises the words and classifies them before delivery.',
    },
  ];

  // Exactly ONE full 360-degree spin across the scroll progression
  const spinAngle = scrollProgress * 360;

  // Direct navigation to dedicated page - ZERO POP-UP
  const handlePreviewClick = (item: ProjectSystem) => {
    sounds.playClick();
    onNavigate(`/project/${item.id}`);
  };

  // Helper to render distinct UI dashboard per project
  const renderProjectDashboard = (id: string, mini: boolean) => {
    switch (id) {
      case 'valery-residences':
        return <ValeryResidencesScreen mini={mini} />;
      case 'acelt-app':
        return <AceltMobileScreen mini={mini} />;
      case 'acelt-admin':
        return <AceltSupervisorScreen mini={mini} />;
      case 'pharmacore-pos':
        return <PharmaCoreScreen mini={mini} />;
      case 'beanpoint-sales':
        return <BeanPointDemandScreen mini={mini} />;
      case 'spamshield-nlp':
        return <SpamShieldScreen mini={mini} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol font-sans">
      
      {/* 1. HERO TITLE HEADER */}
      <section className="pt-28 sm:pt-40 pb-6 sm:pb-12 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-3 sm:space-y-4">
        <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
          Production Systems Portfolio
        </span>

        <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-petrol tracking-tight leading-tight">
          Systems built for businesses that have <span className="text-[#E28B6D]">outgrown their spreadsheets</span>.
        </h1>

        <p className="text-slate-600 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
          Six systems in production: web platforms, mobile apps, point-of-sale and inventory, sales analysis, and document classification.
        </p>

        <div className="pt-1 flex flex-wrap justify-center gap-2 sm:gap-3 text-xs font-mono text-slate-600">
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium">
            Interactive Web
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium">
            Cross-Platform Mobile
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium">
            Operational POS
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium">
            Data Science & NLP
          </span>
        </div>
      </section>

      {/* 2. THE ORBITAL ROTATING CONSTELLATION */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[320vh] bg-white border-b border-slate-200 overflow-visible"
      >
        {/* Sticky Viewport */}
        <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between py-3 sm:py-5 px-3 sm:px-8 overflow-hidden select-none bg-white">
          
          {/* Top Bar - Clean & Minimal */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-center z-30 shrink-0 px-2 font-mono text-xs">
            <span className="text-[11px] sm:text-xs font-bold text-petrol tracking-widest uppercase">
              SYSTEM CONSTELLATION ARCHIVE
            </span>
          </div>

          {/* Central Orbital Stage - No Text In The Middle */}
          <div className="flex-1 w-full relative flex items-center justify-center">
            
            {/* Orbiting Constellation of Screen Previews */}
            {projects.map((item) => {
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
                  className={`absolute rounded-xl overflow-hidden cursor-pointer transition-all duration-75 select-none bg-white border border-slate-200/90 shadow-md ${
                    isHovered
                      ? 'z-40 scale-105 shadow-2xl ring-2 ring-petrol'
                      : 'z-10 hover:shadow-xl'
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
                  {/* Clean Authentic Screen View */}
                  <div className="w-full h-full overflow-hidden">
                    {renderProjectDashboard(item.id, true)}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Centered Instruction Pill Below Previews - Completely visible on mobile */}
          <div className="w-full max-w-6xl mx-auto z-30 shrink-0 flex items-center justify-center pb-6 sm:pb-4 pt-1 font-mono px-4">
            <span className="px-4 py-1.5 rounded-full bg-slate-100/95 border border-slate-200/90 text-petrol font-semibold shadow-xs text-center text-[11px] sm:text-xs">
              Click any system to view dedicated workflow
            </span>
          </div>

        </div>
      </div>

      {/* 3. WHAT EACH SYSTEM FIXED: PROBLEM, BUILD, NUMBER */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">

          <div className="max-w-2xl mb-10 sm:mb-14 space-y-2 sm:space-y-3">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              The Work In Detail
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-petrol leading-tight">
              Six systems, and what each one fixed
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-sans">
              The pattern is the same each time: a problem we could name, a system we built for it, and a number we could check afterwards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 font-sans">
            {projects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePreviewClick(item)}
                className="editorial-card text-left rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-3 sm:space-y-4 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-slate-400">{item.num}</span>
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#E28B6D] bg-peach/15 px-2.5 py-0.5 rounded-full">
                    {item.highlightStat}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base sm:text-lg text-petrol leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-2.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      The problem
                    </span>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      What we built
                    </span>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.built}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 font-mono text-[10px] sm:text-[11px] text-slate-500">
                  {item.client}
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 4. CALL TO ACTION SECTION */}
      <section className="py-16 sm:py-24 bg-[#014E62] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-peach/40 text-peach font-mono text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>TALK TO THE PEOPLE WHO BUILD IT</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-5xl text-white leading-tight">
            Have a problem like one of these?
          </h2>

          <p className="text-slate-200 text-xs sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
            Tell us what the business does and where the time goes. We will say what we would look at first, what we would leave alone, and whether the work fits us.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2 font-sans">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                openWhatsAppModal();
              }}
              className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white tracking-wide flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-peach" />
            </button>
          </div>

          <div className="pt-4 sm:pt-6 font-mono text-[11px] sm:text-xs text-slate-300 flex flex-wrap justify-center gap-4 sm:gap-6">
            <span>Reply within one working day</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span>Fixed milestone scoping</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span>Code and data in your name</span>
          </div>
        </div>
      </section>

    </div>
  );
};
