import React from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { Pricing } from '../components/Pricing';
import { ProcessRail } from '../components/ProcessRail';
import { ScrollLine } from '../components/ScrollLine';
import { openBookingModal } from '../utils/booking';

const CHOOSING = [
  'Start with planning if the problem is clear but the right build is not.',
  'Start with a website if customers cannot understand or trust the offer quickly.',
  'Start with AI automation if one repeated workflow is taking too much time.',
  'Start with custom software if spreadsheets and disconnected tools run the operation.',
];

export const ServicesPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <div className="treo-page">
    <ScrollLine
      label="services"
      nodes={[
        { label: 'Choose', at: 0.1, x: 84 },
        { label: 'Services', at: 0.38, x: 16 },
        { label: 'How we work', at: 0.72, x: 82 },
        { label: 'Next step', at: 0.92, x: 18 },
      ]}
    >
      <section className="treo-page-hero" aria-labelledby="services-heading">
        <div className="studio-container treo-page-hero-grid">
          <div>
            <span className="editorial-kicker">SERVICES</span>
            <h1 id="services-heading">Help for the work that is not working.</h1>
            <p>Websites, custom software and AI automation for growing businesses. Start with the problem, compare the starting prices, then book a call only when you are ready.</p>
            <div className="treo-hero-actions">
              <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>
                Book a free intro call <ArrowUpRight size={17} aria-hidden="true" />
              </button>
              <a className="treo-button treo-button-dark" href="#pricing">
                See starting prices <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className="treo-next-card" aria-label="Choosing a starting point">
            <span className="editorial-kicker">WHERE TO START</span>
            <h2>Choose the smallest useful step.</h2>
            <ul className="treo-choice-list">
              {CHOOSING.map((item) => (
                <li key={item}><Check size={17} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <Pricing
        detailed
        heading="Four focused ways to start."
        intro="Each starting price covers a focused first version. The included and not included lists show where the starting scope ends, so you can judge the price without guessing."
      />
      <ProcessRail />

      <section className="treo-section treo-services-faq" aria-labelledby="services-faq-heading">
        <div className="studio-container treo-two-column">
          <div>
            <span className="editorial-kicker">BEFORE YOU DECIDE</span>
            <h2 id="services-faq-heading">Still weighing it up?</h2>
            <p>Read the plain answers on cost, ownership, AI data and what happens after launch. Or bring the rough problem to a free intro call and we will help you choose the smallest useful step.</p>
          </div>
          <div className="treo-link-panel">
            <button type="button" onClick={() => onNavigate('/')}>Read questions on the homepage <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="button" onClick={() => onNavigate('/projects')}>See project examples <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="button" onClick={() => onNavigate('/contact')}>Send a message instead <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </section>

      <CallToAction onNavigate={onNavigate} heading="Bring the rough problem." />
    </ScrollLine>
  </div>
);
