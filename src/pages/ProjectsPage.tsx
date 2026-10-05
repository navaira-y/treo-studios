import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Smartphone, Database, BarChart3, Activity, X } from 'lucide-react';
import { sounds } from '../utils/sound';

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
  businessRequirements: string;
  coreDeliverables: string[];
  techStack: string[];
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectSystem | null>(null);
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
    const normX = (clientX / windowSize.w - 0.5) * 20;
    const normY = (clientY / windowSize.h - 0.5) * 16;
    setMouseOffset({ x: normX, y: normY });
  };

  const isMobile = windowSize.w < 768;

  // 8 High-End Industry Projects derived from verified engineering repositories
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
      width: isMobile ? 120 : 155,
      height: isMobile ? 180 : 230,
      baseAngle: 0,
      orbitRadiusX: isMobile ? 140 : 420,
      orbitRadiusY: isMobile ? 120 : 270,
      highlightStat: '10,000+ Completed Exams',
      businessRequirements: 'Engineer a scalable, low-latency mobile testing and learning ecosystem supporting timed examinations, secure offline question caching, student progress metrics, and automated score normalization without downtime.',
      coreDeliverables: [
        'Production Flutter iOS and Android applications with 60FPS fluid navigation',
        'Client-side examination engine with automated score calibration and timer guards',
        'Offline test caching with automatic synchronization on network reconnection',
        'Interactive community discussion feed and personal performance profiling',
      ],
      techStack: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Provider'],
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
      width: isMobile ? 180 : 255,
      height: isMobile ? 125 : 165,
      baseAngle: 45,
      orbitRadiusX: isMobile ? 145 : 440,
      orbitRadiusY: isMobile ? 125 : 285,
      highlightStat: 'Real-Time Session Monitoring',
      businessRequirements: 'A unified administrative back-office to author multi-tiered question banks, monitor real-time test completion velocities across active candidates, and enforce role-based access control.',
      coreDeliverables: [
        'Centralized web and desktop operations console with RBAC security',
        'Multi-format question bank authoring pipeline with rich media support',
        'Live session supervision dashboard with active test-taker telemetry',
        'Automated grade transcript generator with cohort analytical exports',
      ],
      techStack: ['Flutter Web', 'Firebase Auth', 'Realtime DB', 'Cloud Functions'],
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
      width: isMobile ? 180 : 255,
      height: isMobile ? 125 : 165,
      baseAngle: 90,
      orbitRadiusX: isMobile ? 140 : 430,
      orbitRadiusY: isMobile ? 120 : 275,
      highlightStat: '+32% Forecast Accuracy',
      businessRequirements: 'Replace slow, fragmented spreadsheet sales reports with an executive real-time business intelligence suite that models product SKU velocities, tracks regional gross margins, and forecasts quarterly revenue with statistical confidence.',
      coreDeliverables: [
        'Executive business intelligence dashboard with multi-source ETL pipelines',
        'Time-series predictive revenue forecasting model identifying margin leakage',
        'Product mix contribution matrix isolating high-margin sales drivers',
        'Automated scheduled executive briefings with drill-down metrics',
      ],
      techStack: ['Power BI', 'DAX', 'Python ETL', 'SQL Data Warehouse'],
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
      width: isMobile ? 180 : 255,
      height: isMobile ? 125 : 165,
      baseAngle: 135,
      orbitRadiusX: isMobile ? 145 : 440,
      orbitRadiusY: isMobile ? 125 : 285,
      highlightStat: '18% Attrition Reduction',
      businessRequirements: 'Detect early organizational attrition warning signs before key talent departs, analyze cross-departmental promotion velocity, and optimize recruitment funnel performance.',
      coreDeliverables: [
        'Workforce health dashboard with attrition risk stratification by tenure',
        'Departmental headcount trajectory model and productivity benchmarking',
        'Recruitment pipeline conversion tracker measuring time-to-fill bottlenecks',
        'Compensation equity and performance appraisal correlation engine',
      ],
      techStack: ['Advanced Power BI', 'Python (Scikit-Learn)', 'SQL', 'Data Modeling'],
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
      width: isMobile ? 140 : 185,
      height: isMobile ? 140 : 185,
      baseAngle: 180,
      orbitRadiusX: isMobile ? 135 : 390,
      orbitRadiusY: isMobile ? 115 : 250,
      highlightStat: '14% Waste Reduction',
      businessRequirements: 'Prevent costly perishable inventory spoilage while avoiding mid-day stockouts by analyzing transaction-level POS receipts, basket affinity patterns, and peak footfall hours.',
      coreDeliverables: [
        'Hourly order volume prediction model forecasting peak staffing and inventory pull',
        'Basket affinity and item cross-sell analyzer identifying high-margin combos',
        'Waste reduction recommendation pipeline saving 14%+ on perishable orders',
        'Store manager daily action dashboard with demand volume predictions',
      ],
      techStack: ['Python', 'Pandas', 'Time-Series ML', 'Relational SQL'],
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
      width: isMobile ? 180 : 255,
      height: isMobile ? 125 : 165,
      baseAngle: 225,
      orbitRadiusX: isMobile ? 145 : 440,
      orbitRadiusY: isMobile ? 125 : 285,
      highlightStat: 'Zero Expiration Waste',
      businessRequirements: 'Build a compliant pharmacy operations system that automates prescription fulfillment, tracks batch expiry dates via FIFO queues, and maintains regulatory audit compliance.',
      coreDeliverables: [
        'Point-of-sale checkout terminal with instant barcode search and customer ledger',
        'Dynamic FIFO batch expiration tracker with automated disposal warnings',
        'Automated supplier reorder generator triggered by minimum stock thresholds',
        'Daily regulated pharmaceutical dispensing audit trail',
      ],
      techStack: ['Java', 'JavaFX Modern UI', 'MySQL Relational Database', 'JasperReports'],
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
      width: isMobile ? 180 : 255,
      height: isMobile ? 125 : 165,
      baseAngle: 270,
      orbitRadiusX: isMobile ? 140 : 430,
      orbitRadiusY: isMobile ? 120 : 275,
      highlightStat: '<3.8% Valuation MAPE',
      businessRequirements: 'Replace slow, subjective manual property appraisals with an automated machine learning valuation engine evaluating structural square footage, location amenities, and historical price comps.',
      coreDeliverables: [
        'Multi-algorithm valuation pipeline (Gradient Boosting, Random Forest, Hedonic Regression)',
        'Feature importance explainability breakdown explaining valuation premiums',
        'Interactive neighborhood comp analysis mapping appreciation rates and rental yields',
        'Automated investment summary PDF generator for loan underwriters',
      ],
      techStack: ['Python', 'XGBoost', 'Scikit-Learn', 'FastAPI', 'React'],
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
      width: isMobile ? 140 : 185,
      height: isMobile ? 140 : 185,
      baseAngle: 315,
      orbitRadiusX: isMobile ? 135 : 390,
      orbitRadiusY: isMobile ? 115 : 250,
      highlightStat: '98.4% Classification Recall',
      businessRequirements: 'Assist clinical pathologists in screening and prioritizing high-risk diagnostic blood assays and biomarker panels with high sensitivity and zero data loss.',
      coreDeliverables: [
        'High-sensitivity biomarker classification pipeline minimizing false negatives',
        'Clinical decision support interface displaying confidence scores and risk tiers',
        'Automated batch specimen intake parser for high-throughput lab instruments',
        'Patient record anonymization layer compliant with healthcare privacy regulations',
      ],
      techStack: ['Python', 'LightGBM', 'FastAPI Microservices', 'Docker'],
    },
  ];

  // Exactly ONE full 360-degree spin across the scroll progression
  const spinAngle = scrollProgress * 360;

  const handlePreviewClick = (item: ProjectSystem) => {
    sounds.playClick();
    setSelectedProject(item);
  };

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol">
      
      {/* 1. HERO TITLE HEADER */}
      <section className="pt-32 sm:pt-40 pb-10 sm:pb-14 max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
        <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
          Selected Work
        </span>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-petrol tracking-tight leading-[1.08]">
          Software & systems engineered <br className="hidden sm:inline" />
          for <span className="text-[#E28B6D]">real operational speed</span>.
        </h1>

        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Custom web applications, cross-platform mobile products, internal operational CRMs, and predictive data systems.
        </p>
      </section>

      {/* 2. THE ORBITAL ROTATING CONSTELLATION (MATCHING project section.mp4) */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[320vh] bg-white border-b border-slate-200 overflow-visible"
      >
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-6 px-4 sm:px-8 overflow-hidden select-none bg-white">
          
          {/* Subtle Top Bar: Minimal and clean */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between z-30 shrink-0 px-2">
            <span className="text-xs font-mono font-bold text-petrol tracking-wide">
              PROJECT ARCHIVE
            </span>
            <span className="text-xs font-mono text-slate-400">
              2024 — 2026
            </span>
          </div>

          {/* Central Orbital Stage: Preview cards rotate in an orbit around the open center */}
          <div className="flex-1 w-full relative flex items-center justify-center">
            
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
                        <span className="text-[8px] font-mono font-bold uppercase tracking-wider opacity-75 truncate max-w-[100px]">
                          {item.category}
                        </span>
                        <span
                          className={`text-[8px] font-mono font-bold px-1 py-0.2 rounded shrink-0 ${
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
                      {item.aspect === 'mobile' ? (
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-peach shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-2/3" />
                          </div>
                        </div>
                      ) : item.category.includes('Analytics') || item.category.includes('Revenue') ? (
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-[#E28B6D] shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-3/4" />
                          </div>
                        </div>
                      ) : item.category.includes('Diagnostic') ? (
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-emerald-500 shrink-0" />
                          <div className="space-y-0.5 flex-1">
                            <div className="h-1 bg-current opacity-30 rounded w-full" />
                            <div className="h-1 bg-current opacity-20 rounded w-3/4" />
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

          {/* Bottom subtle indicator */}
          <div className="w-full max-w-6xl mx-auto z-30 shrink-0 flex items-center justify-center pb-2">
            <span className="text-[11px] font-mono text-slate-400">
              Click any project to view requirements and deliverables
            </span>
          </div>

        </div>
      </div>

      {/* 3. MODAL FOR INSPECTING DETAILED BUSINESS REQUIREMENTS & DELIVERABLES */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => {
                sounds.playClick();
                setSelectedProject(null);
              }}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 pr-8">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-mono text-slate-500">
                  {selectedProject.client}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black text-petrol leading-snug">
                {selectedProject.title}
              </h3>

              <div className="inline-block mt-1 px-2.5 py-1 rounded bg-[#014E62]/10 text-petrol text-xs font-mono font-bold">
                Impact Metric: {selectedProject.highlightStat}
              </div>
            </div>

            {/* Business Requirements */}
            <div className="mt-6 pt-6 border-t border-slate-200 space-y-2">
              <h4 className="text-xs font-mono font-bold text-petrol uppercase tracking-wider">
                Business Requirements & Objectives
              </h4>
              <p className="text-slate-700 text-sm leading-relaxed">
                {selectedProject.businessRequirements}
              </p>
            </div>

            {/* Core Deliverables */}
            <div className="mt-6 space-y-3">
              <h4 className="text-xs font-mono font-bold text-petrol uppercase tracking-wider">
                Concrete Engineering Deliverables
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.coreDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#E28B6D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 pt-6 border-t border-slate-200 space-y-2">
              <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                Production Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA in Modal */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-slate-500">
                100% Client Code Ownership Guaranteed
              </span>

              <button
                onClick={() => {
                  sounds.playClick();
                  setSelectedProject(null);
                  onNavigate('/contact');
                }}
                className="px-5 py-2.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2"
              >
                <span>Discuss a Similar Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 4. CALL TO ACTION SECTION: "HAVE A PROJECT IN MIND? LET'S TALK" */}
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
