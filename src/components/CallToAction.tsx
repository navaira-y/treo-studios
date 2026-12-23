import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
import { bookingHref, SITE } from '../config/site';
interface CallToActionProps { onNavigate: (path: string) => void; heading?: string; body?: string; onBook?: () => void; }
export const CallToAction: React.FC<CallToActionProps> = ({ onNavigate, heading = 'Bring us your “there must be a better way.”', body = 'Show us the work around the work. The repeated entry, the missed update, the website that no longer fits. We’ll talk through what could work better.', onBook }) => {
  const isExternal = bookingHref.startsWith('http');
  const handleBook = (e: React.MouseEvent) => {
    if (onBook) { e.preventDefault(); onBook(); return; }
    if (isExternal) return; // let the link open the calendar
    e.preventDefault(); onNavigate('/contact');
  };
  return (
  <section className="closing-cta conversation-cta" data-closing-cta>
    <div className="studio-container">
      <div className="conversation-top"><span className="editorial-kicker">YOUR NEXT CHAPTER</span></div>
      <div className="conversation-layout"><div><h2>{heading}</h2><p>{body}</p><p className="mt-2 text-sm text-slate-500">{SITE.responsePromise} Fixed quote after the call.</p></div>
      <a className="conversation-invite" href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={handleBook}><ArrowUpRight aria-hidden="true"/><span>Book a<br/>free call.</span><small>{isExternal ? 'Pick a time that suits you' : 'Request a time through our form'}</small></a></div>
      <div className="conversation-bottom"><span>Starting something new? Bring the idea.</span><button onClick={openWhatsAppModal}>Prefer WhatsApp? <ArrowUpRight size={16}/></button></div>
    </div>
  </section>
  );
};
