import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
interface CallToActionProps { onNavigate: (path: string) => void; heading?: string; body?: string; onBook?: () => void; }
export const CallToAction: React.FC<CallToActionProps> = ({ onNavigate, heading = 'Bring us your “there must be a better way.”', body = 'Show us the work around the work. The repeated entry, the missed update, the website that no longer fits. We’ll talk through what could work better.', onBook }) => (
  <section className="closing-cta conversation-cta" data-closing-cta>
    <div className="studio-container">
      <div className="conversation-top"><span className="editorial-kicker">YOUR NEXT CHAPTER</span></div>
      <div className="conversation-layout"><div><h2>{heading}</h2><p>{body}</p></div>
      <button className="conversation-invite" onClick={onBook || (() => onNavigate('/contact'))}><ArrowUpRight aria-hidden="true"/><span>Let’s<br/>talk.</span><small>Start with a conversation</small></button></div>
      <div className="conversation-bottom"><span>Starting something new? Bring the idea.</span><button onClick={openWhatsAppModal}>Prefer WhatsApp? <ArrowUpRight size={16}/></button></div>
    </div>
  </section>
);
