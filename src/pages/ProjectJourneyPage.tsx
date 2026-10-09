import React, { useRef, useState, useEffect } from 'react';
import { 
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Shield,
  Database, Smartphone, BarChart3, Activity, Layers, Lock, Cpu,
  Sparkles, Check, ChevronRight, ChevronLeft
} from 'lucide-react';
import { PROJECT_JOURNEYS, ProjectJourney, JourneyStop } from '../content/projectJourneys';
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

interface ProjectJourneyPageProps {
  projectId: string;
  onNavigate: (page: string) => void;
}

export const ProjectJourneyPage: React.FC<ProjectJourneyPageProps> = ({ projectId, onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  // Fallback to acelt-app if not found
  const project: ProjectJourney = PROJECT_JOURNEYS[projectId] || PROJECT_JOURNEYS['acelt-app'];
  const allProjectKeys = Object.keys(PROJECT_JOURNEYS);

  const stops = project.stops;
  const stopCount = stops.length;

  // Track pinned scroll progression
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

      // Map progress (0 to 1) to active step index (0 to stopCount - 1)
      const stepIdx = Math.min(stopCount - 1, Math.floor(progress * stopCount));
      setSelectedStepIndex(stepIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [stopCount]);

  // Jump to specific step by scrolling to its proportional height
  const scrollToStep = (index: number) => {
    sounds.playClick();
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = scrollTop + (index / (stopCount - 1)) * totalScrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  // Node spatial coordinates inside SVG canvas (640 x 480 user-space viewBox)
  const nodeCoords = [
    { x: 35, y: 80, w: 180, h: 72 },    // Node 01 (Near / Client side)
    { x: 35, y: 220, w: 180, h: 72 },   // Node 02 (Near / Client side)
    { x: 230, y: 350, w: 180, h: 72 },  // Node 03 (Middle transition)
    { x: 425, y: 220, w: 180, h: 72 },  // Node 04 (Far / Cloud engine)
    { x: 425, y: 80, w: 180, h: 72 },   // Node 05 (Far / Cloud engine)
  ];

  // SVG connector wires connecting Node 1 -> 2 -> 3 -> 4 -> 5
  const wires = [
    'M 125 152 V 220',                  // 01 to 02 (down on left)
    'M 125 292 V 330 Q 125 386 180 386 H 230', // 02 to 03 (curve to middle)
    'M 410 386 H 460 Q 515 386 515 330 V 292', // 03 to 04 (curve to right)
    'M 515 220 V 152',                  // 04 to 05 (up on right)
  ];

  // Helper to render high-res dashboard in bottom section
  const renderDashboardScreen = (id: string) => {
    switch (id) {
      case 'acelt-app':
        return <AceltMobileScreen />;
      case 'acelt-admin':
        return <AceltSupervisorScreen />;
      case 'vantage-sales':
        return <VantageRevenueScreen />;
      case 'talentpulse-hr':
        return <TalentPulseScreen />;
      case 'beanpoint-demand':
        return <BeanPointDemandScreen />;
      case 'medix-pharmacy':
        return <MedixPharmacyScreen />;
      case 'propval-engine':
        return <PropValValuationScreen />;
      case 'endoscan-clinical':
        return <EndoScanClinicalScreen />;
      default:
        return null;
    }
  };

  const activeStop = stops[selectedStepIndex] || stops[0];

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol">
      
      {/* 1. TOP NAVIGATION & SYSTEM SWITCHER HEADER */}
      <section className="pt-28 sm:pt-36 pb-8 max-w-6xl mx-auto px-4 sm:px-8 border-b border-slate-200">
        
        {/* Back Button & System Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-petrol hover:text-[#E28B6D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL PROJECTS</span>
          </button>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 rounded bg-[#014E62]/10 text-petrol font-bold">
              SYSTEM {project.num} OF 08
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-[#E28B6D] font-bold">{project.impactMetric}</span>
          </div>
        </div>

        {/* Project Title & Client Subtitle */}
        <div className="max-w-4xl space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            {project.category} · {project.client}
          </span>
          <h1 className="font-display font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-petrol leading-[1.08]">
            {project.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans max-w-3xl">
            {project.summary}
          </p>
        </div>

        {/* Quick Project Switcher Tabs */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none font-mono text-xs">
          <span className="text-slate-400 shrink-0 font-bold pr-2">SWITCH SYSTEM:</span>
          {allProjectKeys.map((k) => {
            const p = PROJECT_JOURNEYS[k];
            const isActive = k === project.id;
            return (
              <button
                key={k}
                onClick={() => {
                  sounds.playClick();
                  onNavigate(`/project/${k}`);
                }}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-petrol text-white font-bold shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {p.num} · {p.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

      </section>

      {/* 2. THE SCROLL-BASED FLOWCHART JOURNEY SECTION (MATCHING clauseandcode & Recording 2026-10-09 125201.mp4) */}
      <div
        ref={containerRef}
        className="relative w-full h-[360vh] bg-[#FDFCFB] border-b border-slate-200 overflow-visible"
      >
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-5 sm:py-7 px-4 sm:px-8 overflow-hidden select-none bg-[#FDFCFB]">
          
          {/* Top Info Bar inside Sticky Stage */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between shrink-0 pb-2 border-b border-slate-200/80 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-petrol font-bold">SYSTEM ARCHITECTURE WORKFLOW JOURNEY</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <span className="text-petrol font-bold">STEP {String(selectedStepIndex + 1).padStart(2, '0')}</span>
              <span>/ 0{stopCount}</span>
            </div>
          </div>

          {/* Central Two-Column Layout: Left Narrative Story + Right Interactive Flowchart Map */}
          <div className="flex-1 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4 overflow-hidden">
            
            {/* LEFT COLUMN: Narrative Step Story (Scrubbed with Scroll) */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full max-h-[520px] bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-lg relative overflow-hidden">
              
              {/* Step Counter Badge */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="px-2.5 py-1 rounded bg-[#FAAA8C]/20 text-[#E28B6D] font-mono font-bold text-xs">
                  STAGE {activeStop.stepNum} OF 0{stopCount}
                </span>
                <span className="font-mono text-xs text-petrol font-bold">
                  {activeStop.metric}
                </span>
              </div>

              {/* Step Title & Plain-Language Client Explanation */}
              <div className="space-y-3 my-auto">
                <h3 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol leading-snug">
                  {activeStop.title}
                </h3>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  {activeStop.clientExplanation}
                </p>

                {/* Technical Safeguard / Business Guardrail */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-petrol">
                    <Shield className="w-3.5 h-3.5 text-[#E28B6D]" />
                    <span>SYSTEM GUARANTEE:</span>
                  </div>
                  <p className="text-xs text-slate-700 font-sans">
                    {activeStop.guard}
                  </p>
                </div>
              </div>

              {/* Bottom Step Controls & Progress Meter */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">ENGINEERING PAYLOAD:</span>
                  <span className="text-petrol font-bold truncate max-w-[200px]">{activeStop.techPayload}</span>
                </div>

                {/* Step scrub buttons */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    disabled={selectedStepIndex <= 0}
                    onClick={() => scrollToStep(Math.max(0, selectedStepIndex - 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-mono flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>

                  {/* Node Dots */}
                  <div className="flex items-center gap-1.5">
                    {stops.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => scrollToStep(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          i === selectedStepIndex
                            ? 'bg-petrol w-6'
                            : i < selectedStepIndex
                            ? 'bg-[#FAAA8C]'
                            : 'bg-slate-200'
                        }`}
                        title={`Go to step ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={selectedStepIndex >= stopCount - 1}
                    onClick={() => scrollToStep(Math.min(stopCount - 1, selectedStepIndex + 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-mono flex items-center gap-1"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Interactive Workflow Map (Animated SVG with Traveling Sparks) */}
            <div className="lg:col-span-7 h-full max-h-[520px] bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-lg relative flex flex-col justify-between overflow-hidden">
              
              {/* Access Boundary Header (Lane Divider) */}
              <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100 font-mono text-[11px] text-slate-500">
                <div className="flex items-center gap-1.5 text-petrol font-semibold">
                  <Smartphone className="w-3.5 h-3.5 text-[#E28B6D]" />
                  <span>{project.lane.near}</span>
                </div>
                <span className="text-slate-300">| ACCESS BOUNDARY |</span>
                <div className="flex items-center gap-1.5 text-petrol font-semibold">
                  <Database className="w-3.5 h-3.5 text-petrol" />
                  <span>{project.lane.far}</span>
                </div>
              </div>

              {/* SVG Stage */}
              <div className="flex-1 w-full relative flex items-center justify-center overflow-hidden">
                <svg
                  className="w-full h-full max-h-[420px]"
                  viewBox="0 0 640 460"
                  fill="none"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    {/* Glowing gradient for active trace wire */}
                    <linearGradient id="wire-gradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#014E62" />
                      <stop offset="50%" stopColor="#FAAA8C" />
                      <stop offset="100%" stopColor="#014E62" />
                    </linearGradient>

                    {/* Laser spark glow filter */}
                    <filter id="spark-glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Center vertical access boundary line */}
                  <line
                    x1="320"
                    y1="30"
                    x2="320"
                    y2="440"
                    stroke="#E2E8F0"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />

                  {/* Background full-length dashed wire tracks */}
                  {wires.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      stroke="#CBD5E1"
                      strokeWidth="2.5"
                      strokeDasharray="5 7"
                      strokeLinecap="round"
                    />
                  ))}

                  {/* Dynamic Glowing Wires: Light up as scrollProgress reaches their segment */}
                  {wires.map((d, idx) => {
                    // Segment progress between stop idx and stop idx+1
                    const segmentStart = idx / (stopCount - 1);
                    const segmentEnd = (idx + 1) / (stopCount - 1);
                    const segProg = Math.min(1, Math.max(0, (scrollProgress - segmentStart) / (segmentEnd - segmentStart)));

                    return (
                      <g key={`active-${idx}`}>
                        <path
                          d={d}
                          stroke="url(#wire-gradient)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          pathLength="100"
                          strokeDasharray="100"
                          strokeDashoffset={100 * (1 - segProg)}
                          style={{
                            transition: 'stroke-dashoffset 0.08s ease-out',
                          }}
                        />

                        {/* Animated Laser Spark traveling on wire */}
                        {segProg > 0 && segProg < 1 && (
                          <path
                            d={d}
                            stroke="#FAAA8C"
                            strokeWidth="6"
                            strokeLinecap="round"
                            pathLength="100"
                            strokeDasharray="8 92"
                            strokeDashoffset={100 * (1 - segProg)}
                            filter="url(#spark-glow)"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* 5 High-Impact Visual Nodes */}
                  {nodeCoords.map((coord, idx) => {
                    const stop = stops[idx];
                    const isPassed = selectedStepIndex >= idx;
                    const isActive = selectedStepIndex === idx;

                    return (
                      <g
                        key={idx}
                        transform={`translate(${coord.x}, ${coord.y})`}
                        onClick={() => scrollToStep(idx)}
                        className="cursor-pointer transition-all duration-200"
                      >
                        {/* Active Glowing Halo */}
                        {isActive && (
                          <rect
                            x="-6"
                            y="-6"
                            width={coord.w + 12}
                            height={coord.h + 12}
                            rx="14"
                            fill="#FAAA8C"
                            fillOpacity="0.25"
                            className="animate-pulse"
                          />
                        )}

                        {/* Node Card Box */}
                        <rect
                          width={coord.w}
                          height={coord.h}
                          rx="10"
                          fill={isActive ? '#014E62' : isPassed ? '#FFFFFF' : '#F8FAFC'}
                          stroke={isActive ? '#FAAA8C' : isPassed ? '#014E62' : '#CBD5E1'}
                          strokeWidth={isActive ? '2.5' : '1.5'}
                          className="transition-colors duration-200 shadow-sm"
                        />

                        {/* Step Number Badge */}
                        <rect
                          x="12"
                          y="10"
                          width="24"
                          height="16"
                          rx="4"
                          fill={isActive ? '#FAAA8C' : isPassed ? '#014E62' : '#E2E8F0'}
                        />
                        <text
                          x="24"
                          y="22"
                          textAnchor="middle"
                          fontFamily="monospace"
                          fontSize="9"
                          fontWeight="bold"
                          fill={isActive ? '#014E62' : isPassed ? '#FFFFFF' : '#64748B'}
                        >
                          {stop.stepNum}
                        </text>

                        {/* Status Dot */}
                        <circle
                          cx={coord.w - 18}
                          cy="18"
                          r="4"
                          fill={isPassed ? '#10B981' : '#CBD5E1'}
                        />

                        {/* Node Title */}
                        <text
                          x="12"
                          y="44"
                          fontFamily="sans-serif"
                          fontSize="11"
                          fontWeight="bold"
                          fill={isActive ? '#FFFFFF' : '#0F172A'}
                        >
                          {stop.node}
                        </text>

                        {/* Spec Detail */}
                        <text
                          x="12"
                          y="58"
                          fontFamily="monospace"
                          fontSize="8.5"
                          fill={isActive ? '#FAAA8C' : '#64748B'}
                        >
                          {stop.detail}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Bottom Footer Note */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 font-mono text-[10px] text-slate-400">
                <span>SCROLL DOWN TO ADVANCE TIMELINE</span>
                <span>CLICK ANY NODE TO JUMP</span>
              </div>

            </div>

          </div>

          {/* Bottom Progress Bar */}
          <div className="w-full max-w-6xl mx-auto pt-2">
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-petrol h-full transition-all duration-75"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>

        </div>
      </div>

      {/* 3. DEDICATED LIVE PRODUCTION DASHBOARD PREVIEW */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Working Production Interface
            </span>
            <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-petrol">
              Live Interface & Telemetry Console
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              Here is the exact production UI engineered for this system, featuring live operational telemetry, real-time data queues, and clean operator controls.
            </p>
          </div>

          {/* Render the Bespoke High-Resolution Dashboard Mockup */}
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-300">
            {renderDashboardScreen(project.id)}
          </div>
        </div>
      </section>

      {/* 4. BUSINESS REQUIREMENTS & CONCRETE DELIVERABLES */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Business Requirements */}
            <div className="lg:col-span-6 bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
                Operational Context
              </span>
              <h3 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol">
                Business Requirements & Problem Statement
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed font-sans">
                {project.businessRequirements}
              </p>
            </div>

            {/* Right: Concrete Deliverables */}
            <div className="lg:col-span-6 bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
                Verified Deliverables
              </span>
              <h3 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol">
                Concrete Engineering Deliverables
              </h3>
              <ul className="space-y-3 font-sans">
                {project.coreDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#E28B6D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Technology Stack */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-3 font-mono">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Production Architecture & Frameworks
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. DIRECT CONSULTATION CALL TO ACTION */}
      <section className="py-24 bg-[#014E62] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-peach/30 text-peach font-mono text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>DIRECT FOUNDER COMMUNICATION</span>
          </div>

          <h2 className="font-display font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            Ready to build a system like this <br className="hidden sm:inline" />
            for <span className="italic text-peach">your business</span>?
          </h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
            Schedule a direct 20-minute discussion. We will walk through your architecture requirements, evaluate operational bottlenecks, and provide a fixed-scope milestone proposal.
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
              href={`https://wa.me/?text=Hi%20Treo%20Studios,%20I'm%20interested%20in%20building%20a%20system%20like%20${encodeURIComponent(project.title)}.`}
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
