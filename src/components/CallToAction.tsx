import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';
import { openWhatsAppModal } from '../utils/whatsapp';

interface CallToActionProps {
  onNavigate: (path: string) => void;
  heading?: string;
  body?: string;
  onBook?: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({
  onNavigate,
  heading = 'Start with what is not working.',
  body = 'A rough idea is enough. We will listen, ask useful questions and help you see the next step, with no polished brief required.',
  onBook,
}) => (
  <section className="treo-final-cta" data-closing-cta>
    <div className="studio-container treo-final-grid">
      <div>
        <span className="editorial-kicker">A SAFE PLACE TO START</span>
        <h2>{heading}</h2>
        <p>{body}</p>
        <p className="treo-final-note">{SITE.responsePromise} You can ask questions before deciding whether to proceed.</p>
        <div className="treo-final-secondary">
          <button type="button" onClick={() => onNavigate('/services')}>See services and starting prices</button>
          <button type="button" onClick={openWhatsAppModal}>Prefer WhatsApp?</button>
        </div>
      </div>
      <button type="button" className="treo-final-book" onClick={onBook || openBookingModal}>
        <ArrowUpRight aria-hidden="true" />
        <span>Book a<br />free call.</span>
        <small>Pick a time that suits you</small>
      </button>
    </div>
  </section>
);
