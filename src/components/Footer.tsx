import React from 'react';
import { ArrowUpRight, ShieldCheck, Terminal, Heart, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (path: string) => {
    sounds.playClick();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 font-sans relative overflow-hidden">
      {/* Ambient glow in footer */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Studio Brand & Cute Blue Robot */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-cyan-500/40 bg-slate-900">
                <img
                  src="/assets/robot/cute-blue-robot-avatar.png"
                  alt="Treo Studios Mascot Identity"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-950 animate-pulse" />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-white">
                  TREO STUDIOS
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-cyan-400">
                  SYSTEMS & COMPLIANCE
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              We engineer the complete corporate continuum: high-converting digital products, custom internal systems, and Pakistan corporate regulatory compliance (SECP & FBR).
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Studio Identity Mascot: Treo-Bot</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3 font-mono text-xs">
            <div className="text-white font-bold uppercase tracking-wider text-[11px]">
              Ecosystem
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('/capabilities')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Surface, Portals & Filing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/philosophy')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  The Clause & Code Thesis
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/blueprints')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Production Blueprints
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/diagnostic')}
                  className="hover:text-cyan-300 transition-colors text-cyan-400 flex items-center gap-1"
                >
                  <span>Scope Architect</span>
                  <Sparkles className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/contact')}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Executive Dispatch
                </button>
              </li>
            </ul>
          </div>

          {/* Sovereign Pillars */}
          <div className="lg:col-span-4 space-y-3 font-mono text-xs">
            <div className="text-white font-bold uppercase tracking-wider text-[11px]">
              Jurisdiction & Governance
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Corporate e-filing services are compliant with the Companies Act 2017 (SECP) and the Income Tax Ordinance 2001 (FBR Pakistan).
            </p>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-[11px]">
              <div className="flex justify-between items-center text-slate-400">
                <span>SECP eServices Gateway:</span>
                <span className="text-emerald-400">CERTIFIED</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>FBR Iris & POS Integration:</span>
                <span className="text-emerald-400">OPERATIONAL</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>GEO Engine Entity Graph:</span>
                <span className="text-cyan-400">STANDARDIZED</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} TREO STUDIOS (PVT.) LTD. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">AWWWARDS NOMINEE RECOGNITION</span>
            <span>•</span>
            <span className="text-cyan-400">LAHORE / ISLAMABAD / DUBAI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
