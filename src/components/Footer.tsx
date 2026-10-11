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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/10">
          
          {/* Official Treo Studios Logo & Creative Friendly Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo/treo-icon-white.svg"
                alt="Treo Studios Logo"
                className="h-10 sm:h-12 w-auto object-contain shrink-0"
              />
              <div>
                <span className="font-display font-medium text-sm sm:text-base text-white tracking-[0.12em] sm:tracking-[0.16em] block leading-tight whitespace-nowrap">
                  TREO STUDIOS
                </span>
                <span className="text-[10px] font-mono text-peach tracking-wider uppercase">
                  Software, Systems & AI Automation
                </span>
              </div>
            </div>

            {/* The line the studio works to */}
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-sm font-sans">
              We build the systems that make growing businesses fly.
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
            <ul className="space-y-2.5 sm:space-y-1.5">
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

          {/* What we build */}
          <div className="md:col-span-4 space-y-2 font-mono text-xs">
            <div className="text-peach font-bold uppercase tracking-wider mb-2">
              What We Build
            </div>
            <ul className="space-y-2.5 sm:space-y-1.5 text-slate-300">
              <li>Business analysis: data, process, written brief</li>
              <li>Custom web and mobile apps</li>
              <li>Internal systems and dashboards</li>
              <li>AI automation and data analysis</li>
            </ul>
            <div className="pt-1 text-peach font-bold text-xs flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="break-all">treostudios@gmail.com</span>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} Treo Studios. All rights reserved.
          </div>
          <div className="text-slate-300">
            Software, systems &amp; AI automation for growing businesses
          </div>
        </div>
      </div>
    </footer>
  );
};
