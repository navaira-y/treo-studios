import React from 'react';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import { MessageCircle, ArrowUpRight, Mail } from 'lucide-react';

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
    <footer className="border-t border-white/10 bg-[#014E62] text-white font-sans py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          
          {/* Official Treo Studios Logo & Creative Friendly Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo/treo-icon-white.svg"
                alt="Treo Studios Logo"
                className="h-10 sm:h-12 w-auto object-contain shrink-0"
              />
              <div>
                <span className="font-display font-black text-lg sm:text-xl text-white tracking-[0.25em] block leading-tight">
                  TREO STUDIOS
                </span>
                <span className="text-[10px] font-mono text-peach tracking-wider uppercase">
                  Digital Systems & Software Engineering
                </span>
              </div>
            </div>

            {/* Creative, friendly tagline under the logo */}
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-sm font-sans">
              Crafting high-speed web platforms, bespoke software, and peaceful corporate compliance — engineered with serious craft and delivered with a genuinely friendly touch.
            </p>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  openWhatsAppModal();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-peach/40 text-peach font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-peach" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3 h-3 text-peach" />
              </button>

              <a
                href="mailto:treostudios@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-mono text-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-peach" />
                <span>treostudios@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="text-peach font-bold uppercase tracking-wider mb-2">
              Navigation
            </div>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-peach text-slate-200 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/projects')} className="hover:text-peach text-slate-200 transition-colors">
                  Projects & Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-peach text-slate-200 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-peach text-slate-200 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Pakistan Regulatory & E-Filing Note */}
          <div className="md:col-span-4 space-y-2 font-mono text-xs">
            <div className="text-peach font-bold uppercase tracking-wider mb-2">
              Corporate Governance Desk
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
              SECP eServices and FBR Iris corporate compliance desk (Form A, Form 29, NTN/STRN, sales tax e-invoicing declarations, and tax advisory).
            </p>
            <div className="pt-1 text-peach font-bold text-xs flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>treostudios@gmail.com</span>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} Treo Studios. All rights reserved.
          </div>
          <div className="text-slate-300">
            Custom Software & Corporate Digital Systems
          </div>
        </div>
      </div>
    </footer>
  );
};
