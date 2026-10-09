import React from 'react';
import { 
  Building2, 
  Sparkles, 
  Search, 
  Plus, 
  CheckCircle2, 
  Clock, 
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
  AlertTriangle 
} from 'lucide-react';

interface ScreenProps {
  mini?: boolean;
}

// =========================================================================
// 01: Valery Residences - Luxury Architectural Real Estate (React / GSAP)
// Uses clean white background & authentic real UI screen image
// =========================================================================
export const ValeryResidencesScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/valery-screen.jpg" 
          alt="Valery Residences Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#061838]/90 via-[#061838]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">VALERY RESIDENCES</div>
          <div className="text-[7.5px] text-slate-200">Luxury Architectural Concept · React & GSAP</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
      {/* Top Brand Bar */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
        <div className="flex items-center gap-3">
          <Building2 className="w-5 h-5 text-[#014E62]" />
          <div>
            <div className="font-serif font-bold text-base text-[#014E62] tracking-wider">VALERY RESIDENCES</div>
            <div className="text-xs text-slate-500">The Hudson Valley Collection · New York Concept</div>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-[#014E62]/10 text-[#014E62] font-semibold border border-[#014E62]/20">
            GSAP ScrollTrigger Pinned
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
            React 18 + Tailwind
          </span>
        </div>
      </div>

      {/* Screen Visual Hero */}
      <div className="relative w-full aspect-[16/9] max-h-[520px] overflow-hidden bg-slate-100">
        <img 
          src="/assets/projects/valery-screen.jpg" 
          alt="Valery Residences UI Screen" 
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Highlights bar */}
      <div className="p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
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
  );
};

// =========================================================================
// 02: ACELT Mobile - IELTS & English Test Preparation Mobile App (Flutter)
// Clean white mobile layout with actual UI capture
// =========================================================================
export const AceltMobileScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/acelt-screen.jpg" 
          alt="ACELT Mobile Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#061838]/90 via-[#061838]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">ACELT MOBILE</div>
          <div className="text-[7.5px] text-slate-200">IELTS Prep Suite · Flutter & Firebase</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
      {/* Top Bar */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-[#0056D2]" />
          <div>
            <div className="font-bold text-base text-[#061838]">ACELT Mobile Learning Platform</div>
            <div className="text-xs text-slate-500">Cross-Platform iOS & Android Exam Prep (Flutter / Dart)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0056D2] font-semibold border border-blue-200">
            Target Band 8.0
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
            1,800+ Active Students
          </span>
        </div>
      </div>

      {/* Screen Visual */}
      <div className="relative w-full aspect-[16/9] max-h-[520px] overflow-hidden bg-slate-100 flex items-center justify-center">
        <img 
          src="/assets/projects/acelt-screen.jpg" 
          alt="ACELT Mobile App Interface" 
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Four Skill Modules Summary */}
      <div className="p-6 bg-white border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-center gap-2.5">
          <Headphones className="w-4 h-4 text-[#0056D2]" />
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
  );
};

// =========================================================================
// 03: ACELT Admin - Mock Test Authoring & Operations Suite (Flutter Web)
// Clean white SaaS admin portal
// =========================================================================
export const AceltSupervisorScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/aceltadmin-screen.jpg" 
          alt="ACELT Admin Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#061838]/90 via-[#061838]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">ACELT ADMIN</div>
          <div className="text-[7.5px] text-slate-200">Mock Test CMS · Flutter Web</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5 text-[#0056D2]" />
          <div>
            <div className="font-bold text-base text-[#061838]">ACELT Central Operations & CMS</div>
            <div className="text-xs text-slate-500">Instructor Test Authoring & Proctor Portal (Flutter Web)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0056D2] font-semibold border border-blue-200">
            24 Mock Exams Live
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
            Role-Based Access
          </span>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-[520px] overflow-hidden bg-slate-100">
        <img 
          src="/assets/projects/aceltadmin-screen.jpg" 
          alt="ACELT Admin Portal Dashboard" 
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#0056D2]" />
            <span>Mock Test Builder</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Create full-length timed tests by linking audio MP3s, reading texts, question pools, and answer keys.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#0056D2]" />
            <span>Cohort Performance</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Aggregated band scores across student batches highlighting challenging questions and grammar weak spots.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0056D2]" />
            <span>Community Moderation</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Review and moderate student discussion threads, study tips, and essay prompts from a unified inbox.
          </p>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 04: PharmaCore POS - Pharmacy Invoicing & Inventory Software (Java / MySQL)
// Clean white / light clinical theme
// =========================================================================
export const PharmaCoreScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white flex flex-col relative overflow-hidden select-none">
        <img 
          src="/assets/projects/pharmacore-screen.jpg" 
          alt="PharmaCore POS Preview" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#061838]/90 via-[#061838]/40 to-transparent p-2 text-white">
          <div className="text-[9px] font-bold tracking-wider font-mono">PHARMACORE POS</div>
          <div className="text-[7.5px] text-slate-200">Point-of-Sale Billing · Java / MySQL</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
        <div className="flex items-center gap-3">
          <Printer className="w-5 h-5 text-emerald-600" />
          <div>
            <div className="font-bold text-base text-[#061838]">PharmaCore Retail Pharmacy POS</div>
            <div className="text-xs text-slate-500">Fast Invoicing & Medicine Stock Ledger (Java Swing / MySQL)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
            1,248 Active SKUs
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
            &lt; 2s Barcode Search
          </span>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] max-h-[520px] overflow-hidden bg-slate-100">
        <img 
          src="/assets/projects/pharmacore-screen.jpg" 
          alt="PharmaCore POS Desktop Application" 
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="p-6 bg-white border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <Search className="w-4 h-4 text-emerald-600" />
            <span>Instant Stock Search</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Barcode and generic name lookup displaying shelf location, stock on hand, and batch expiry date.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <Printer className="w-4 h-4 text-emerald-600" />
            <span>Thermal Receipt Printing</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Itemized receipt printing with dosage directions, tax summary, and customer billing history in under 15 seconds.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="font-bold text-[#061838] flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span>Daily Profit Ledger</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Automatic end-of-day revenue reconciliation computing total sales, inventory decrement, and gross margins.
          </p>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 05: BeanPoint - Coffee Shop Sales & Demand Optimization (Python / ML)
// Clean white / warm mocha theme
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
            <span className="text-[#061838] font-bold">08:30 - 10:30 AM</span>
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
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <Coffee className="w-5 h-5 text-amber-600" />
          <div>
            <div className="font-bold text-base text-[#061838]">BeanPoint Retail Sales & Margin Optimizer</div>
            <div className="text-xs text-slate-500">POS Transaction Analytics & Spoilage Mitigation (Python / Pandas / ML)</div>
          </div>
        </div>
        <div className="font-mono text-xs px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
          $42,850 Cleaned Volume
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Overall Gross Margin:</span>
          <div className="text-2xl font-bold text-emerald-700">33.1%</div>
          <span className="text-[11px] text-slate-600">+$2,480 net profit identified</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Morning Rush Forecast:</span>
          <div className="text-2xl font-bold text-[#061838]">08:30 - 10:30 AM</div>
          <span className="text-[11px] text-slate-600">Barista scheduling optimized</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Perishable Waste Cut:</span>
          <div className="text-2xl font-bold text-amber-700">-$180 / Wk</div>
          <span className="text-[11px] text-slate-600">Daily bakery batch rightsizing</span>
        </div>
      </div>

      {/* Menu Performance Table */}
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F8FAFC] border-b border-slate-200 font-mono text-slate-600">
            <tr>
              <th className="p-3">Product Name</th>
              <th className="p-3">Category</th>
              <th className="p-3 text-right">Price</th>
              <th className="p-3 text-right">Cost</th>
              <th className="p-3 text-right">Gross Margin</th>
              <th className="p-3 text-right">Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-sans">
            <tr>
              <td className="p-3 font-semibold text-[#061838]">Caramel Latte (L)</td>
              <td className="p-3 text-slate-600">Hot Beverage</td>
              <td className="p-3 text-right font-mono">$5.40</td>
              <td className="p-3 text-right font-mono">$1.51</td>
              <td className="p-3 text-right font-mono text-emerald-700 font-bold">72.0%</td>
              <td className="p-3 text-right font-semibold text-emerald-700">Hero Promo</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-[#061838]">Cold Brew (16oz)</td>
              <td className="p-3 text-slate-600">Cold Beverage</td>
              <td className="p-3 text-right font-mono">$4.80</td>
              <td className="p-3 text-right font-mono">$1.15</td>
              <td className="p-3 text-right font-mono text-emerald-700 font-bold">76.0%</td>
              <td className="p-3 text-right font-semibold text-emerald-700">High Margin</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-[#061838]">Almond Croissant</td>
              <td className="p-3 text-slate-600">Bakery / Perishable</td>
              <td className="p-3 text-right font-mono">$4.20</td>
              <td className="p-3 text-right font-mono">$3.10</td>
              <td className="p-3 text-right font-mono text-amber-700 font-bold">26.2%</td>
              <td className="p-3 text-right font-semibold text-amber-700">Reduce Batch</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// =========================================================================
// 06: SpamShield NLP - Email Spam & Phishing Classifier (Python / NLP)
// Clean white / petrol security theme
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
            <span className="text-[#014E62] font-bold">5,572 Vectors</span>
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
    <div className="w-full bg-white text-slate-900 font-sans border border-slate-200 rounded-xl overflow-hidden shadow-lg p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#014E62]" />
          <div>
            <div className="font-bold text-base text-[#014E62]">SpamShield NLP Email Classification Gateway</div>
            <div className="text-xs text-slate-500">TF-IDF Vectorization & Multinomial Naive Bayes Detection (Python / NLTK)</div>
          </div>
        </div>
        <div className="font-mono text-xs px-3 py-1 rounded-full bg-[#014E62]/10 text-[#014E62] font-semibold border border-[#014E62]/20">
          99.4% Precision
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="text-slate-500">Processing Latency:</span>
          <div className="text-2xl font-bold text-[#014E62]">&lt; 18ms</div>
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
        <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">TF-IDF: urgent (0.42)</span>
          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">TF-IDF: reward (0.38)</span>
          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">TF-IDF: prize (0.35)</span>
        </div>
      </div>
    </div>
  );
};
