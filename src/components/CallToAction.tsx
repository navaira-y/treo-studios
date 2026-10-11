import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
import { Reveal } from './Reveal';

interface CallToActionProps {
  onNavigate: (path: string) => void;
  heading?: string;
  body?: string;
  onBook?: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({
  onNavigate,
  heading = 'Let’s plan your next step.',
  body = 'Tell us what you are starting or what needs to work better. We will discuss the requirements, a sensible first step and whether Treo is the right team to plan or build it with you.',
  onBook,
}) => (
  <section className="closing-cta" data-closing-cta>
    <div className="max-w-5xl mx-auto px-5 sm:px-8">
      <Reveal mask><h2 className="display-title text-white">{heading}</h2></Reveal>
      <Reveal><p className="cta-body">{body}</p></Reveal>
      <div className="cta-buttons">
        <button type="button" className="cta-primary btn-peach" onClick={onBook || (() => onNavigate('/contact'))}>
          Book a 20-min call <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button type="button" className="cta-secondary" onClick={openWhatsAppModal}>
          WhatsApp us <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
      <ul className="cta-trust" aria-label="Working with Treo">
        <li>Reply within one working day</li>
        <li>Working US, AU and EU hours</li>
        <li>You own the code and the data</li>
      </ul>
    </div>
  </section>
);
