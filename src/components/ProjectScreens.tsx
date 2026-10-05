import React from 'react';
import { 
  CheckCircle2, AlertCircle, Clock, ShieldCheck, ChevronRight,
  TrendingUp, ArrowUpRight, BarChart2, Activity, Database,
  Search, Pill, DollarSign, Building2, UserCheck, Layers, FileText
} from 'lucide-react';

interface ScreenProps {
  mini?: boolean;
}

// 01: Acelt Adaptive Learning & Examination OS (Flutter Mobile)
export const AceltMobileScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-slate-900 text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Mobile Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-1">
          <span className="font-mono text-[7px] text-[#FAAA8C] font-semibold">EXAM: PHYS-201</span>
          <span className="font-mono text-[7px] text-emerald-400 bg-emerald-950/60 px-1 rounded">00:42:18</span>
        </div>

        {/* Question Mockup */}
        <div className="space-y-1 my-auto">
          <div className="text-[8px] font-semibold text-slate-200 leading-tight">
            Q18: Calculate angular acceleration under 18.5 N·m torque:
          </div>
          <div className="space-y-1">
            <div className="bg-slate-800/80 px-1.5 py-0.5 rounded text-[7px] text-slate-300 flex items-center justify-between">
              <span>A) 12.4 rad/s²</span>
            </div>
            <div className="bg-[#014E62] border border-[#FAAA8C]/50 px-1.5 py-0.5 rounded text-[7px] text-white font-bold flex items-center justify-between">
              <span>B) 24.6 rad/s²</span>
              <span className="text-[#FAAA8C]">✓</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[7px] font-mono text-slate-400">
          <span>Q 18 / 50</span>
          <span className="text-[#FAAA8C] font-bold">● Offline Sync OK</span>
        </div>
      </div>
    );
  }

  // Expanded View for Modal
  return (
    <div className="w-full bg-[#03131A] text-white rounded-xl border border-slate-700/60 p-4 sm:p-6 shadow-2xl font-sans">
      {/* Mobile Frame Container */}
      <div className="max-w-md mx-auto bg-slate-900 rounded-2xl border-2 border-slate-700 p-4 space-y-4 shadow-inner">
        {/* Device Status Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-white font-semibold">Acelt Exam Client v2.4</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 px-2 py-0.5 rounded text-[11px] font-bold">
              Time: 00:42:18
            </span>
          </div>
        </div>

        {/* Subject & Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#FAAA8C] font-mono font-bold uppercase">Physics - Paper II: Mechanics</span>
            <span className="text-slate-400 font-mono">Question 18 of 50 (36%)</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#FAAA8C] h-full w-[36%]" />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60 space-y-3">
          <p className="text-sm font-medium text-slate-100 leading-relaxed">
            A solid uniform flywheel of mass 2.4 kg and radius 0.25 m accelerates from rest under a constant applied torque of 18.5 N·m. Determine its angular acceleration and resultant velocity after 4.0 seconds.
          </p>

          {/* Options */}
          <div className="space-y-2 pt-1 text-xs">
            {[
              { id: 'A', text: 'α = 12.3 rad/s², ω = 49.2 rad/s', selected: false },
              { id: 'B', text: 'α = 24.6 rad/s², ω = 98.4 rad/s (Selected)', selected: true },
              { id: 'C', text: 'α = 36.9 rad/s², ω = 147.6 rad/s', selected: false },
              { id: 'D', text: 'α = 18.5 rad/s², ω = 74.0 rad/s', selected: false },
            ].map((opt) => (
              <div
                key={opt.id}
                className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
                  opt.selected
                    ? 'bg-[#014E62] border border-[#FAAA8C] text-white font-semibold shadow-sm'
                    : 'bg-slate-900/60 border border-slate-700/50 text-slate-300'
                }`}
              >
                <span>{opt.id}. {opt.text}</span>
                {opt.selected && <CheckCircle2 className="w-4 h-4 text-[#FAAA8C]" />}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <button className="px-3 py-1.5 rounded bg-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-700">
            Flag for Review
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-emerald-400">● Caching 100% Offline</span>
            <button className="px-4 py-1.5 rounded bg-[#FAAA8C] text-[#014E62] text-xs font-bold font-mono">
              Save & Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 02: Acelt Central Operations & Supervisor Suite (Web CRM)
export const AceltSupervisorScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#012833] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Admin Bar */}
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-1 text-[7px] font-mono">
          <span className="text-peach font-bold">SUPERVISOR OS</span>
          <span className="text-emerald-400">LIVE: 1,420 ONLINE</span>
        </div>

        {/* Mini Table Rows */}
        <div className="space-y-1 my-auto">
          <div className="bg-black/30 p-1 rounded flex items-center justify-between text-[7px]">
            <span className="font-mono text-slate-300">#AC-9082</span>
            <span className="text-emerald-400 font-bold">● Clean Stream</span>
            <span className="text-slate-400">38m left</span>
          </div>
          <div className="bg-black/30 p-1 rounded flex items-center justify-between text-[7px]">
            <span className="font-mono text-slate-300">#AC-9083</span>
            <span className="text-peach font-bold">▲ Tab Blur (2s)</span>
            <span className="text-slate-400">41m left</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-700/60 text-[7px] font-mono text-slate-400">
          <span>Audit Log Active</span>
          <span className="text-emerald-400">Integrity: 99.4%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#01232C] text-white rounded-xl border border-slate-700 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Top Console Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-black/40 border border-white/10 rounded-lg p-2.5">
          <div className="text-[10px] font-mono text-slate-400">Active Candidates</div>
          <div className="text-lg font-bold text-white font-mono">1,420</div>
          <div className="text-[10px] text-emerald-400">100% Sessions Monitored</div>
        </div>
        <div className="bg-black/40 border border-white/10 rounded-lg p-2.5">
          <div className="text-[10px] font-mono text-slate-400">Flagged Events</div>
          <div className="text-lg font-bold text-peach font-mono">3 Incidents</div>
          <div className="text-[10px] text-peach">2 Blurs, 1 Multi-Face</div>
        </div>
        <div className="bg-black/40 border border-white/10 rounded-lg p-2.5">
          <div className="text-[10px] font-mono text-slate-400">Question Banks</div>
          <div className="text-lg font-bold text-white font-mono">48 Active</div>
          <div className="text-[10px] text-slate-400">Encrypted AES-256</div>
        </div>
        <div className="bg-black/40 border border-white/10 rounded-lg p-2.5">
          <div className="text-[10px] font-mono text-slate-400">Integrity Index</div>
          <div className="text-lg font-bold text-emerald-400 font-mono">99.4%</div>
          <div className="text-[10px] text-emerald-400">Certified by Exam Board</div>
        </div>
      </div>

      {/* Live Candidate Stream Telemetry Table */}
      <div className="bg-black/30 border border-white/10 rounded-lg overflow-hidden text-xs">
        <div className="bg-black/60 px-3 py-2 flex items-center justify-between border-b border-white/10 text-slate-400 font-mono text-[11px]">
          <span>CANDIDATE ID</span>
          <span>EXAM COHORT</span>
          <span>BROWSER TELEMETRY</span>
          <span>INTEGRITY STATUS</span>
          <span>ACTION</span>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { id: '#AC-9082', cohort: 'Physics Paper II', browser: 'Fullscreen Locked (Chrome Mac)', status: 'Clean Telemetry', statusColor: 'text-emerald-400' },
            { id: '#AC-9083', cohort: 'Physics Paper II', browser: 'Focus Lost (Alt-Tab 2.1s)', status: 'Warning Issued', statusColor: 'text-peach' },
            { id: '#AC-9084', cohort: 'Calculus III Core', browser: 'Fullscreen Locked (Win 11)', status: 'Clean Telemetry', statusColor: 'text-emerald-400' },
            { id: '#AC-9085', cohort: 'Organic Chemistry', browser: 'Fullscreen Locked (Chrome Linux)', status: 'Clean Telemetry', statusColor: 'text-emerald-400' },
          ].map((row, i) => (
            <div key={i} className="px-3 py-2 flex items-center justify-between font-mono text-[11px] hover:bg-white/5">
              <span className="font-bold text-white">{row.id}</span>
              <span className="text-slate-300">{row.cohort}</span>
              <span className="text-slate-400">{row.browser}</span>
              <span className={`font-semibold ${row.statusColor}`}>● {row.status}</span>
              <button className="px-2 py-0.5 rounded bg-white/10 text-slate-200 hover:bg-peach hover:text-petrol transition-colors text-[10px]">
                Inspect Stream
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 03: Vantage Commercial Revenue Intelligence OS (Power BI / Sales)
export const VantageRevenueScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#001D24] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-1 text-[7px] font-mono">
          <span className="text-[#FAAA8C] font-bold">VANTAGE BI</span>
          <span className="text-emerald-400">+18.4% YOY</span>
        </div>

        {/* Metrics & Bar Chart */}
        <div className="space-y-1.5 my-auto">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold font-mono text-white">$4.82M</span>
            <span className="text-[7px] font-mono text-slate-400">GM: 41.2%</span>
          </div>

          {/* Miniature Revenue Bars */}
          <div className="flex items-end gap-1 h-8 pt-1">
            <div className="flex-1 bg-[#014E62] rounded-t h-[45%]" />
            <div className="flex-1 bg-[#014E62] rounded-t h-[65%]" />
            <div className="flex-1 bg-[#014E62] rounded-t h-[55%]" />
            <div className="flex-1 bg-[#0A637A] rounded-t h-[80%]" />
            <div className="flex-1 bg-[#FAAA8C] rounded-t h-[95%]" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[7px] font-mono text-slate-400">
          <span>Q4 Est: $6.1M</span>
          <span className="text-peach font-bold">Leakage: -$0</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#001D24] text-white rounded-xl border border-slate-700/60 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#012833] border border-white/10 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-400">Total Net Billings</div>
          <div className="text-xl font-bold text-white font-mono">$4,821,940</div>
          <div className="text-[10px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.4% YoY vs Target
          </div>
        </div>

        <div className="bg-[#012833] border border-white/10 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-400">Gross Margin</div>
          <div className="text-xl font-bold text-peach font-mono">41.2%</div>
          <div className="text-[10px] text-emerald-400">+3.1% EBITDA Margin</div>
        </div>

        <div className="bg-[#012833] border border-white/10 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-400">Q4 Forecast Run-Rate</div>
          <div className="text-xl font-bold text-white font-mono">$6,140,000</div>
          <div className="text-[10px] text-slate-400">94.8% ML Confidence</div>
        </div>

        <div className="bg-[#012833] border border-white/10 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-400">Margin Leakage Prevented</div>
          <div className="text-xl font-bold text-emerald-400 font-mono">+$128,400</div>
          <div className="text-[10px] text-slate-400">Auto SKU Price Guards</div>
        </div>
      </div>

      {/* SKU Velocity Breakdown Table */}
      <div className="bg-[#012833]/80 border border-white/10 rounded-lg p-3 text-xs space-y-2">
        <div className="flex items-center justify-between text-slate-400 font-mono text-[11px] border-b border-white/10 pb-2">
          <span>TOP SKU CODE</span>
          <span>CATEGORY</span>
          <span>VOLUME</span>
          <span>NET REVENUE</span>
          <span>GROSS MARGIN</span>
        </div>
        {[
          { sku: 'SKU-9921', cat: 'Industrial Valves', vol: '4,210 units', rev: '$1,240,000', margin: '48.2%' },
          { sku: 'SKU-8840', cat: 'Hydraulic Couplings', vol: '8,420 units', rev: '$840,000', margin: '39.4%' },
          { sku: 'SKU-7412', cat: 'Pneumatic Actuators', vol: '1,890 units', rev: '$620,000', margin: '44.8%' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between font-mono text-[11px] py-1 border-b border-white/5">
            <span className="font-bold text-peach">{item.sku}</span>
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

// 04: TalentPulse Enterprise Workforce Analytics
export const TalentPulseScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white text-slate-900 flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 text-[7px] font-mono">
          <span className="text-[#014E62] font-bold">TALENTPULSE HR</span>
          <span className="text-emerald-600 font-bold">TURNOVER: 3.2%</span>
        </div>

        {/* Content */}
        <div className="space-y-1 my-auto">
          <div className="flex items-baseline justify-between text-[8px] font-mono">
            <span className="text-slate-500">Total Staff:</span>
            <span className="font-bold text-slate-800">642 Active</span>
          </div>
          {/* Retention Tiers */}
          <div className="space-y-0.5 text-[7px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Low Risk (88%)</span>
              <div className="w-16 bg-slate-100 h-1 rounded overflow-hidden">
                <div className="bg-emerald-500 h-full w-[88%]" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Elevated (3%)</span>
              <div className="w-16 bg-slate-100 h-1 rounded overflow-hidden">
                <div className="bg-[#FAAA8C] h-full w-[12%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[7px] font-mono text-slate-400">
          <span>Tenure: 3.4 Yrs</span>
          <span className="text-[#014E62] font-bold">Comp Equity: 98%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#F8FAFC] text-slate-900 rounded-xl border border-slate-300/80 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Total Staff Headcount</div>
          <div className="text-xl font-bold text-petrol font-mono">642</div>
          <div className="text-[10px] text-emerald-600">+12 Hired This Quarter</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Annualized Turnover</div>
          <div className="text-xl font-bold text-[#E28B6D] font-mono">3.2%</div>
          <div className="text-[10px] text-emerald-600">vs 5.0% Industry Benchmark</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Average Tenure</div>
          <div className="text-xl font-bold text-petrol font-mono">3.4 Yrs</div>
          <div className="text-[10px] text-slate-500">High Seniority Retention</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">High-Risk Interventions</div>
          <div className="text-xl font-bold text-emerald-600 font-mono">8 Saved</div>
          <div className="text-[10px] text-slate-500">Early Pulse Signals</div>
        </div>
      </div>

      {/* Retention Risk Stratification */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2 shadow-sm text-xs">
        <div className="flex items-center justify-between text-slate-500 font-mono text-[11px] border-b border-slate-100 pb-2">
          <span>DEPARTMENT</span>
          <span>HEADCOUNT</span>
          <span>TENURE MEDIAN</span>
          <span>FLIGHT RISK PROFILE</span>
          <span>RECOMMENDED INTERVENTION</span>
        </div>
        {[
          { dept: 'Core Platform Engineering', count: '184 staff', tenure: '3.8 yrs', risk: 'Low (2% Elevated)', rec: 'Annual equity refresh scheduled' },
          { dept: 'Product & Design Systems', count: '62 staff', tenure: '2.9 yrs', risk: 'Low (1% Elevated)', rec: 'Career leveling review complete' },
          { dept: 'Enterprise Customer Success', count: '94 staff', tenure: '2.1 yrs', risk: 'Moderate (5% Elevated)', rec: 'Territory workload rebalancing' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between font-mono text-[11px] py-1 border-b border-slate-50">
            <span className="font-bold text-petrol">{item.dept}</span>
            <span className="text-slate-600">{item.count}</span>
            <span className="text-slate-500">{item.tenure}</span>
            <span className="text-emerald-700 font-semibold">● {item.risk}</span>
            <span className="text-slate-600">{item.rec}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 05: BeanPoint Retail Demand & Yield Forecasting Engine
export const BeanPointDemandScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#FAAA8C] text-[#014E62] flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#014E62]/20 pb-1 text-[7px] font-mono">
          <span className="font-bold uppercase">BEANPOINT DEMAND</span>
          <span className="bg-[#014E62] text-white px-1 rounded">1,840 UNITS</span>
        </div>

        {/* Demand Curve */}
        <div className="space-y-1 my-auto">
          <div className="text-[7px] font-mono font-semibold">Peak Window: 08:30 - 10:15 AM</div>
          <div className="flex items-end gap-1 h-7">
            <div className="flex-1 bg-[#014E62]/40 rounded-t h-[30%]" />
            <div className="flex-1 bg-[#014E62]/60 rounded-t h-[60%]" />
            <div className="flex-1 bg-[#014E62] rounded-t h-[100%]" />
            <div className="flex-1 bg-[#014E62] rounded-t h-[80%]" />
            <div className="flex-1 bg-[#014E62]/50 rounded-t h-[40%]" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-[#014E62]/20 text-[7px] font-mono">
          <span className="font-bold">Waste: 1.8%</span>
          <span>Batch Pull: OK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FDF5F2] text-slate-900 rounded-xl border border-[#FAAA8C] p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Top Console */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-[#FAAA8C]/50 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Projected Daily Orders</div>
          <div className="text-xl font-bold text-petrol font-mono">1,840 Units</div>
          <div className="text-[10px] text-emerald-600">±2.4% Historical Accuracy</div>
        </div>
        <div className="bg-white border border-[#FAAA8C]/50 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Perishable Waste</div>
          <div className="text-xl font-bold text-emerald-600 font-mono">1.8%</div>
          <div className="text-[10px] text-slate-500">Industry Target &lt; 2.5%</div>
        </div>
        <div className="bg-white border border-[#FAAA8C]/50 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Morning Rush Peak</div>
          <div className="text-xl font-bold text-petrol font-mono">08:30 - 10:15</div>
          <div className="text-[10px] text-slate-500">4 Baristas Scheduled</div>
        </div>
        <div className="bg-white border border-[#FAAA8C]/50 rounded-lg p-3 shadow-sm">
          <div className="text-[10px] font-mono text-slate-500">Top Basket Co-Purchase</div>
          <div className="text-xl font-bold text-petrol font-mono">+38% Affinity</div>
          <div className="text-[10px] text-slate-500">Oat Flat White + Croissant</div>
        </div>
      </div>

      {/* Perishable Pull Schedule */}
      <div className="bg-white border border-[#FAAA8C]/40 rounded-lg p-3 space-y-2 text-xs">
        <div className="text-xs font-mono font-bold text-petrol uppercase">Dynamic Inventory Pull Queue</div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-100">
            <span>Specialty Arabica Beans (Batch #401)</span>
            <span className="text-slate-600">42.5 kg on hand</span>
            <span className="text-emerald-600 font-bold">Pull at 14:00 (12kg)</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-100">
            <span>Barista Oat Milk (Cartons)</span>
            <span className="text-slate-600">36 cartons remaining</span>
            <span className="text-peach font-bold">Automated Reorder in 2h</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-100">
            <span>Artisan Almond Croissants</span>
            <span className="text-slate-600">48 baked / 38 sold</span>
            <span className="text-emerald-600 font-bold">Zero Waste Projected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 06: Medix Dispensary Management & Batch Ledger (Pharmacy OS)
export const MedixPharmacyScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-white text-slate-900 flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 text-[7px] font-mono">
          <span className="text-[#014E62] font-bold">MEDIX DISPENSARY</span>
          <span className="text-emerald-600 font-bold">FIFO QUEUE OK</span>
        </div>

        {/* Content */}
        <div className="space-y-1 my-auto">
          <div className="bg-slate-100 p-1 rounded text-[7px] font-mono text-slate-700 flex items-center justify-between">
            <span>Amoxicillin 500mg</span>
            <span className="text-emerald-700 font-bold">Exp: 180d</span>
          </div>
          <div className="bg-amber-50 border border-amber-200 p-1 rounded text-[7px] font-mono text-amber-900 flex items-center justify-between">
            <span>Ciprofloxacin #BX-22</span>
            <span className="text-amber-700 font-bold">Exp: 24d (Priority)</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[7px] font-mono text-slate-400">
          <span>Daily Dispensed: 148</span>
          <span className="text-emerald-600 font-bold">Audit 100%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white text-slate-900 rounded-xl border border-slate-300 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Fast Dispense Bar */}
      <div className="flex items-center gap-2 bg-slate-100 p-2.5 rounded-lg border border-slate-200">
        <Search className="w-4 h-4 text-slate-500" />
        <span className="text-xs font-mono text-slate-700 font-semibold">
          Scan Barcode / SKU #890123849201 → Amoxicillin 500mg + Clavulanate (Pfizer)
        </span>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-500">Prescriptions Dispensed</div>
          <div className="text-xl font-bold text-petrol font-mono">148 Today</div>
          <div className="text-[10px] text-emerald-600">100% Doctor ID Matched</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-500">FIFO Expiry Warnings</div>
          <div className="text-xl font-bold text-[#E28B6D] font-mono">3 Batches</div>
          <div className="text-[10px] text-peach">Priority Dispense Triggered</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-500">Regulatory Audit Status</div>
          <div className="text-xl font-bold text-emerald-600 font-mono">DRAP Verified</div>
          <div className="text-[10px] text-slate-500">Digital Register In Sync</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="text-[10px] font-mono text-slate-500">Automated Reorders</div>
          <div className="text-xl font-bold text-petrol font-mono">4 POs Sent</div>
          <div className="text-[10px] text-slate-500">Direct EDI Wholesaler</div>
        </div>
      </div>

      {/* FIFO Batch Table */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs space-y-2">
        <div className="flex items-center justify-between text-slate-500 font-mono text-[11px] border-b border-slate-200 pb-2">
          <span>BATCH NUMBER</span>
          <span>MEDICATION</span>
          <span>EXPIRY DATE</span>
          <span>FIFO QUEUE POSITION</span>
          <span>STOCK STATUS</span>
        </div>
        {[
          { batch: 'BX-2024-09', med: 'Ciprofloxacin 500mg', exp: '24 Days Remaining', pos: 'Priority FIFO (Dispense 1st)', stock: '40 packs left', alert: true },
          { batch: 'BX-2025-03', med: 'Amoxicillin 500mg', exp: '180 Days Remaining', pos: 'Queued (Position 2)', stock: '220 packs', alert: false },
          { batch: 'BX-2025-11', med: 'Paracetamol IV 100ml', exp: '340 Days Remaining', pos: 'Queued (Position 3)', stock: '500 units', alert: false },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between font-mono text-[11px] py-1 border-b border-slate-200">
            <span className="font-bold text-slate-800">{item.batch}</span>
            <span className="text-slate-700">{item.med}</span>
            <span className={item.alert ? 'text-amber-700 font-bold' : 'text-slate-600'}>{item.exp}</span>
            <span className={item.alert ? 'text-amber-800 font-bold' : 'text-emerald-700'}>● {item.pos}</span>
            <span className="text-slate-700">{item.stock}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 07: PropVal Automated Valuation Model & Real Estate Analytics
export const PropValValuationScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#021820] text-white flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-1 text-[7px] font-mono">
          <span className="text-peach font-bold">PROPVAL AVM</span>
          <span className="text-emerald-400">MAPE &lt; 3.8%</span>
        </div>

        {/* Content */}
        <div className="space-y-1 my-auto">
          <div className="text-[7px] text-slate-400 truncate">Sector F-7/2 Villa (4,200 sq.ft)</div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xs font-bold text-white">$685,000</span>
            <span className="text-[7px] text-emerald-400">96.2% Conf</span>
          </div>
          <div className="space-y-0.5 text-[7px]">
            <div className="flex justify-between text-slate-400">
              <span>Location Index</span>
              <span className="text-peach font-bold">+20.7%</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Gross Floor Area</span>
              <span className="text-peach font-bold">+17.2%</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[7px] font-mono text-slate-400">
          <span>Cap Rate: 6.8%</span>
          <span className="text-white font-bold">Comps: 18</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#021820] text-white rounded-xl border border-slate-700 p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Subject Asset Bar */}
      <div className="bg-[#012833] p-3 rounded-lg border border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-mono text-peach font-bold">ACTIVE SUBJECT ASSET:</span>
          <div className="text-sm font-bold text-white">4-Bedroom Executive Villa — 4,200 sq.ft, Sector F-7/2</div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-emerald-400 font-mono">$685,000</div>
          <div className="text-[10px] font-mono text-slate-400">90% Range: $672,000 — $698,000</div>
        </div>
      </div>

      {/* Feature Importance Decomposition */}
      <div className="bg-black/30 border border-white/10 rounded-lg p-3 text-xs space-y-2">
        <div className="text-xs font-mono font-bold text-peach uppercase">Hedonic Feature Valuation Drivers</div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Neighborhood Amenity & Prime Location Index</span>
            <span className="text-emerald-400 font-bold">+$142,000 (+20.7% premium)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Gross Built-Up Floor Area (4,200 sq.ft)</span>
            <span className="text-emerald-400 font-bold">+$118,000 (+17.2% premium)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Renovation Vintage & Architectural Grade (2023)</span>
            <span className="text-emerald-400 font-bold">+$44,000 (+6.4% premium)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Underwriting Cap Rate & Yield Forecast</span>
            <span className="text-peach font-bold">6.8% Net Rental Yield</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 08: EndoScan Clinical Diagnostic Decision Platform
export const EndoScanClinicalScreen: React.FC<ScreenProps> = ({ mini = false }) => {
  if (mini) {
    return (
      <div className="w-full h-full bg-[#FAAA8C] text-[#014E62] flex flex-col justify-between p-2 select-none font-sans text-[9px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#014E62]/20 pb-1 text-[7px] font-mono">
          <span className="font-bold uppercase">ENDOSCAN LAB</span>
          <span className="bg-emerald-700 text-white px-1 rounded">RECALL: 98.4%</span>
        </div>

        {/* Content */}
        <div className="space-y-1 my-auto">
          <div className="text-[7px] font-mono text-[#014E62]/80">Specimen #SPEC-2026-8819</div>
          <div className="bg-white/80 p-1 rounded space-y-0.5 text-[7px] font-mono">
            <div className="flex justify-between">
              <span>TSH (Serum):</span>
              <span className="font-bold text-emerald-800">2.14 mIU/L (Normal)</span>
            </div>
            <div className="flex justify-between">
              <span>FT4 Free:</span>
              <span className="font-bold text-emerald-800">1.28 ng/dL (Normal)</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-[#014E62]/20 text-[7px] font-mono">
          <span className="font-bold">Euthyroid (Low Risk)</span>
          <span>Verified ✓</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FFF5F1] text-slate-900 rounded-xl border border-[#FAAA8C] p-4 sm:p-5 shadow-2xl font-sans space-y-4">
      {/* Specimen Bar */}
      <div className="bg-white p-3 rounded-lg border border-[#FAAA8C]/50 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div>
          <span className="text-xs font-mono text-[#E28B6D] font-bold">SPECIMEN INTAKE ID:</span>
          <div className="text-sm font-bold text-petrol font-mono">#LAB-2026-8819 — Comprehensive Endocrine Assay</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded inline-block font-mono">
            Classification: Low Risk / Euthyroid (98.4% Sensitivity)
          </div>
        </div>
      </div>

      {/* Biomarker Assays Table */}
      <div className="bg-white border border-[#FAAA8C]/40 rounded-lg p-3 text-xs space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-slate-500 font-mono text-[11px] border-b border-slate-100 pb-2">
          <span>BIOMARKER ASSAY</span>
          <span>MEASURED VALUE</span>
          <span>CLINICAL REFERENCE INTERVAL</span>
          <span>STRATIFICATION STATUS</span>
        </div>
        {[
          { assay: 'Serum TSH (Thyrotropin)', val: '2.14 mIU/L', ref: '0.40 — 4.50 mIU/L', status: 'Optimal Normal', color: 'text-emerald-700' },
          { assay: 'Free Thyroxine (FT4)', val: '1.28 ng/dL', ref: '0.80 — 1.80 ng/dL', status: 'Optimal Normal', color: 'text-emerald-700' },
          { assay: 'Thyroid Peroxidase (TPOAb)', val: '12 IU/mL', ref: '&lt; 35 IU/mL', status: 'Negative Autoimmune', color: 'text-emerald-700' },
          { assay: 'Total Triiodothyronine (T3)', val: '122 ng/dL', ref: '80 — 200 ng/dL', status: 'Optimal Normal', color: 'text-emerald-700' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between font-mono text-[11px] py-1 border-b border-slate-50">
            <span className="font-bold text-petrol">{item.assay}</span>
            <span className="text-slate-800 font-bold">{item.val}</span>
            <span className="text-slate-500">{item.ref}</span>
            <span className={`font-semibold ${item.color}`}>● {item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
