import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <footer className="border-t border-white/10 bg-[#060A0D] text-slate-400 font-sans py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          
          {/* Logo & Bio */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-peach/40 bg-petrol shrink-0">
                <img
                  src="/assets/robot/eilik-cute-blue-bot-avatar.png"
                  alt="Treo Bot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-display font-black text-lg text-white">
                TREO <span className="text-peach">STUDIOS</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              We engineer custom web apps, mobile applications, bespoke CRMs, and handle Pakistan SECP & FBR corporate tax e-filing under one roof.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="text-white font-bold uppercase tracking-wider mb-2">
              Navigation
            </div>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-peach transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/projects')} className="hover:text-peach transition-colors">
                  Projects & Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-peach transition-colors">
                  About the Team
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-peach transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Pakistan Regulatory & E-Filing Note */}
          <div className="md:col-span-4 space-y-2 font-mono text-xs">
            <div className="text-white font-bold uppercase tracking-wider mb-2">
              Corporate Governance
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Corporate e-filings are processed under SECP eServices and FBR Iris compliance standards (Form A, Form 29, NTN/STRN, monthly sales tax declarations).
            </p>
            <div className="pt-1 text-peach text-[11px]">
              Direct Desk: partners@treostudios.com
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Treo Studios. All rights reserved.
          </div>
          <div>
            Color Palette: #014E62 • #FAAA8C • White & Black
          </div>
        </div>
      </div>
    </footer>
  );
};
