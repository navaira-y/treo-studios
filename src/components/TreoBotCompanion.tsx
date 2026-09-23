import React, { useState } from 'react';
import { Sparkles, X, ChevronRight, Shield, Terminal, Zap, Bot } from 'lucide-react';
import { sounds } from '../utils/sound';

interface TreoBotCompanionProps {
  onOpenDiagnostic?: () => void;
  onNavigate?: (page: string) => void;
}

export const TreoBotCompanion: React.FC<TreoBotCompanionProps> = ({
  onOpenDiagnostic,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'insights' | 'faq' | 'status'>('insights');
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  const insights = [
    {
      title: "The Silent Scaling Killer",
      desc: "Companies don't die from lack of ideas; they suffocate in back-office chaos, disconnected spreadsheets, and SECP/FBR regulatory blind spots.",
      tag: "Strategy",
    },
    {
      title: "GEO is replacing traditional SEO",
      desc: "Perplexity, Claude, and ChatGPT are the new front door. If your technical architecture doesn't export verified JSON-LD entities, AI engines won't recommend you.",
      tag: "Engineering",
    },
    {
      title: "Why Corporate E-Filing is Tech Infrastructure",
      desc: "Automated FBR invoicing and statutory SECP corporate filings prevent frozen bank accounts and enable foreign investment rounds.",
      tag: "Compliance",
    },
  ];

  const quickAnswers = [
    {
      q: "How does Treo combine custom dev with corporate e-filing?",
      a: "Like Clause & Code, we treat your business as a single living organism. Your custom web/portal code links straight into clean bookkeeping, tax invoicing, and SECP compliance so your backend never breaks.",
    },
    {
      q: "What is Generative Engine Optimization (GEO)?",
      a: "While legacy SEO aims for Google blue links, GEO structures your enterprise digital footprint so generative LLMs (ChatGPT, Gemini, Perplexity) cite and recommend your brand directly.",
    },
    {
      q: "Can you build on Shopify or WordPress and also do custom apps?",
      a: "Yes. We engineer enterprise Shopify Plus and WordPress headless setups for rapid commerce, while building custom Next.js/React and Flutter portals for bespoke internal systems.",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Speech Bubble teaser if not opened */}
      {!isOpen && !bubbleDismissed && (
        <div
          onClick={() => {
            sounds.playClick();
            setIsOpen(true);
          }}
          className="mb-3 max-w-xs bg-slate-900/95 border border-cyan-500/40 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl text-left cursor-pointer group hover:border-cyan-400 transition-all duration-300 animate-float"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TREO-BOT INTEL</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setBubbleDismissed(true);
              }}
              className="text-slate-400 hover:text-white p-0.5 rounded"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-slate-200 mt-1.5 font-normal leading-relaxed">
            "Stop duct-taping SaaS tools. Let’s look at your systems & corporate filing roadmap."
          </p>
          <div className="mt-2 text-[10px] text-cyan-400/90 font-mono flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Explore diagnostic architect</span>
            <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      )}

      {/* Main Companion Dialog */}
      {isOpen && (
        <div className="mb-4 w-96 max-w-[calc(100vw-2rem)] bg-slate-950/95 border border-cyan-500/30 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,180,255,0.3)] overflow-hidden flex flex-col transition-all duration-300">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-950 border-b border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-cyan-400/50 bg-slate-900 shadow-md">
                <img
                  src="/assets/robot/cute-blue-robot-avatar.png"
                  alt="Treo Bot"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-950" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-display font-bold text-sm text-white">Treo-Bot Companion</h4>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">
                    AI v2.4
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono">Systems & Compliance Strategist</p>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                setIsOpen(false);
              }}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-800 text-xs font-mono bg-slate-900/40">
            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('insights');
              }}
              className={`py-2 px-3 text-center border-b-2 transition-colors ${
                activeTab === 'insights'
                  ? 'border-cyan-400 text-cyan-300 font-semibold bg-cyan-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Strategic Intel
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('faq');
              }}
              className={`py-2 px-3 text-center border-b-2 transition-colors ${
                activeTab === 'faq'
                  ? 'border-cyan-400 text-cyan-300 font-semibold bg-cyan-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Architecture FAQ
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('status');
              }}
              className={`py-2 px-3 text-center border-b-2 transition-colors ${
                activeTab === 'status'
                  ? 'border-cyan-400 text-cyan-300 font-semibold bg-cyan-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Telemetry
            </button>
          </div>

          {/* Body */}
          <div className="p-4 max-h-80 overflow-y-auto space-y-3 text-xs">
            {activeTab === 'insights' && (
              <>
                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-slate-300 leading-relaxed">
                  <p className="font-medium text-white mb-1 flex items-center gap-1.5 text-cyan-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    Treo Brand Positioning Protocol
                  </p>
                  We don’t sell fragmented hourly services or cheap cards. We architect sovereign corporate engines: code that scales your business, and compliance that protects your equity.
                </div>

                <div className="space-y-2 mt-2">
                  {insights.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-100">{item.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-2.5">
                {quickAnswers.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <div className="font-semibold text-cyan-300 mb-1 flex items-start gap-1.5">
                      <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-cyan-400 shrink-0" />
                      <span>{item.q}</span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed pl-5">{item.a}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'status' && (
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>STUDIO CORE</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      ACTIVE
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>SECP / IRIS GATEWAY</span>
                    <span className="text-cyan-400">VERIFIED STATUS</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>GEO ENGINE (LLM SEARCH)</span>
                    <span className="text-cyan-400">CALIBRATED</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>CUSTOM CRM / ERP STACK</span>
                    <span className="text-emerald-400">PRODUCTION GRADE</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>STUDIO ACCREDITATION</span>
                    <span className="text-slate-200">AWWWARDS CANDIDATE</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20 text-slate-300">
                  <p className="text-[10px] text-cyan-400 font-semibold mb-1">SOVEREIGN STACK PROTOCOL</p>
                  <p className="text-[11px] text-slate-400">
                    Pakistan corporate registration (SECP) and FBR tax automation integrated directly with custom software architectures.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions Footer */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                if (onOpenDiagnostic) onOpenDiagnostic();
                else if (onNavigate) onNavigate('/diagnostic');
              }}
              className="flex-1 py-2 px-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-cyan-400 transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Launch Scope Architect</span>
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                if (onNavigate) onNavigate('/contact');
              }}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs transition-colors"
            >
              Dispatch
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => {
          sounds.playClick();
          setIsOpen(!isOpen);
        }}
        className="group relative flex items-center gap-3 p-2 pr-4 rounded-full bg-slate-900/90 border border-cyan-500/40 backdrop-blur-xl shadow-[0_10px_25px_-5px_rgba(0,180,255,0.4)] hover:border-cyan-400 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-cyan-400 bg-slate-950 shrink-0">
          <img
            src="/assets/robot/cute-blue-robot-avatar.png"
            alt="Treo Bot"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-cyan-400 ring-2 ring-slate-950 animate-pulse" />
        </div>
        <div className="text-left font-mono">
          <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
            <span>TREO-BOT</span>
            <span className="text-[9px] text-cyan-400 bg-cyan-500/10 px-1 py-0.2 rounded border border-cyan-500/20">
              CORE
            </span>
          </div>
          <div className="text-[10px] text-slate-400">
            {isOpen ? 'Close Assistant' : 'Strategy & Systems'}
          </div>
        </div>
      </button>
    </div>
  );
};
