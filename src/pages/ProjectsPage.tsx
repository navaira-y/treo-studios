import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, ShieldCheck, Sparkles, Layers, Code2, Globe } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

interface ProjectItem {
  id: string;
  num: string;
  title: string;
  client: string;
  domain: string;
  category: string;
  summary: string;
  metrics: string[];
  tags: string[];
  accentColor: string;
  previewType: 'ecommerce' | 'fintech' | 'mobility' | 'health' | 'export';
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const projects: ProjectItem[] = [
    {
      id: 'aura',
      num: '01',
      title: 'Aura Logistics & Retail',
      client: 'Multichannel Fashion & Lifestyle Brand',
      domain: 'aura-retail.com',
      category: 'Headless E-Commerce + Order Dispatch CRM',
      summary: 'Replaced a slow template storefront with a sub-second Next.js headless platform, custom warehouse order dispatch dashboard, and automated FBR sales tax digital invoicing.',
      metrics: ['0.3s Page Load', '+54% Checkout Conversion', '100% Automated FBR Invoices'],
      tags: ['Next.js', 'Shopify Plus API', 'PostgreSQL', 'Tailwind CSS', 'FBR Iris'],
      accentColor: '#FAAA8C',
      previewType: 'ecommerce',
    },
    {
      id: 'apex',
      num: '02',
      title: 'Apex Capital Holdings',
      client: 'Private Investment Holding Group',
      domain: 'apex-capital.internal',
      category: 'Enterprise Client Portal + SECP Governance',
      summary: 'Engineered an encrypted investor extranet portal for an investment holding firm, automated annual SECP Form 29 & Form A statutory returns, and structured digital board resolution tracking.',
      metrics: ['Zero SECP Audit Risk', '3x Faster Investor Signoffs', 'Encrypted Document Vault'],
      tags: ['React Enterprise', 'Encrypted S3', 'SECP Statutory Vault', 'TypeScript', 'Node.js'],
      accentColor: '#014E62',
      previewType: 'fintech',
    },
    {
      id: 'volt',
      num: '03',
      title: 'Volt Mobility App',
      client: 'Commercial Fleet & Ride Operations',
      domain: 'volt-mobility.app',
      category: 'Native Mobile App + Driver CRM + Withholding Tax',
      summary: 'Built a 60FPS native mobile app on iOS & Android for on-demand fleet booking, backed by an automated driver payout engine with FBR Section 153 tax withholding calculation.',
      metrics: ['180,000+ Completed Rides', '99.98% System Uptime', 'Instant Tax Certificates'],
      tags: ['Flutter', 'iOS & Android', 'Go Backend', 'Redis', 'FBR Sec 153'],
      accentColor: '#E28B6D',
      previewType: 'mobility',
    },
    {
      id: 'kite',
      num: '04',
      title: 'Kite Diagnostics & Health',
      client: 'Clinical Laboratory Network',
      domain: 'kite-health.io',
      category: 'Patient Portal + Lab Order Management CRM',
      summary: 'Designed an automated lab operating system that delivers diagnostic reports via secure WhatsApp links and SMS within 3 minutes of test completion, replacing manual staff dispatch.',
      metrics: ['Delivery Time: 3 Mins', '14,000+ Monthly Patients', 'Zero Duplicate Records'],
      tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'AWS Lambda', 'WhatsApp Cloud API'],
      accentColor: '#014E62',
      previewType: 'health',
    },
    {
      id: 'nisa',
      num: '05',
      title: 'Nisa Artisans Global',
      client: 'Heritage Craft & Export Brand',
      domain: 'nisa-artisans.com',
      category: 'Global Storefront + Multi-Currency Checkout',
      summary: 'Engineered a cross-border e-commerce storefront supporting real-time currency conversion (USD/GBP/AED/PKR), automated international customs air bills, and global payment routing.',
      metrics: ['3.2x Global Revenue', '62 Countries Shipped', 'Sub-400ms Worldwide Edge'],
      tags: ['Remix', 'Hydrogen', 'Stripe Elements', 'DHL API', 'Cloudflare Workers'],
      accentColor: '#FAAA8C',
      previewType: 'export',
    },
  ];

  // Window resize & mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Measure pinned scroll progress for the 360-degree spin
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const raw = scrolled / totalScrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);

      // Determine active project facing front (5 projects, so intervals of 0.20)
      const currentAngle = clamped * 360;
      const projectStep = 360 / projects.length;
      const currentIdx = Math.round(currentAngle / projectStep) % projects.length;
      setActiveIdx(currentIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projects.length]);

  // Subtle mouse tilt parallax for high-end dimensional depth
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const tiltX = (clientY / innerHeight - 0.5) * 8; // Max 4 deg X tilt
    const tiltY = (clientX / innerWidth - 0.5) * -12; // Max 6 deg Y tilt
    setMouseTilt({ x: tiltX, y: tiltY });
  };

  // Cylinder math: 5 cards arranged in a circle
  // Exactly ONE 360-degree spin across the pinned scroll height
  const spinRotation = scrollProgress * 360;
  const cylinderRadius = isMobile ? 260 : 440;
  const cardAngleStep = 360 / projects.length;

  const handleCardClick = (idx: number) => {
    sounds.playClick();
    setActiveIdx(idx);
    // Ready for modal popup in future iterations
  };

  return (
    <div className="w-full bg-white text-slate-900 selection:bg-peach selection:text-petrol">
      
      {/* 1. TOP HEADER SECTION */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 max-w-6xl mx-auto px-4 sm:px-8 border-b border-slate-200/80">
        <div className="max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAAA8C]/15 border border-[#FAAA8C]/40 text-[#E28B6D] font-mono text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SELECTED CLIENT SYSTEMS (2024 — 2026)</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-petrol tracking-tight leading-[1.08]">
            Systems Engineered <br />
            for <span className="text-[#E28B6D]">Real Operational Speed</span>.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
            A portfolio of custom web applications, e-commerce platforms, bespoke internal CRMs, and automated Pakistan compliance engines. Built with clean code, direct founder communication, and 100% client IP custody.
          </p>

          <div className="pt-2 flex items-center gap-6 font-mono text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              5 Featured Case Previews
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="hidden sm:inline">Scroll to spin 3D showcase</span>
          </div>
        </div>
      </section>

      {/* 2. AWWWARDS-STYLE PINNED 3D CYLINDRICAL SPIN SHOWCASE (300vh scroll track) */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[320vh] bg-[#F8FAFC] border-b border-slate-200"
      >
        {/* Sticky 100vh Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-8 overflow-hidden select-none">
          
          {/* Top Status Bar in Sticky Viewport */}
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between z-20 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-petrol uppercase bg-white border border-slate-200 px-3 py-1 rounded-lg shadow-sm">
                PROJECT {projects[activeIdx].num} / 0{projects.length}
              </span>
              <span className="hidden sm:inline font-display font-bold text-sm text-petrol">
                {projects[activeIdx].title}
              </span>
            </div>

            {/* Scroll Spin Progress Indicator */}
            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <span className="hidden md:inline text-[11px] uppercase tracking-wider text-slate-400">
                SCROLL TO REVOLVE
              </span>
              <div className="w-24 sm:w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-petrol transition-all duration-75"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span className="font-bold text-petrol">{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div
            className="flex-1 w-full flex items-center justify-center relative"
            style={{
              perspective: '1400px',
              perspectiveOrigin: 'center center',
            }}
          >
            {/* 3D Revolving Cylinder Container */}
            <div
              className="relative flex items-center justify-center will-change-transform"
              style={{
                width: isMobile ? '280px' : '440px',
                height: isMobile ? '380px' : '420px',
                transformStyle: 'preserve-3d',
                transform: `rotateX(${mouseTilt.x}deg) rotateY(${mouseTilt.y - spinRotation}deg)`,
                transition: 'transform 0.08s ease-out',
              }}
            >
              {projects.map((project, idx) => {
                const cardAngle = idx * cardAngleStep;
                // Calculate distance from front (0 deg)
                const currentAngle = (cardAngle - spinRotation) % 360;
                const normalizedAngle = ((currentAngle % 360) + 360) % 360;
                const diffFromFront = Math.min(normalizedAngle, 360 - normalizedAngle);
                const isFrontFacing = diffFromFront < 36;
                const opacity = Math.max(0.25, 1 - diffFromFront / 140);
                const isCurrent = idx === activeIdx;

                return (
                  <div
                    key={project.id}
                    onClick={() => handleCardClick(idx)}
                    className={`absolute inset-0 rounded-2xl bg-white border cursor-pointer transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                      isCurrent
                        ? 'border-peach ring-2 ring-peach/40 shadow-2xl z-30'
                        : 'border-slate-200/90 shadow-lg'
                    }`}
                    style={{
                      transform: `rotateY(${cardAngle}deg) translateZ(${cylinderRadius}px)`,
                      opacity: opacity,
                      backfaceVisibility: 'hidden',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Browser / App Chrome Bar */}
                    <div className="h-9 bg-[#F1F5F9] border-b border-slate-200 px-3.5 flex items-center justify-between shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>

                      {/* Domain Pill */}
                      <div className="px-2.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-600 flex items-center gap-1">
                        <span className="text-slate-400">https://</span>
                        <span className="font-semibold text-petrol">{project.domain}</span>
                      </div>

                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>

                    {/* Interactive UI Mockup Preview Body */}
                    <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-b from-white to-[#F8FAFC] overflow-hidden">
                      
                      {/* Project Meta Pill */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#E28B6D] bg-[#FAAA8C]/15 px-2 py-0.5 rounded">
                          {project.num} // {project.category.split('+')[0].trim()}
                        </span>

                        <span className="font-mono text-[11px] font-bold text-petrol flex items-center gap-1">
                          <span>Case Preview</span>
                          <ArrowUpRight className="w-3 h-3 text-[#E28B6D]" />
                        </span>
                      </div>

                      {/* Mockup UI Graphic depending on project type */}
                      <div className="my-2 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm space-y-2.5">
                        {project.previewType === 'ecommerce' && (
                          <>
                            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                              <span className="font-mono text-[11px] font-bold text-petrol">LIVE STORE PERFORMANCE</span>
                              <span className="font-mono text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">+54% CONV</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-left">
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">Mobile Speed</span>
                                <span className="font-display font-bold text-sm text-petrol">0.32s Edge</span>
                              </div>
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">FBR Tax E-Invoice</span>
                                <span className="font-display font-bold text-sm text-emerald-600">Auto-Filed</span>
                              </div>
                            </div>
                          </>
                        )}

                        {project.previewType === 'fintech' && (
                          <>
                            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                              <span className="font-mono text-[11px] font-bold text-petrol">INVESTOR EXTRANET & SECP</span>
                              <span className="font-mono text-[10px] text-petrol font-bold bg-petrol/10 px-1.5 py-0.5 rounded">ENCRYPTED</span>
                            </div>
                            <div className="space-y-1.5 font-mono text-[11px]">
                              <div className="flex justify-between text-slate-600">
                                <span>SECP Form 29 Filing:</span>
                                <span className="text-emerald-600 font-bold">100% Compliant</span>
                              </div>
                              <div className="flex justify-between text-slate-600">
                                <span>Signoff Turnaround:</span>
                                <span className="text-petrol font-bold">3x Acceleration</span>
                              </div>
                            </div>
                          </>
                        )}

                        {project.previewType === 'mobility' && (
                          <>
                            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                              <span className="font-mono text-[11px] font-bold text-petrol">FLEET DISPATCH & PAYOUTS</span>
                              <span className="font-mono text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">60FPS NATIVE</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-left">
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">Completed Rides</span>
                                <span className="font-display font-bold text-sm text-petrol">180,000+</span>
                              </div>
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">Tax Withholding</span>
                                <span className="font-display font-bold text-sm text-petrol">Instant Sec 153</span>
                              </div>
                            </div>
                          </>
                        )}

                        {project.previewType === 'health' && (
                          <>
                            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                              <span className="font-mono text-[11px] font-bold text-petrol">DIAGNOSTIC REPORT ENGINE</span>
                              <span className="font-mono text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">2.4 MIN DELIVERY</span>
                            </div>
                            <div className="space-y-1.5 font-mono text-[11px]">
                              <div className="flex justify-between text-slate-600">
                                <span>Monthly Patients:</span>
                                <span className="text-petrol font-bold">14,000+ Active</span>
                              </div>
                              <div className="flex justify-between text-slate-600">
                                <span>WhatsApp Verification:</span>
                                <span className="text-emerald-600 font-bold">Automated 2FA</span>
                              </div>
                            </div>
                          </>
                        )}

                        {project.previewType === 'export' && (
                          <>
                            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                              <span className="font-mono text-[11px] font-bold text-petrol">CROSS-BORDER CHECKOUT</span>
                              <span className="font-mono text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">62 COUNTRIES</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-left">
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">Export Revenue</span>
                                <span className="font-display font-bold text-sm text-petrol">3.2x Growth</span>
                              </div>
                              <div className="p-2 bg-[#F8FAFC] rounded border border-slate-100">
                                <span className="text-[10px] text-slate-400 block font-mono">Currencies</span>
                                <span className="font-display font-bold text-sm text-petrol">Multi-Routing</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Title & Client */}
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-lg text-petrol leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-slate-500 text-xs line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                        {project.tags.slice(0, 3).map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom HUD: Dynamic Live Project Details & Controls */}
          <div className="w-full max-w-4xl mx-auto z-20 shrink-0">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
              
              {/* Active Project Highlight */}
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E28B6D]" />
                  <span className="font-mono text-xs font-bold text-petrol">
                    {projects[activeIdx].client}
                  </span>
                </div>
                <p className="font-display font-bold text-base sm:text-lg text-petrol">
                  {projects[activeIdx].title}
                </p>
              </div>

              {/* Quick Metrics Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
                {projects[activeIdx].metrics.map((m, mIdx) => (
                  <span
                    key={mIdx}
                    className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-petrol font-bold text-[11px]"
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Direct Pagination Dots / Selectors */}
              <div className="flex items-center gap-1.5 shrink-0">
                {projects.map((p, pIdx) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      sounds.playClick();
                      setActiveIdx(pIdx);
                    }}
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold transition-all ${
                      pIdx === activeIdx
                        ? 'bg-petrol text-white shadow-sm'
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {p.num}
                  </button>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 3. FULL PROJECT DIRECTORY & CASE SPECIFICATIONS */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
          
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Directory & Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-petrol">
              Complete Project Breakdown
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every build is designed around clean database models, sub-second latency, and verified legal standing.
            </p>
          </div>

          <div className="space-y-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="editorial-card p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 hover:border-peach/80 transition-all flex flex-col lg:flex-row justify-between gap-6"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-petrol font-bold">PROJECT {proj.num}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{proj.category}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-petrol">
                    {proj.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.metrics.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-xs font-mono font-bold text-petrol"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:self-center shrink-0">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onNavigate('/contact');
                    }}
                    className="px-5 py-2.5 rounded-lg btn-petrol text-xs font-mono font-bold inline-flex items-center gap-2"
                  >
                    <span>Build a system like this</span>
                    <ArrowRight className="w-3.5 h-3.5 text-peach" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. CALL TO ACTION: "LET'S TALK ABOUT YOUR BUSINESS" */}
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
