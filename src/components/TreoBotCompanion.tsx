import React, { useState } from 'react';
import { X, ChevronRight, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface TreoBotCompanionProps {
  onNavigate: (page: string) => void;
}

export const TreoBotCompanion: React.FC<TreoBotCompanionProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  const quickFaq = [
    {
      q: "What kind of work do you take on?",
      a: "Usually one of three things: reading a business's data and process, building the software around it, or automating the steps that waste hours. Almost every project starts with the first one.",
    },
    {
      q: "Do you work with the tools we already use?",
      a: "Yes, where they still fit. We will build on your Shopify or WordPress store, your spreadsheets, or the CRM you already pay for, and write custom software only where the off-the-shelf tool stops matching the work.",
    },
    {
      q: "How does AI fit into this?",
      a: "It goes in last, on repetitive work: sorting messages, reading documents, matching records, drafting a first pass. It does not touch pricing, credit, hiring or anything medical, and we test on copies of your data.",
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Speech Bubble */}
      {!isOpen && !bubbleDismissed && (
        <div
          onClick={() => {
            sounds.playClick();
            setIsOpen(true);
          }}
          className="mb-2.5 max-w-[220px] sm:max-w-xs bg-white border border-slate-200 p-2.5 sm:p-3 rounded-xl shadow-xl text-left cursor-pointer hover:border-petrol transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-petrol text-[11px] sm:text-xs font-mono font-bold">
              Hi, I'm Treo-Bot
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setBubbleDismissed(true);
              }}
              className="text-slate-400 hover:text-slate-700 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-700 mt-1 leading-snug sm:leading-relaxed">
            Want to know where your team's hours actually go? Here is how we find out.
          </p>
          <div className="mt-1 text-[10px] sm:text-[11px] text-[#E28B6D] font-mono flex items-center gap-1 font-semibold">
            <span>Quick FAQ</span>
            <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      )}

      {/* Floating Dialog */}
      {isOpen && (
        <div className="mb-2.5 w-[min(20rem,calc(100vw-2rem))] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-3.5 bg-petrol flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/10 border border-peach/50 shrink-0 p-0.5">
                <img
                  src="/assets/robot/treo-bot-avatar.png"
                  alt="Treo Bot"
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Treo-Bot</h4>
                <p className="text-[10px] font-mono text-peach">Desktop Companion</p>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                setIsOpen(false);
              }}
              className="text-white/80 hover:text-white p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 max-h-[46vh] sm:max-h-72 overflow-y-auto overscroll-contain text-xs bg-[#F8FAFC]">
            {quickFaq.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200/80 space-y-1">
                <div className="font-semibold text-petrol flex items-start gap-1">
                  <span>Q: {item.q}</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Contact Button */}
          <div className="p-3 bg-white border-t border-slate-200">
            <button
              onClick={() => {
                sounds.playClick();
                setIsOpen(false);
                onNavigate('/contact');
              }}
              className="w-full py-2 px-3 rounded-lg btn-peach text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <span>Chat With Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => {
          sounds.playClick();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Treo-Bot assistant' : 'Open Treo-Bot assistant'}
        className="flex items-center gap-2.5 p-1.5 pr-3 sm:pr-3.5 rounded-full bg-white border border-slate-300 shadow-lg hover:border-petrol transition-all"
      >
        <div className="w-9 h-9 rounded-full overflow-hidden bg-[#F1F7F9] border border-peach shrink-0 p-0.5">
          <img
            src="/assets/robot/treo-bot-avatar.png"
            alt="Treo Bot"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="text-left font-mono">
          <div className="text-xs font-bold text-petrol">Treo-Bot</div>
          <div className="text-[10px] text-[#E28B6D]">
            {isOpen ? 'Close' : 'Ask a question'}
          </div>
        </div>
      </button>
    </div>
  );
};
