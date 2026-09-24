import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight, ShieldCheck, Database, Globe, RefreshCw, Zap } from 'lucide-react';
import { sounds } from '../utils/sound';

export const DualEngineVisualizer: React.FC = () => {
  const [activeModel, setActiveModel] = useState<'treo' | 'fragmented'>('treo');

  return (
    <div className="w-full rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Header with Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs mb-3">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>POSITIONING MATRIX // THE SOVEREIGN ARCHITECTURE</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            The Fatal Disconnect vs The Unified Engine
          </h3>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mt-2 font-normal leading-relaxed">
            Most businesses hire one freelancer for a Shopify theme, another for custom code, and a traditional clerk for tax returns. Here is how that fails—and how Treo resolves it.
          </p>
        </div>

        {/* Comparison Toggle */}
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 self-start md:self-auto shrink-0 font-mono text-xs">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveModel('treo');
            }}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all duration-200 flex items-center gap-2 ${
              activeModel === 'treo'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(0,210,255,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>The Treo Unified Stack</span>
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveModel('fragmented');
            }}
            className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
              activeModel === 'fragmented'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>The Fragmented Agency Reality</span>
          </button>
        </div>
      </div>

      {/* Model Display */}
      <div className="mt-8">
        {activeModel === 'treo' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Pillar 1 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-cyan-400 tracking-wider">LAYER 01: SURFACE ENGINE</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  High-Impact Digital Front
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Bespoke Web & Mobile Apps, Enterprise Shopify/WordPress headless setups, and Generative Engine Optimization (GEO) structured for AI search models.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Conversion Velocity: Maximum</span>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <Database className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-blue-400 tracking-wider">LAYER 02: THE NERVOUS SYSTEM</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  Custom Portals & CRM Machinery
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Tailor-made internal CRMs, client extranets, and automated data pipelines. Replaces 10 disconnected SaaS tools with a proprietary operating asset.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Zero Manual Data Duplication</span>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-emerald-400 tracking-wider">LAYER 03: REGULATORY SHIELD</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  SECP & FBR E-Filing Bedrock
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Automated tax invoice compliance, Iris monthly sales tax, withholding tax management, and SECP annual statutory governance built into the workflow.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Audit-Proof Sovereign Entity</span>
                </div>
              </div>
            </div>

            {/* Treo Pipeline Bar */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-mono font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">The Unified Pipeline Result</h5>
                  <p className="text-xs text-slate-400">
                    Your web/app traffic converts, sales feed directly into your custom CRM, and revenue triggers clean FBR sales tax declarations automatically.
                  </p>
                </div>
              </div>
              <div className="font-mono text-xs px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 shrink-0">
                TOTAL FRICTION: 0%
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Fragmented 1 */}
              <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-rose-400 tracking-wider">FRAGMENT 01</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  The Vanity Website
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  A freelancer built a flashy landing page using bloated plugins. It has zero Generative Engine Optimization (GEO), AI bots can't read it, and orders don't sync.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-rose-400">
                  ⚠️ Invisible to ChatGPT & Perplexity
                </div>
              </div>

              {/* Fragmented 2 */}
              <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-rose-400 tracking-wider">FRAGMENT 02</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  Spreadsheet Nightmare
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Leads sit in WhatsApp chats, orders live in Excel, customer records are duplicated across 5 SaaS accounts costing $1,800/month with no custom workflow.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-rose-400">
                  ⚠️ 35% Customer Churn From Delays
                </div>
              </div>

              {/* Fragmented 3 */}
              <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-rose-400 tracking-wider">FRAGMENT 03</div>
                <h4 className="font-display font-bold text-lg text-white mt-1">
                  The Compliance Ambush
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Accountant was an offline filing clerk. SECP statutory Form 29 was missed, FBR sends sudden audit notices, and the company cannot raise institutional capital.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] font-mono text-rose-400">
                  ⚠️ Frozen Accounts & Statutory Fines
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-rose-300">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>
                  Outcome: The founder spends 60% of their working day firefighting tools, manual reconciliations, and tax letters instead of scaling.
                </span>
              </div>
              <button
                onClick={() => {
                  sounds.playClick();
                  setActiveModel('treo');
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 text-white font-bold shrink-0 hover:bg-rose-400"
              >
                Switch to Sovereign Stack →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
