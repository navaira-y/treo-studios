import React from 'react';
import { 
  CheckCircle2, Search, Headphones, BookOpen, PenTool, Mic,
  Users, BarChart2, DollarSign, Package, ShieldCheck, Mail,
  AlertTriangle, Heart, Stethoscope, FileText
} from 'lucide-react';

interface ScreenProps {
  mini?: boolean;
}

// 01: ACELT - English Test Prep Mobile App (Flutter / Firebase - Royal Blue #0056D2)
export const AceltMobileScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#F5F6FA] text-slate-800 flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        {/* App Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-1">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-[#0056D2]" />
            <span className="font-bold text-[#0056D2] font-mono text-[8px]">ACELT</span>
          </div>
          <span className="text-[7px] font-mono bg-blue-100 text-[#0056D2] px-1 rounded font-semibold">IELTS PREP</span>
        </div>

        {/* 4 Module Grid */}
        <div className="grid grid-cols-2 gap-1 my-auto">
          <div className="bg-white p-1 rounded border border-slate-200 shadow-xs flex items-center gap-1">
            <Headphones className="w-2.5 h-2.5 text-[#0056D2]" />
            <span className="text-[7px] font-bold text-slate-700">Listening</span>
          </div>
          <div className="bg-white p-1 rounded border border-slate-200 shadow-xs flex items-center gap-1">
            <BookOpen className="w-2.5 h-2.5 text-[#0056D2]" />
            <span className="text-[7px] font-bold text-slate-700">Reading</span>
          </div>
          <div className="bg-white p-1 rounded border border-slate-200 shadow-xs flex items-center gap-1">
            <PenTool className="w-2.5 h-2.5 text-[#0056D2]" />
            <span className="text-[7px] font-bold text-slate-700">Writing</span>
          </div>
          <div className="bg-white p-1 rounded border border-slate-200 shadow-xs flex items-center gap-1">
            <Mic className="w-2.5 h-2.5 text-[#0056D2]" />
            <span className="text-[7px] font-bold text-slate-700">Speaking</span>
          </div>
        </div>

        {/* Mock Test Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[7px] font-mono">
          <span className="text-slate-500">Mock Test #03</span>
          <span className="text-[#0056D2] font-bold">Band 7.5 Target</span>
        </div>
      </div>
    );
  }

  // Expanded View
  return (
    <div className="w-full bg-[#0056D2]/5 p-4 sm:p-6 rounded-xl border border-slate-200 font-sans">
      <div className="max-w-md mx-auto bg-white rounded-3xl border-2 border-slate-300 p-4 shadow-xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <div className="text-[11px] font-mono text-slate-400">WELCOME BACK</div>
            <div className="text-sm font-bold text-slate-900">Arslan Khalid</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0056D2] text-xs font-mono font-bold">
            Target: Band 8.0
          </span>
        </div>

        {/* 4 Skill Modules */}
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Preparation Modules</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-[#F5F6FA] border border-slate-200 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0056D2] text-white flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Listening</div>
                <div className="text-[10px] text-slate-500">4 Sections · 40 Qs</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F5F6FA] border border-slate-200 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0056D2] text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Reading</div>
                <div className="text-[10px] text-slate-500">3 Passages · 60m</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F5F6FA] border border-slate-200 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0056D2] text-white flex items-center justify-center">
                <PenTool className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Writing</div>
                <div className="text-[10px] text-slate-500">Task 1 & Task 2</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F5F6FA] border border-slate-200 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0056D2] text-white flex items-center justify-center">
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Speaking</div>
                <div className="text-[10px] text-slate-500">Part 1, 2 & 3</div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Length Mock Test CTA */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#0056D2] to-[#2563EB] text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-bold">Full Mock Test #03</div>
            <div className="text-[10px] text-blue-100">Timed practice · Official scoring</div>
          </div>
          <button className="px-3 py-1 rounded-lg bg-white text-[#0056D2] text-xs font-bold font-mono">
            Start Exam
          </button>
        </div>

        {/* Community & Report */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-1">
          <span>Community: 1,420 Active Posts</span>
          <span className="text-[#0056D2] font-bold">Latest Score: 7.5</span>
        </div>
      </div>
    </div>
  );
};

// 02: ACELT Admin - Content & Student Management Portal (Flutter Web - #0056D2)
export const AceltSupervisorScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#1E293B] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-slate-700 pb-1 text-[7.5px] font-mono">
          <span className="text-blue-400 font-bold">ACELT ADMIN</span>
          <span className="text-emerald-400">CMS ACTIVE</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="bg-slate-800 p-1 rounded flex items-center justify-between text-[7px] font-mono">
            <span className="text-slate-300">Mock Tests:</span>
            <span className="text-blue-300 font-bold">24 Published</span>
          </div>
          <div className="bg-slate-800 p-1 rounded flex items-center justify-between text-[7px] font-mono">
            <span className="text-slate-300">Active Students:</span>
            <span className="text-emerald-400 font-bold">1,890 Users</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-700 text-[7px] font-mono text-slate-400">
          <span>Modules: L / R / W / S</span>
          <span className="text-blue-400">Firestore OK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0F172A] text-white rounded-xl border border-slate-700 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Top Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Total Enrolled Students</div>
          <div className="text-lg font-bold text-white">1,890</div>
          <div className="text-[10px] text-emerald-400">+124 This Month</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Active Mock Tests</div>
          <div className="text-lg font-bold text-blue-400">24 Tests</div>
          <div className="text-[10px] text-slate-300">IELTS Academic & General</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Community Posts</div>
          <div className="text-lg font-bold text-purple-400">3,420</div>
          <div className="text-[10px] text-slate-400">Moderated Daily</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Average Band Score</div>
          <div className="text-lg font-bold text-emerald-400">7.2 Band</div>
          <div className="text-[10px] text-emerald-400">Cohort Benchmark</div>
        </div>
      </div>

      {/* Mock Test Builder & Content Table */}
      <div className="bg-slate-800/60 border border-slate-700 rounded-lg overflow-hidden text-xs font-mono">
        <div className="bg-slate-800 px-3 py-2 flex items-center justify-between border-b border-slate-700 text-slate-400 text-[11px]">
          <span>TEST TITLE</span>
          <span>MODULE</span>
          <span>QUESTIONS</span>
          <span>COMPLETIONS</span>
          <span>STATUS</span>
        </div>
        <div className="divide-y divide-slate-700/50">
          {[
            { title: 'IELTS Academic Full Test #4', module: 'All 4 Sections', q: '40 Qs / 60m', c: '412 submissions', status: 'Live', color: 'text-emerald-400' },
            { title: 'Listening Section 2: University Campus', module: 'Listening', q: '10 Qs / Audio', c: '890 submissions', status: 'Live', color: 'text-emerald-400' },
            { title: 'Academic Reading: Climate Adaptation', module: 'Reading', q: '13 Qs / Passage', c: '670 submissions', status: 'Live', color: 'text-emerald-400' },
          ].map((row, i) => (
            <div key={i} className="px-3 py-2 flex items-center justify-between text-[11px]">
              <span className="font-bold text-white">{row.title}</span>
              <span className="text-blue-300">{row.module}</span>
              <span className="text-slate-400">{row.q}</span>
              <span className="text-slate-300">{row.c}</span>
              <span className={`font-semibold ${row.color}`}>● {row.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 03: PharmaCore - Pharmacy Management & POS System (Java / MySQL - Clinical Emerald #0F766E)
export const MedixPharmacyScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#042F2E] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-teal-800 pb-1 text-[7.5px] font-mono">
          <span className="text-teal-300 font-bold">PHARMACORE POS</span>
          <span className="text-emerald-400 font-bold">$18,420 SALES</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="bg-teal-950 p-1 rounded border border-teal-800 flex justify-between">
            <span className="text-slate-200">Total Medicines:</span>
            <span className="text-teal-300 font-bold">1,248 Stock</span>
          </div>
          <div className="bg-teal-950 p-1 rounded border border-teal-800 flex justify-between">
            <span className="text-slate-200">Active Staff:</span>
            <span className="text-white font-bold">6 Cashiers</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-teal-800 text-[7px] font-mono text-teal-300">
          <span>Billing Terminal #01</span>
          <span className="text-emerald-400 font-bold">MySQL Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#042F2E] text-white rounded-xl border border-teal-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Top Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#0b3d3b] border border-teal-700/60 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Total Medicine SKUs</div>
          <div className="text-xl font-bold text-white">1,248</div>
          <div className="text-[10px] text-teal-200">Catalog Inventory</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-700/60 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Today's Invoices</div>
          <div className="text-xl font-bold text-emerald-400">142 Orders</div>
          <div className="text-[10px] text-slate-300">POS Terminal Active</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-700/60 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Monthly Profit / Sales</div>
          <div className="text-xl font-bold text-amber-300">$18,420</div>
          <div className="text-[10px] text-emerald-400">+14.2% Growth</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-700/60 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Low Stock Alerts</div>
          <div className="text-xl font-bold text-rose-400">4 Items</div>
          <div className="text-[10px] text-rose-300">Reorder Required</div>
        </div>
      </div>

      {/* POS Billing & Medicine Stock Table */}
      <div className="bg-[#0b3d3b]/90 border border-teal-700/60 rounded-lg p-3 text-xs space-y-2 font-mono">
        <div className="flex items-center justify-between text-teal-300 text-[11px] border-b border-teal-700 pb-2">
          <span>MEDICINE NAME</span>
          <span>CATEGORY</span>
          <span>UNIT PRICE</span>
          <span>STOCK QTY</span>
          <span>EXPIRY DATE</span>
        </div>
        {[
          { name: 'Augmentin 625mg Tab', cat: 'Antibiotic', price: '$12.50', stock: '240 packs', exp: '2027-04-15' },
          { name: 'Panadol Extra 500mg', cat: 'Analgesic', price: '$3.20', stock: '480 packs', exp: '2026-11-20' },
          { name: 'Brufen 400mg Syrup', cat: 'Anti-inflammatory', price: '$4.80', stock: '120 bottles', exp: '2026-08-30' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between text-[11px] py-1 border-b border-teal-800">
            <span className="font-bold text-white">{item.name}</span>
            <span className="text-teal-200">{item.cat}</span>
            <span className="text-amber-300 font-bold">{item.price}</span>
            <span className="text-slate-300">{item.stock}</span>
            <span className="text-slate-400">{item.exp}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 04: BeanPoint - Coffee Shop Sales & Profit Optimization Engine (Python / Data Science - Mocha & Amber)
export const BeanPointDemandScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#271C19] text-[#D5A17A] flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-[#4A3933] pb-1 text-[7.5px] font-mono">
          <span className="font-bold text-white uppercase">BEANPOINT PROFIT</span>
          <span className="bg-[#D5A17A] text-[#271C19] px-1 rounded font-bold">+33% MARGIN</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="flex justify-between">
            <span className="text-slate-300">Total Sales:</span>
            <span className="text-white font-bold">$42,850</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Net Profit:</span>
            <span className="text-emerald-400 font-bold">$14,200</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-[#4A3933] text-[7px] font-mono">
          <span className="text-[#D5A17A]">Peak: 08:30 - 10:30 AM</span>
          <span className="text-emerald-400">Zero Waste</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1F1715] text-[#F3E9E5] rounded-xl border border-[#4A3933] p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Total Period Sales</div>
          <div className="text-xl font-bold text-white">$42,850</div>
          <div className="text-[10px] text-emerald-400">Cleaned Transaction Data</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Net Realized Profit</div>
          <div className="text-xl font-bold text-emerald-400">$14,200</div>
          <div className="text-[10px] text-slate-300">33.1% Profit Margin</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Highest Profit Product</div>
          <div className="text-xl font-bold text-amber-300">Caramel Latte</div>
          <div className="text-[10px] text-slate-400">72% Gross Margin</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Loss Mitigation</div>
          <div className="text-xl font-bold text-[#E76F51]">-$180 Cut</div>
          <div className="text-[10px] text-emerald-400">Pastry Spoilage Saved</div>
        </div>
      </div>
    </div>
  );
};

// 05: PropVal - Real Estate Price Prediction & Analysis Engine (Python / Machine Learning - Dark Zinc)
export const PropValValuationScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#18181B] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px] border border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-1 text-[7.5px] font-mono">
          <span className="text-amber-400 font-bold">PROPVAL ML</span>
          <span className="text-emerald-400 font-bold">R² = 0.89</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="text-zinc-300">Predicted Valuation:</div>
          <div className="text-xs font-bold text-white">$348,000</div>
          <div className="flex justify-between text-zinc-400">
            <span>Area (3,200 sq.ft):</span>
            <span className="text-emerald-400 font-bold">+38%</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-zinc-800 text-[7px] font-mono text-zinc-400">
          <span>Random Forest + GBDT</span>
          <span className="text-amber-400">Verified</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#18181B] text-white rounded-xl border border-zinc-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-[#27272A] p-3 rounded-lg border border-zinc-700 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-mono text-amber-400 font-bold">MACHINE LEARNING APPRAISAL:</span>
          <div className="text-sm font-bold text-white font-mono">Single Family Home — 3,200 sq.ft, 4 Bed, 3 Bath</div>
        </div>
        <div className="text-right font-mono">
          <div className="text-xl font-bold text-emerald-400">$348,000</div>
          <div className="text-[10px] text-zinc-400">Gradient Boosting Prediction</div>
        </div>
      </div>
    </div>
  );
};

// 06: ThyroScan - Thyroid Disease Screening & ML Diagnostic Tool (Scikit-Learn - Slate / Sky)
export const EndoScanClinicalScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#0F172A] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-slate-700 pb-1 text-[7.5px] font-mono">
          <span className="text-sky-400 font-bold">THYROSCAN ML</span>
          <span className="text-emerald-400 font-bold">97.4% ACC</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="flex justify-between">
            <span className="text-slate-300">TSH Level:</span>
            <span className="text-white font-bold">2.1 μIU/mL</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">T3 Serum:</span>
            <span className="text-white font-bold">1.8 nmol/L</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Prediction:</span>
            <span className="text-emerald-400 font-bold">Negative (Normal)</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-700 text-[7px] font-mono text-slate-400">
          <span>Random Forest API</span>
          <span className="text-sky-400">FastAPI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0F172A] text-white rounded-xl border border-slate-700 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700 flex flex-wrap items-center justify-between gap-2 shadow-sm font-mono">
        <div>
          <span className="text-xs text-sky-400 font-bold">BLOOD TEST SCREENING API:</span>
          <div className="text-sm font-bold text-white">Assay Panel: TSH, T3, TT4, FTI, T4U</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded inline-block">
            Result: Negative / Euthyroid (97.4% Confidence)
          </div>
        </div>
      </div>
    </div>
  );
};

// 07: OncoClass - Breast Cancer Malignancy Classifier (Machine Learning / FNA Biopsy - Rose / Slate)
export const OncoClassScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#1C1917] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-stone-800 pb-1 text-[7.5px] font-mono">
          <span className="text-rose-400 font-bold">ONCOCLASS ML</span>
          <span className="text-emerald-400 font-bold">AUC: 0.988</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="text-stone-300">Biopsy FNA Analysis:</div>
          <div className="text-xs font-bold text-emerald-400">Benign (98.2%)</div>
          <div className="flex justify-between text-stone-400">
            <span>Radius / Texture:</span>
            <span className="text-stone-200">Normal Bounds</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-stone-800 text-[7px] font-mono text-stone-400">
          <span>Random Forest + SVM</span>
          <span className="text-rose-400">Wisconsin Data</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1C1917] text-white rounded-xl border border-stone-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-stone-900 p-3 rounded-lg border border-stone-700 flex flex-wrap items-center justify-between gap-2 shadow-sm font-mono">
        <div>
          <span className="text-xs text-rose-400 font-bold">FINE NEEDLE ASPIRATE BIOPSY ANALYSIS:</span>
          <div className="text-sm font-bold text-white">Mean Radius, Texture, Perimeter, Area, Smoothness</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded inline-block">
            Prediction: Benign Tumor (98.2% Probability)
          </div>
        </div>
      </div>
    </div>
  );
};

// 08: SpamShield - NLP Email & Message Spam Classifier (NLP / Scikit-Learn - Indigo / Emerald)
export const SpamShieldScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#111827] text-white flex flex-col justify-between p-2 select-none font-sans text-[8.5px]">
        <div className="flex items-center justify-between border-b border-gray-800 pb-1 text-[7.5px] font-mono">
          <span className="text-indigo-400 font-bold">SPAMSHIELD NLP</span>
          <span className="text-rose-400 font-bold">99.4% SPAM</span>
        </div>

        <div className="space-y-1 my-auto font-mono text-[7px]">
          <div className="text-slate-300 truncate">"You have won $1,000 cash..."</div>
          <div className="bg-rose-950/60 border border-rose-800/60 p-0.5 rounded text-rose-300">
            Trigger: "won", "cash", "claim"
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-gray-800 text-[7px] font-mono text-slate-400">
          <span>TF-IDF + Naive Bayes</span>
          <span className="text-emerald-400">Zero False Pos</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#111827] text-white rounded-xl border border-gray-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 flex flex-wrap items-center justify-between gap-2 shadow-sm font-mono">
        <div>
          <span className="text-xs text-indigo-400 font-bold">NLP MESSAGE TEXT CLASSIFIER:</span>
          <div className="text-sm font-bold text-white">TF-IDF Vectorizer + Multinomial Naive Bayes</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2.5 py-1 rounded inline-block">
            Result: 99.4% Spam Probability Detected
          </div>
        </div>
      </div>
    </div>
  );
};

// Aliases matching project IDs
export const PharmaCoreScreen = MedixPharmacyScreen;
export const ThyroScanScreen = EndoScanClinicalScreen;

