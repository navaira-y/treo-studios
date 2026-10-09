import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  BarChart3, 
  Layers, 
  Headphones, 
  BookOpen, 
  PenTool, 
  Mic, 
  Printer, 
  Coffee, 
  Mail, 
  AlertTriangle,
  Maximize2,
  X
} from 'lucide-react';

interface ScreenProps {
  mini?: boolean;
}

// =========================================================================
// LIGHTBOX MODAL WITH BACKGROUND BLUR
// =========================================================================
interface LightboxModalProps {
  src: string;
  alt: string;
  title: string;
  onClose: () => void;
}

const LightboxModal: React.FC<LightboxModalProps> = ({ src, alt, title, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-6xl max-h-[92vh] w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="w-full flex items-center justify-between pb-3 text-white px-1">
          <div className="font-mono text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>{title}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Image - Natural Uncropped Resolution */}
        <div className="relative overflow-hidden rounded-xl bg-slate-900 border border-white/10 shadow-2xl max-h-[82vh] max-w-full flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            className="max-h-[82vh] max-w-full w-auto h-auto object-contain select-none"
          />
        </div>

        {/* Bottom Helper Note */}
        <div className="pt-2 text-[11px] font-mono text-slate-400">
          Click anywhere or press Esc to close
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 01: Valery Residences - Luxury Architectural Real Estate (React / GSAP)
// =========================================================================
export const ValeryResidencesScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/valery-screen.jpg" 
          alt="Valery Residences Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#014E62]/90 via-[#014E62]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">VALERY RESIDENCES</div>
          <div className="text-[7.5px] text-slate-200">Luxury Architectural Concept · React & GSAP</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {lightboxOpen && (
        <LightboxModal
          src="/assets/projects/valery-screen.jpg"
          alt="Valery Residences UI Screen"
          title="Valery Residences — Interactive Architecture Platform"
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
        {/* Top Brand Bar */}
        <div className="p-4 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-[#014E62] shrink-0" />
            <div>
              <div className="font-serif font-bold text-sm sm:text-base text-[#014E62] tracking-wider leading-snug">
                VALERY RESIDENCES
              </div>
              <div className="text-xs text-slate-500">The Hudson Valley Collection · New York Concept</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#014E62]/10 text-[#014E62] font-semibold border border-[#014E62]/20 whitespace-nowrap">
              GSAP ScrollTrigger Pinned
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium whitespace-nowrap">
              React 18 + Tailwind
            </span>
          </div>
        </div>

        {/* Screen Visual Hero - Completely uncropped in mobile & clickable */}
        <div 
          onClick={() => setLightboxOpen(true)}
          className="relative w-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-zoom-in group"
        >
          <img 
            src="/assets/projects/valery-screen.jpg" 
            alt="Valery Residences UI Screen" 
            className="w-full h-auto max-h-[580px] object-contain transition-transform duration-200 group-hover:scale-[1.01]"
          />
          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-mono flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity shadow-md">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to zoom</span>
          </div>
        </div>

        {/* Highlights bar */}
        <div className="p-4 sm:p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs font-sans">
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-[#014E62] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#014E62]" />
              <span>Interactive Scroll Animation</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Smooth GSAP timeline choreography opening hero perspectives as the user navigates down the page.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-[#014E62] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#014E62]" />
              <span>Architectural Showcase</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              High-resolution floor plans, spatial dimension guides, and curated architectural photography.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-[#014E62] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#014E62]" />
              <span>Private Booking Flow</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Frictionless private tour scheduling modal with calendar integration and automated confirmations.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

// =========================================================================
// 02: ACELT Mobile - IELTS & English Test Preparation Mobile App (Flutter)
// Authentically rendered as a smartphone device frame
// =========================================================================
export const AceltMobileScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (mini) {
    return (
      <div className="w-full h-full bg-slate-900 rounded-xl border border-slate-700 p-1 flex flex-col relative overflow-hidden select-none">
        {/* Notch pill */}
        <div className="w-8 h-1 bg-slate-600 rounded-full mx-auto mb-1 shrink-0"></div>
        {/* Screen */}
        <div className="w-full flex-1 overflow-hidden rounded-lg relative">
          <img 
            src="/assets/projects/acelt-screen.jpg" 
            alt="ACELT Mobile Preview" 
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-1.5 text-white">
          <div className="text-[8px] font-bold tracking-wider font-mono">ACELT MOBILE</div>
          <div className="text-[6.5px] text-slate-300">Flutter & Dart · iOS/Android</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {lightboxOpen && (
        <LightboxModal
          src="/assets/projects/acelt-screen.jpg"
          alt="ACELT Mobile App Interface"
          title="ACELT Mobile — IELTS & English Exam Preparation Suite (Flutter)"
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
        {/* Top Bar with wrapped tags on mobile */}
        <div className="p-4 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#014E62] shrink-0" />
            <div>
              <div className="font-bold text-sm sm:text-base text-petrol leading-snug">
                ACELT Mobile Learning Platform
              </div>
              <div className="text-xs text-slate-500">Cross-Platform iOS & Android Exam Prep (Flutter / Dart)</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200 whitespace-nowrap">
              Target Band 8.0
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 whitespace-nowrap">
              1,800+ Active Students
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold whitespace-nowrap">
              Native Audio Playback
            </span>
          </div>
        </div>

        {/* Screen Visual: High-status authentic smartphone presentation */}
        <div className="py-8 sm:py-12 px-4 bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center justify-center">
          <div 
            onClick={() => setLightboxOpen(true)}
            className="w-full max-w-[280px] sm:max-w-[320px] rounded-[38px] border-[8px] border-slate-900 bg-black p-1 shadow-2xl relative cursor-zoom-in group"
          >
            {/* Dynamic Island Pill */}
            <div className="w-20 h-4 bg-black rounded-full mx-auto absolute top-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-800 mr-2"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900/40"></div>
            </div>

            {/* Uncropped Flutter App Screenshot */}
            <div className="rounded-[30px] overflow-hidden bg-slate-900 relative">
              <img 
                src="/assets/projects/acelt-screen.jpg" 
                alt="ACELT Mobile App Interface" 
                className="w-full h-auto block select-none transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </div>

            {/* Tap to Zoom Badge */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/85 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[11px] font-mono flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity shadow-lg whitespace-nowrap">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Click to view full screen</span>
            </div>
          </div>
        </div>

        {/* Four Skill Modules Summary */}
        <div className="p-4 sm:p-6 bg-white border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs">
          <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-center gap-2.5">
            <Headphones className="w-4 h-4 text-[#014E62]" />
            <div>
              <div className="font-bold text-slate-900">Listening</div>
              <div className="text-slate-500 text-[11px]">40 Native Audio Tracks</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <div>
              <div className="font-bold text-slate-900">Reading</div>
              <div className="text-slate-500 text-[11px]">Academic Passages</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100 flex items-center gap-2.5">
            <PenTool className="w-4 h-4 text-amber-600" />
            <div>
              <div className="font-bold text-slate-900">Writing</div>
              <div className="text-slate-500 text-[11px]">Task 1 & 2 Feedback</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center gap-2.5">
            <Mic className="w-4 h-4 text-purple-600" />
            <div>
              <div className="font-bold text-slate-900">Speaking</div>
              <div className="text-slate-500 text-[11px]">Audio Recording Cue</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// =========================================================================
// 03: ACELT Admin - Mock Test Authoring & Operations Suite (Flutter Web)
// =========================================================================
export const AceltSupervisorScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/aceltadmin-screen.jpg" 
          alt="ACELT Admin Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#014E62]/90 via-[#014E62]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">ACELT ADMIN</div>
          <div className="text-[7.5px] text-slate-200">Test Authoring CMS · Flutter Web</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {lightboxOpen && (
        <LightboxModal
          src="/assets/projects/aceltadmin-screen.jpg"
          alt="ACELT Admin Portal Dashboard"
          title="ACELT Admin — Test Authoring CMS & Student Analytics Portal (Flutter Web)"
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
        {/* Top Header */}
        <div className="p-4 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-[#014E62] shrink-0" />
            <div>
              <div className="font-bold text-sm sm:text-base text-petrol leading-snug">
                ACELT Central Operations & CMS
              </div>
              <div className="text-xs text-slate-500">Instructor Test Authoring & Proctor Portal (Flutter Web)</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200 whitespace-nowrap">
              24 Mock Exams Live
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold whitespace-nowrap">
              Role-Based Access
            </span>
          </div>
        </div>

        {/* Image - Uncropped & Clickable */}
        <div 
          onClick={() => setLightboxOpen(true)}
          className="relative w-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-zoom-in group"
        >
          <img 
            src="/assets/projects/aceltadmin-screen.jpg" 
            alt="ACELT Admin Portal Dashboard" 
            className="w-full h-auto max-h-[580px] object-contain transition-transform duration-200 group-hover:scale-[1.01]"
          />
          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-mono flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity shadow-md">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to zoom</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="p-4 sm:p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs font-sans">
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#014E62]" />
              <span>Mock Test Builder</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Create full-length timed tests by linking audio MP3s, reading texts, question pools, and answer keys.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#014E62]" />
              <span>Cohort Performance</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Aggregated band scores across student batches highlighting challenging questions and grammar weak spots.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#014E62]" />
              <span>Community Moderation</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Review and moderate student discussion threads, study tips, and essay prompts from a unified inbox.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

// =========================================================================
// 04: PharmaCore POS - Pharmacy Invoicing & Inventory Software (Java / MySQL)
// Tags wrap cleanly onto next line on mobile & image uncropped + lightbox
// =========================================================================
export const PharmaCoreScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/pharmacore-screen.jpg" 
          alt="PharmaCore POS Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#014E62]/90 via-[#014E62]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">PHARMACORE POS</div>
          <div className="text-[7.5px] text-slate-200">Point-of-Sale Billing · Java / MySQL</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {lightboxOpen && (
        <LightboxModal
          src="/assets/projects/pharmacore-screen.jpg"
          alt="PharmaCore POS Desktop Application"
          title="PharmaCore POS — Pharmacy Management & Inventory System"
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
        {/* Top Header: On mobile, tags wrap onto next line cleanly */}
        <div className="p-4 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <Printer className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <div className="font-bold text-sm sm:text-base text-petrol leading-snug">
                PharmaCore Retail Pharmacy POS
              </div>
              <div className="text-xs text-slate-500">
                Fast Invoicing & Medicine Stock Ledger (Java Swing / MySQL)
              </div>
            </div>
          </div>
          
          {/* Tags: cleanly wrapped on next line on mobile */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 whitespace-nowrap shadow-xs">
              1,248 Active SKUs
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold whitespace-nowrap shadow-xs">
              &lt; 2s Barcode Search
            </span>
          </div>
        </div>

        {/* Horizontal image: completely uncropped on mobile and clickable */}
        <div 
          onClick={() => setLightboxOpen(true)}
          className="relative w-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-zoom-in group"
        >
          <img 
            src="/assets/projects/pharmacore-screen.jpg" 
            alt="PharmaCore POS Desktop Application" 
            className="w-full h-auto max-h-[580px] object-contain transition-transform duration-200 group-hover:scale-[1.01]"
          />
          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-mono flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity shadow-md">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to zoom</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="p-4 sm:p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs font-sans">
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-600" />
              <span>Instant Stock Search</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Barcode and generic name lookup displaying shelf location, stock on hand, and batch expiry date.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <Printer className="w-4 h-4 text-emerald-600" />
              <span>Thermal Receipt Printing</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Itemized receipt printing with dosage directions, tax summary, and customer billing history in under 15 seconds.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <div className="font-bold text-petrol flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span>Daily Profit Ledger</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Automatic end-of-day revenue reconciliation computing total sales, inventory decrement, and gross margins.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

// =========================================================================
// 05: BeanPoint - Coffee Shop Sales & Demand Optimization (Python / ML)
// =========================================================================
export const BeanPointDemandScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px] border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 text-[7.5px] font-mono">
          <span className="text-amber-800 font-bold flex items-center gap-1">
            <Coffee className="w-2.5 h-2.5 text-amber-600" />
            BEANPOINT SALES
          </span>
          <span className="text-emerald-700 font-bold">33.1% MARGIN</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">Peak Morning Rush:</span>
            <span className="text-petrol font-bold">08:30 - 10:30 AM</span>
          </div>
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">Hero Driver:</span>
            <span className="text-amber-700 font-bold">Caramel Latte (72% Mgn)</span>
          </div>
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">Waste Reduction:</span>
            <span className="text-emerald-600 font-bold">-$180 / Week</span>
          </div>
        </div>

        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-amber-600 w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg p-4 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <Coffee className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <div className="font-bold text-sm sm:text-base text-petrol">BeanPoint Retail Sales & Margin Optimizer</div>
            <div className="text-xs text-slate-500">POS Transaction Analytics & Spoilage Mitigation (Python / Pandas / ML)</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200 whitespace-nowrap">
            $42,850 Cleaned Volume
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 whitespace-nowrap">
            33.1% Gross Margin
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Weekly Sales Tracked:</span>
          <div className="text-2xl font-bold text-petrol">$42,850</div>
          <span className="text-[11px] text-emerald-600 font-semibold">+18.4% vs Baseline</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Gross Margin Target:</span>
          <div className="text-2xl font-bold text-petrol">33.1%</div>
          <span className="text-[11px] text-slate-600">Menu price rebalancing</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Spoilage Reduced:</span>
          <div className="text-2xl font-bold text-emerald-700">-$240 / Week</div>
          <span className="text-[11px] text-slate-600">Dairy re-order prediction</span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-petrol">Hourly Footfall & Beverage Sales Distribution</span>
          <span className="text-slate-500">Peak: 08:30 - 10:30 AM</span>
        </div>
        
        {/* Simple Hourly Histogram */}
        <div className="h-28 w-full flex items-end gap-1.5 pt-2">
          {[30, 45, 95, 100, 75, 60, 80, 50, 40, 65, 55, 35].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div 
                className={`w-full rounded-t transition-all ${
                  val >= 90 ? 'bg-amber-600' : 'bg-slate-300'
                }`}
                style={{ height: `${val}%` }}
              />
              <span className="text-[9px] font-mono text-slate-400">
                {7 + i}h
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 06: SpamShield NLP - Email Spam & Phishing Classifier (Python / NLP)
// =========================================================================
export const SpamShieldScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px] border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 text-[7.5px] font-mono">
          <span className="text-[#014E62] font-bold flex items-center gap-1">
            <Mail className="w-2.5 h-2.5" />
            SPAMSHIELD NLP
          </span>
          <span className="text-emerald-700 font-bold">99.4% ACC</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">TF-IDF Words:</span>
            <span className="text-petrol font-bold">5,572 Vectors</span>
          </div>
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">Algorithm:</span>
            <span className="text-[#014E62] font-bold">Multinomial NB</span>
          </div>
          <div className="bg-slate-50 p-1 rounded border border-slate-200 flex justify-between">
            <span className="text-slate-600">False Positives:</span>
            <span className="text-emerald-700 font-bold">0.0% Legitimate</span>
          </div>
        </div>

        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#014E62] w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg p-4 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#014E62] shrink-0" />
          <div>
            <div className="font-bold text-sm sm:text-base text-petrol">SpamShield NLP Email Classification Gateway</div>
            <div className="text-xs text-slate-500">TF-IDF Vectorization & Multinomial Naive Bayes Detection (Python / NLTK)</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-[#014E62]/10 text-[#014E62] font-semibold border border-[#014E62]/20 whitespace-nowrap">
            99.4% Precision
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 whitespace-nowrap">
            Zero False Positives
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Processing Latency:</span>
          <div className="text-2xl font-bold text-petrol">&lt; 18ms</div>
          <span className="text-[11px] text-slate-600">Fast inline gateway proxy</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Stemming & Stopwords:</span>
          <div className="text-2xl font-bold text-[#014E62]">Porter Stemmer</div>
          <span className="text-[11px] text-slate-600">NLTK text normalization</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Legitimate Accuracy:</span>
          <div className="text-2xl font-bold text-emerald-700">100.0%</div>
          <span className="text-[11px] text-slate-600">Zero false positives</span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs space-y-2">
        <div className="flex items-center justify-between font-bold text-rose-900">
          <span className="flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            Detected Phishing Threat (Quarantined)
          </span>
          <span className="font-mono">99.4% Spam Confidence</span>
        </div>
        <p className="font-mono text-[11px] text-slate-700 bg-white p-2.5 rounded border border-rose-200">
          Subject: "URGENT: Your account requires immediate verification. Click claim reward to unlock $1,500 prize!"
        </p>
      </div>
    </div>
  );
};
