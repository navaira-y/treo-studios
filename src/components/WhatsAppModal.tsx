import React from 'react';
import { X, ArrowUpRight, Clock, Globe2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleLinkClick = () => {
    sounds.playClick();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#061838]/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Background click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 sm:p-8 space-y-5 sm:space-y-6 z-10 text-slate-900 font-sans">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>DIRECT WHATSAPP DESK</span>
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#061838]">
              Two Numbers, Same Team
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Both reach the people who do the work. Pick whichever sits closer to your working day:
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2 Options */}
        <div className="space-y-3.5">
          
          {/* 1. Pakistan & Gulf */}
          <a
            href="https://wa.me/92326022036?text=Hi%20Treo%20Studios,%20I'd%20like%20to%20talk%20about%20a%20software%20or%20automation%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="group block p-4 sm:p-5 rounded-xl border border-slate-200 hover:border-emerald-500 bg-[#F8FAFC] hover:bg-emerald-50/40 transition-all shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wide">
                    PAKISTAN &amp; GULF · +92
                  </div>
                  <h4 className="font-display font-bold text-base text-[#061838] group-hover:text-emerald-800 transition-colors">
                    Software, systems &amp; automation
                  </h4>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>

            <p className="text-slate-600 text-xs leading-relaxed pl-0 sm:pl-11">
              Message this number if you are working from Pakistan or the Gulf. Same projects, same people, hours that overlap with yours.
            </p>

            <div className="flex items-center justify-between pt-1 pl-0 sm:pl-11 font-mono text-[11px] text-slate-500">
              <span className="font-semibold text-emerald-700">+92 326 022036</span>
              <span className="text-emerald-600 font-bold group-hover:underline">Open WhatsApp →</span>
            </div>
          </a>

          {/* 2. Australia & Global */}
          <a
            href="https://wa.me/61478509964?text=Hi%20Treo%20Studios,%20I'd%20like%20to%20talk%20about%20a%20software%20or%20automation%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="group block p-4 sm:p-5 rounded-xl border border-slate-200 hover:border-petrol bg-[#F8FAFC] hover:bg-petrol/5 transition-all shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold text-petrol uppercase tracking-wide">
                    AUSTRALIA &amp; GLOBAL · +61
                  </div>
                  <h4 className="font-display font-bold text-base text-petrol group-hover:text-petrol transition-colors">
                    Software, systems &amp; automation
                  </h4>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-petrol transition-colors" />
            </div>

            <p className="text-slate-600 text-xs leading-relaxed pl-0 sm:pl-11">
              Message this number from Australia, or anywhere else in the world. It reaches the same two people, just at different hours.
            </p>

            <div className="flex items-center justify-between pt-1 pl-0 sm:pl-11 font-mono text-[11px] text-slate-500">
              <span className="font-semibold text-petrol">+61 478 509 964</span>
              <span className="text-petrol font-bold group-hover:underline">Open WhatsApp →</span>
            </div>
          </a>

        </div>

        {/* Footer Note */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2 border-t border-slate-100 text-[10px] sm:text-[11px] text-slate-400 font-mono">
          <span>Direct partner access</span>
          <span>Typical reply: under 15 minutes</span>
        </div>

      </div>
    </div>
  );
};
