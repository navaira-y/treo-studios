import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
import { bookingHref, SITE } from '../config/site';
interface CallToActionProps { onNavigate: (path: string) => void; heading?: string; body?: string; onBook?: () => void; }
export const CallToAction: React.FC<CallToActionProps> = ({ onNavigate, heading = 'Start with what’s not working.', body = 'A rough idea is enough. We’ll listen, ask useful questions, and help you see the next step — with no polished brief required.', onBook }) => {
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
      <div className="conversation-layout"><div><h2>{heading}</h2><p>{body}</p><p className="mt-2 text-sm text-slate-500">{SITE.responsePromise} You can ask questions before deciding whether to proceed.</p></div>
      <a className="conversation-invite" href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={handleBook}><ArrowUpRight aria-hidden="true"/><span>Book a<br/>free call.</span><small>{isExternal ? 'Pick a time that suits you' : 'Request a time through our form'}</small></a></div>
      <div className="conversation-bottom"><span>A rough idea is enough. Bring what you know.</span><button onClick={openWhatsAppModal}>Prefer WhatsApp? <ArrowUpRight size={16}/></button></div>
    </div>
  </section>
  );
};
