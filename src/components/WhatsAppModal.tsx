import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DESKS = [
  { name: 'Pakistan & Gulf', code: '+92', number: '+92 326 022036', url: '92326022036', body: 'For your working day in Pakistan or the Gulf, with the same service offering.' },
  { name: 'Australia & global', code: '+61', number: '+61 478 509 964', url: '61478509964', body: 'For Australia and other time zones, with the same service offering.' },
];

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>('button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key !== 'Tab' || !dialog) return;
      const targets = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href]'));
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (previous?.isConnected) previous.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-petrol/70 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-heading"
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain bg-white p-5 sm:p-8 text-petrol"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="whatsapp-heading" className="font-display text-2xl sm:text-3xl">Two desks. Same team.</h2>
          <button type="button" onClick={onClose} aria-label="Close WhatsApp desks" className="p-2 -mr-2 shrink-0"><X size={20} /></button>
        </div>
        <p className="text-sm leading-relaxed mt-4">Choose the desk closest to your working hours. Both reach the people who can discuss your website, product, business system or automation.</p>
        <div className="mt-6 space-y-3">
          {DESKS.map((desk) => (
            <a
              key={desk.url}
              href={`https://wa.me/${desk.url}?text=${encodeURIComponent("Hi Treo Studios, I'd like to talk about a website, product or automation project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block p-4 sm:p-5 border border-petrol/25 hover:bg-peach transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs"><span>{desk.name} · {desk.code}</span><ArrowUpRight size={16} aria-hidden="true" /></div>
              <p className="text-xs leading-relaxed mt-3">{desk.body}</p>
              <span className="block font-mono text-sm mt-3">{desk.number}</span>
            </a>
          ))}
        </div>
        <span className="block mt-5 font-mono text-[11px]">Reply within one working day</span>
      </div>
    </div>
  );
};
