import React from 'react';
import { 
  CheckCircle2, AlertCircle, Clock, ShieldCheck, ChevronRight,
  TrendingUp, ArrowUpRight, BarChart2, Activity, Database,
  Search, Pill, DollarSign, Building2, UserCheck, Layers, FileText
} from 'lucide-react';

interface ScreenProps {
  mini?: boolean;
}

// 01: Acelt Adaptive Learning & Examination OS (EdTech Mobile - Indigo / Emerald / Slate)
export const AceltMobileScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#1E1B4B] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Mobile Header Bar */}
        <div className="flex items-center justify-between border-b border-indigo-900/60 pb-1">
          <span className="font-mono text-[7px] text-indigo-300 font-bold uppercase">PHYSICS · EXAM II</span>
          <span className="font-mono text-[7px] text-emerald-400 bg-emerald-950 px-1 rounded font-bold">00:42:18</span>
        </div>

        {/* Question Mockup */}
        <div className="space-y-1 my-auto">
          <div className="text-[7.5px] font-semibold text-slate-100 leading-tight">
            Q18: Calculate angular acceleration under 18.5 N·m:
          </div>
          <div className="space-y-1">
            <div className="bg-indigo-950/70 border border-indigo-800/40 px-1.5 py-0.5 rounded text-[7px] text-slate-300">
              A) 12.4 rad/s²
            </div>
            <div className="bg-indigo-600 border border-indigo-400 px-1.5 py-0.5 rounded text-[7px] text-white font-bold flex items-center justify-between">
              <span>B) 24.6 rad/s²</span>
              <span className="text-emerald-300 font-bold">✓</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-indigo-900/60 text-[7px] font-mono text-indigo-300">
          <span>Q 18 / 50</span>
          <span className="text-emerald-400 font-bold">● Offline 100%</span>
        </div>
      </div>
    );
  }

  // Expanded View
  return (
    <div className="w-full bg-[#0F0E26] text-white rounded-xl border border-indigo-900/80 p-4 sm:p-6 shadow-2xl font-sans">
      <div className="max-w-md mx-auto bg-[#18163B] rounded-2xl border-2 border-indigo-700/60 p-4 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between text-xs font-mono text-indigo-200 border-b border-indigo-900/80 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white font-semibold">Acelt Mobile Client v2.4</span>
          </div>
          <span className="bg-emerald-950 border border-emerald-500/50 text-emerald-400 px-2 py-0.5 rounded text-[11px] font-bold">
            Timer: 00:42:18
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-indigo-300 font-mono font-bold uppercase">Physics - Paper II: Mechanics</span>
            <span className="text-indigo-200 font-mono">Question 18 of 50 (36%)</span>
          </div>
          <div className="w-full bg-indigo-950 h-1.5 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full w-[36%]" />
          </div>
        </div>

        <div className="bg-[#12102E] rounded-xl p-3.5 border border-indigo-800/50 space-y-3">
          <p className="text-sm font-medium text-slate-100 leading-relaxed">
            A solid uniform flywheel of mass 2.4 kg and radius 0.25 m accelerates from rest under a constant applied torque of 18.5 N·m. Determine its angular acceleration after 4.0 seconds.
          </p>

          <div className="space-y-2 pt-1 text-xs font-mono">
            {[
              { id: 'A', text: 'α = 12.3 rad/s², ω = 49.2 rad/s', selected: false },
              { id: 'B', text: 'α = 24.6 rad/s², ω = 98.4 rad/s (Selected)', selected: true },
              { id: 'C', text: 'α = 36.9 rad/s², ω = 147.6 rad/s', selected: false },
            ].map((opt) => (
              <div
                key={opt.id}
                className={`flex items-center justify-between px-3 py-2 rounded-lg ${
                  opt.selected
                    ? 'bg-indigo-600 border border-indigo-300 text-white font-bold shadow-md'
                    : 'bg-indigo-950/60 border border-indigo-900/50 text-indigo-200'
                }`}
              >
                <span>{opt.id}. {opt.text}</span>
                {opt.selected && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] font-mono text-emerald-400">● Encrypted SQLite Storage Active</span>
          <button className="px-4 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold font-mono">
            Save & Continue →
          </button>
        </div>
      </div>
    </div>
  );
};

// 02: Acelt Central Operations & Supervisor Suite (Dark High-Density Console - Sky Blue / Crimson)
export const AceltSupervisorScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#0B0F19] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1 text-[7px] font-mono">
          <span className="text-sky-400 font-bold">PROCTOR CONSOLE</span>
          <span className="text-emerald-400 font-bold">1,420 ONLINE</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="bg-[#111827] p-1 rounded flex items-center justify-between text-[7px] border border-slate-800">
            <span className="font-mono text-slate-300">#AC-9082</span>
            <span className="text-emerald-400 font-bold">● Clean Stream</span>
            <span className="text-slate-400">38m left</span>
          </div>
          <div className="bg-[#1E1B2E] p-1 rounded flex items-center justify-between text-[7px] border border-rose-900/60">
            <span className="font-mono text-slate-300">#AC-9083</span>
            <span className="text-rose-400 font-bold">▲ Tab Blur (2s)</span>
            <span className="text-slate-400">41m left</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[7px] font-mono text-slate-400">
          <span>Integrity: 99.4%</span>
          <span className="text-sky-400">Locked</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0B0F19] text-white rounded-xl border border-slate-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#111827] border border-slate-800 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Active Test Takers</div>
          <div className="text-lg font-bold text-sky-400">1,420</div>
          <div className="text-[10px] text-emerald-400">100% Monitored</div>
        </div>
        <div className="bg-[#111827] border border-slate-800 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Flagged Incidents</div>
          <div className="text-lg font-bold text-rose-400">3 Alerts</div>
          <div className="text-[10px] text-rose-300">Priority Triaged</div>
        </div>
        <div className="bg-[#111827] border border-slate-800 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Question Banks</div>
          <div className="text-lg font-bold text-slate-200">48 Active</div>
          <div className="text-[10px] text-slate-400">AES-256 Locked</div>
        </div>
        <div className="bg-[#111827] border border-slate-800 rounded-lg p-2.5">
          <div className="text-[10px] text-slate-400">Session Integrity</div>
          <div className="text-lg font-bold text-emerald-400">99.4%</div>
          <div className="text-[10px] text-emerald-400">Board Verified</div>
        </div>
      </div>

      <div className="bg-[#111827] border border-slate-800 rounded-lg overflow-hidden text-xs">
        <div className="bg-[#1A2234] px-3 py-2 flex items-center justify-between border-b border-slate-800 text-slate-400 font-mono text-[11px]">
          <span>CANDIDATE ID</span>
          <span>COHORT</span>
          <span>BROWSER TELEMETRY</span>
          <span>STATUS</span>
        </div>
        <div className="divide-y divide-slate-800">
          {[
            { id: '#AC-9082', cohort: 'Physics Paper II', browser: 'Fullscreen Locked (Chrome Mac)', status: 'Clean Telemetry', color: 'text-emerald-400' },
            { id: '#AC-9083', cohort: 'Physics Paper II', browser: 'Focus Lost (Alt-Tab 2.1s)', status: 'Warning Sent', color: 'text-rose-400' },
            { id: '#AC-9084', cohort: 'Calculus III Core', browser: 'Fullscreen Locked (Win 11)', status: 'Clean Telemetry', color: 'text-emerald-400' },
          ].map((row, i) => (
            <div key={i} className="px-3 py-2 flex items-center justify-between font-mono text-[11px]">
              <span className="font-bold text-sky-300">{row.id}</span>
              <span className="text-slate-300">{row.cohort}</span>
              <span className="text-slate-400">{row.browser}</span>
              <span className={`font-semibold ${row.color}`}>● {row.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 03: Vantage Commercial Revenue Intelligence OS (Institutional Navy & Emerald Gold)
export const VantageRevenueScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#0F172A] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1 text-[7px] font-mono">
          <span className="text-amber-400 font-bold">VANTAGE BI</span>
          <span className="text-emerald-400 font-bold">+18.4% YoY</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xs font-bold text-white">$4.82M</span>
            <span className="text-[7.5px] text-emerald-400">GM: 41.2%</span>
          </div>

          <div className="flex items-end gap-1 h-7 pt-1">
            <div className="flex-1 bg-slate-700 rounded-t h-[40%]" />
            <div className="flex-1 bg-slate-600 rounded-t h-[60%]" />
            <div className="flex-1 bg-blue-500 rounded-t h-[75%]" />
            <div className="flex-1 bg-emerald-500 rounded-t h-[95%]" />
            <div className="flex-1 bg-amber-400 rounded-t h-[85%]" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[7px] font-mono text-slate-400">
          <span>Q4 Est: $6.1M</span>
          <span className="text-emerald-400">Leakage: -$0</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0F172A] text-white rounded-xl border border-slate-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#1E293B] border border-slate-700/60 rounded-lg p-3">
          <div className="text-[10px] text-slate-400">Net Billings</div>
          <div className="text-xl font-bold text-white">$4,821,940</div>
          <div className="text-[10px] text-emerald-400">+18.4% YoY</div>
        </div>
        <div className="bg-[#1E293B] border border-slate-700/60 rounded-lg p-3">
          <div className="text-[10px] text-slate-400">Gross Margin</div>
          <div className="text-xl font-bold text-emerald-400">41.2%</div>
          <div className="text-[10px] text-slate-300">+3.1% EBITDA</div>
        </div>
        <div className="bg-[#1E293B] border border-slate-700/60 rounded-lg p-3">
          <div className="text-[10px] text-slate-400">Q4 Forecast</div>
          <div className="text-xl font-bold text-amber-400">$6,140,000</div>
          <div className="text-[10px] text-slate-400">94.8% Confidence</div>
        </div>
        <div className="bg-[#1E293B] border border-slate-700/60 rounded-lg p-3">
          <div className="text-[10px] text-slate-400">Leakage Prevented</div>
          <div className="text-xl font-bold text-emerald-400">+$128,400</div>
          <div className="text-[10px] text-slate-400">Price Guard Active</div>
        </div>
      </div>

      <div className="bg-[#1E293B] border border-slate-700/60 rounded-lg p-3 text-xs space-y-2 font-mono">
        <div className="flex items-center justify-between text-slate-400 text-[11px] border-b border-slate-700 pb-2">
          <span>TOP SKU</span>
          <span>CATEGORY</span>
          <span>VOLUME</span>
          <span>NET SALES</span>
          <span>MARGIN</span>
        </div>
        {[
          { sku: 'SKU-9921', cat: 'Industrial Valves', vol: '4,210', rev: '$1,240,000', margin: '48.2%' },
          { sku: 'SKU-8840', cat: 'Hydraulic Couplings', vol: '8,420', rev: '$840,000', margin: '39.4%' },
          { sku: 'SKU-7412', cat: 'Pneumatic Actuators', vol: '1,890', rev: '$620,000', margin: '44.8%' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between text-[11px] py-1 border-b border-slate-700/40">
            <span className="font-bold text-amber-300">{item.sku}</span>
            <span className="text-slate-300">{item.cat}</span>
            <span className="text-slate-400">{item.vol}</span>
            <span className="text-white font-bold">{item.rev}</span>
            <span className="text-emerald-400 font-bold">{item.margin}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 04: TalentPulse Enterprise Workforce Analytics (Violet / Rose / Clean Slate)
export const TalentPulseScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#FAF5FF] text-slate-900 flex flex-col justify-between p-2 select-none font-sans text-[9px] border border-purple-200">
        <div className="flex items-center justify-between border-b border-purple-200 pb-1 text-[7px] font-mono">
          <span className="text-purple-700 font-bold">TALENTPULSE HR</span>
          <span className="text-emerald-700 font-bold">TURNOVER: 3.2%</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="flex items-baseline justify-between text-[8px] font-mono">
            <span className="text-purple-900">Total Staff:</span>
            <span className="font-bold text-slate-900">642 Active</span>
          </div>
          <div className="space-y-0.5 text-[7px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Stable (88%)</span>
              <div className="w-16 bg-purple-100 h-1 rounded overflow-hidden">
                <div className="bg-emerald-500 h-full w-[88%]" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Flight Risk (3%)</span>
              <div className="w-16 bg-purple-100 h-1 rounded overflow-hidden">
                <div className="bg-rose-500 h-full w-[12%]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-purple-200 text-[7px] font-mono text-slate-500">
          <span>Tenure: 3.4 Yrs</span>
          <span className="text-purple-700 font-bold">Comp Parity: 98%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FAF5FF] text-slate-900 rounded-xl border border-purple-200 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-white border border-purple-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] text-purple-700">Total Headcount</div>
          <div className="text-xl font-bold text-purple-950">642</div>
          <div className="text-[10px] text-emerald-600">+12 This Quarter</div>
        </div>
        <div className="bg-white border border-purple-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] text-purple-700">Annualized Turnover</div>
          <div className="text-xl font-bold text-emerald-600">3.2%</div>
          <div className="text-[10px] text-slate-500">Benchmark: 5.0%</div>
        </div>
        <div className="bg-white border border-purple-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] text-purple-700">Median Tenure</div>
          <div className="text-xl font-bold text-purple-950">3.4 Yrs</div>
          <div className="text-[10px] text-slate-500">High Loyalty</div>
        </div>
        <div className="bg-white border border-purple-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] text-purple-700">Key Staff Saved</div>
          <div className="text-xl font-bold text-emerald-600">8 Retained</div>
          <div className="text-[10px] text-slate-500">Early Pulse Signals</div>
        </div>
      </div>
    </div>
  );
};

// 05: BeanPoint Retail Demand & Yield Engine (Warm Coffee Mocha & Terracotta)
export const BeanPointDemandScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#271C19] text-[#D5A17A] flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        <div className="flex items-center justify-between border-b border-[#4A3933] pb-1 text-[7px] font-mono">
          <span className="font-bold text-white uppercase">BEANPOINT POS</span>
          <span className="bg-[#E76F51] text-white px-1 rounded font-bold">1,840 UNITS</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="text-[7px] font-mono text-slate-300">Rush: 08:30 - 10:15 AM</div>
          <div className="flex items-end gap-1 h-7">
            <div className="flex-1 bg-[#4A3933] rounded-t h-[30%]" />
            <div className="flex-1 bg-[#8D5B4C] rounded-t h-[60%]" />
            <div className="flex-1 bg-[#E76F51] rounded-t h-[100%]" />
            <div className="flex-1 bg-[#D5A17A] rounded-t h-[80%]" />
            <div className="flex-1 bg-[#4A3933] rounded-t h-[40%]" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-[#4A3933] text-[7px] font-mono">
          <span className="font-bold text-emerald-400">Waste: 1.8%</span>
          <span className="text-slate-300">Pull: OK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1F1715] text-[#F3E9E5] rounded-xl border border-[#4A3933] p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Projected Daily Units</div>
          <div className="text-xl font-bold text-white">1,840</div>
          <div className="text-[10px] text-emerald-400">±2.4% Accuracy</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Perishable Waste</div>
          <div className="text-xl font-bold text-emerald-400">1.8%</div>
          <div className="text-[10px] text-slate-400">Target &lt; 2.5%</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Morning Peak</div>
          <div className="text-xl font-bold text-[#E76F51]">08:30 - 10:15</div>
          <div className="text-[10px] text-slate-400">4 Baristas On Bar</div>
        </div>
        <div className="bg-[#2B201D] border border-[#4A3933] rounded-lg p-3">
          <div className="text-[10px] text-[#D5A17A]">Basket Affinity</div>
          <div className="text-xl font-bold text-[#D5A17A]">+38% Lift</div>
          <div className="text-[10px] text-slate-400">Flat White + Croissant</div>
        </div>
      </div>
    </div>
  );
};

// 06: Medix Dispensary Management & Batch Ledger (Clinical Cyan & Mint)
export const MedixPharmacyScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#042F2E] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        <div className="flex items-center justify-between border-b border-teal-900 pb-1 text-[7px] font-mono">
          <span className="text-teal-300 font-bold">MEDIX DISPENSARY</span>
          <span className="text-emerald-400 font-bold">FIFO QUEUE OK</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="bg-[#0F766E]/40 p-1 rounded text-[7px] font-mono text-teal-100 flex items-center justify-between border border-teal-800">
            <span>Amoxicillin 500mg</span>
            <span className="text-emerald-300 font-bold">Exp: 180d</span>
          </div>
          <div className="bg-amber-950/60 border border-amber-600/50 p-1 rounded text-[7px] font-mono text-amber-200 flex items-center justify-between">
            <span>Ciprofloxacin #BX-22</span>
            <span className="text-amber-400 font-bold">Exp: 24d (Priority)</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-teal-900 text-[7px] font-mono text-teal-300">
          <span>Dispensed: 148</span>
          <span className="text-emerald-400 font-bold">Audit 100%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#042F2E] text-white rounded-xl border border-teal-900 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="flex items-center gap-2 bg-[#0F766E]/30 p-2.5 rounded-lg border border-teal-800">
        <Search className="w-4 h-4 text-teal-300" />
        <span className="text-xs font-mono text-teal-100">
          Scan Barcode #890123849201 → Amoxicillin 500mg Clavulanate (Pfizer)
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div className="bg-[#0b3d3b] border border-teal-800 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Prescriptions Dispensed</div>
          <div className="text-xl font-bold text-white">148 Today</div>
          <div className="text-[10px] text-emerald-400">Doctor Verified</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-800 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">FIFO Expiry Warnings</div>
          <div className="text-xl font-bold text-amber-400">3 Batches</div>
          <div className="text-[10px] text-amber-300">Priority Active</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-800 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Regulatory Audit</div>
          <div className="text-xl font-bold text-emerald-400">DRAP Verified</div>
          <div className="text-[10px] text-slate-300">Digital Register</div>
        </div>
        <div className="bg-[#0b3d3b] border border-teal-800 rounded-lg p-3">
          <div className="text-[10px] text-teal-300">Auto Reorders</div>
          <div className="text-xl font-bold text-teal-200">4 POs Sent</div>
          <div className="text-[10px] text-slate-300">Direct EDI</div>
        </div>
      </div>
    </div>
  );
};

// 07: PropVal Automated Valuation & Real Estate Analytics (Dark Zinc & Luxury Bronze)
export const PropValValuationScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#18181B] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px] border border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-1 text-[7px] font-mono">
          <span className="text-amber-400 font-bold">PROPVAL AVM</span>
          <span className="text-emerald-400 font-bold">MAPE &lt; 3.8%</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="text-[7px] text-zinc-400 truncate">Sector F-7 Villa (4,200 sq.ft)</div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xs font-bold text-white">$685,000</span>
            <span className="text-[7px] text-amber-400 font-bold">96.2% Conf</span>
          </div>
          <div className="space-y-0.5 text-[7px] font-mono text-zinc-400">
            <div className="flex justify-between">
              <span>Location GIS</span>
              <span className="text-emerald-400 font-bold">+20.7%</span>
            </div>
            <div className="flex justify-between">
              <span>Gross Area</span>
              <span className="text-emerald-400 font-bold">+17.2%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-zinc-800 text-[7px] font-mono text-zinc-400">
          <span>Cap Rate: 6.8%</span>
          <span className="text-white font-bold">Comps: 18</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#18181B] text-white rounded-xl border border-zinc-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-[#27272A] p-3 rounded-lg border border-zinc-700 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-mono text-amber-400 font-bold">SUBJECT ASSET VALUATION:</span>
          <div className="text-sm font-bold text-white">4-Bedroom Executive Villa — 4,200 sq.ft, Sector F-7/2</div>
        </div>
        <div className="text-right font-mono">
          <div className="text-xl font-bold text-emerald-400">$685,000</div>
          <div className="text-[10px] text-zinc-400">90% Range: $672k — $698k</div>
        </div>
      </div>
    </div>
  );
};

// 08: EndoScan Clinical Diagnostic Decision Platform (Clinical Cobalt & Steel Blue)
export const EndoScanClinicalScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#0369A1] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        <div className="flex items-center justify-between border-b border-sky-800 pb-1 text-[7px] font-mono">
          <span className="font-bold uppercase text-white">ENDOSCAN LAB</span>
          <span className="bg-emerald-500 text-white px-1 rounded font-bold">98.4% RECALL</span>
        </div>

        <div className="space-y-1 my-auto">
          <div className="text-[7px] font-mono text-sky-200">Specimen #SPEC-2026-8819</div>
          <div className="bg-sky-950/70 p-1 rounded space-y-0.5 text-[7px] font-mono border border-sky-800">
            <div className="flex justify-between">
              <span>TSH (Serum):</span>
              <span className="font-bold text-emerald-300">2.14 mIU/L</span>
            </div>
            <div className="flex justify-between">
              <span>FT4 Free:</span>
              <span className="font-bold text-emerald-300">1.28 ng/dL</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-sky-800 text-[7px] font-mono">
          <span className="font-bold text-sky-100">Low Risk (Euthyroid)</span>
          <span className="text-emerald-300 font-bold">Signed ✓</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0B2A4A] text-white rounded-xl border border-sky-800 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      <div className="bg-sky-950/80 p-3 rounded-lg border border-sky-800 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div>
          <span className="text-xs font-mono text-sky-300 font-bold">SPECIMEN INTAKE ID:</span>
          <div className="text-sm font-bold text-white font-mono">#LAB-2026-8819 — Comprehensive Endocrine Assay</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded inline-block font-mono">
            Low Risk / Euthyroid (98.4% Sensitivity)
          </div>
        </div>
      </div>
    </div>
  );
};
