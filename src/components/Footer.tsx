import React from 'react';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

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
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-slate-600 font-sans py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          
          {/* Logo & Creative Friendly Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#2563EB]/40 bg-[#F1F7F9] shrink-0 p-0.5">
                <img
                  src="/assets/robot/treo-bot-avatar.png"
                  alt="Treo Bot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-serif font-black tracking-[0.18em] text-lg sm:text-xl text-[#061838]">
                TREO STUDIOS
              </div>
            </div>

            {/* Creative, friendly tagline under the logo */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-sans">
              Crafting high-speed web platforms, bespoke software, and peaceful corporate compliance — engineered with serious craft and delivered with a genuinely friendly touch.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  openWhatsAppModal();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Chat with our team on WhatsApp</span>
                <ArrowUpRight className="w-3 h-3 text-emerald-600" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-2 font-mono text-xs">
            <div className="text-[#061838] font-bold uppercase tracking-wider mb-2">
              Navigation
            </div>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-[#2563EB] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/projects')} className="hover:text-[#2563EB] transition-colors">
                  Projects & Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-[#2563EB] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-[#2563EB] transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Pakistan Regulatory & E-Filing Note */}
          <div className="md:col-span-4 space-y-2 font-mono text-xs">
            <div className="text-[#061838] font-bold uppercase tracking-wider mb-2">
              Corporate Governance Desk
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              SECP eServices and FBR Iris corporate compliance desk (Form A, Form 29, NTN/STRN, sales tax e-invoicing declarations, and tax advisory).
            </p>
            <div className="pt-1 text-[#2563EB] font-bold text-[11px]">
              Direct Contact: partners@treostudios.com
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} Treo Studios. All rights reserved.
          </div>
          <div>
            Custom Software & Corporate Digital Systems
          </div>
        </div>
      </div>
    </footer>
  );
};
