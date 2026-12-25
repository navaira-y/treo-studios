import React from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AboutScrollLine } from '../components/AboutScrollLine';
import { CallToAction } from '../components/CallToAction';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';

const PRINCIPLES = [
  {
    title: 'A conversation first',
    body: 'Bring a rough idea or an unfinished problem. We ask questions and explain the next step in plain language.',
  },
  {
    title: 'Fixed quote, no surprises',
    body: 'You get a clear scope and fixed price in writing before we build. If a simpler setup fits, we will say so.',
  },
  {
    title: 'Working versions, not slideware',
    body: 'You review real, working software at each stage and shape the next step with feedback.',
  },
  {
    title: 'You own the work',
    body: 'The delivered website, system, content and accounts are yours under the written proposal. Handover and training are included.',
  },
];

export const AboutPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <div className="treo-page">
    <AboutScrollLine>
      <section className="treo-page-hero" aria-labelledby="about-heading">
        <div className="studio-container">
          <span className="editorial-kicker">ABOUT TREO STUDIOS</span>
          <h1 id="about-heading">Understand it. Then build it.</h1>
          <p className="treo-page-lead">
            Treo Studios plans, designs and builds websites, custom software and AI automation for {SITE.audience}. We start with your customers, your team and the work between them, then build what needs to work better.
          </p>
          <div className="treo-hero-actions">
            <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>
              Book a free intro call <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <button type="button" className="treo-button treo-button-dark" onClick={() => onNavigate('/projects')}>
              See project examples <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <p className="treo-hero-note">{SITE.responsePromise}</p>
        </div>
      </section>

      <section className="treo-section" aria-labelledby="about-safe-heading">
        <div className="studio-container treo-two-column">
          <div>
            <span className="editorial-kicker">WHO YOU REACH</span>
            <h2 id="about-safe-heading">A safe place to bring important work.</h2>
          </div>
          <div className="treo-copy-stack">
            <p>You do not need a polished brief or a technical vocabulary. Bring what you know about the business and where the work gets stuck. We will help turn that into a clear first version.</p>
            <p>Before building, you review the written plan, scope and fixed price. During the build, you review working versions. At handover, you own the delivered work and know how to use it.</p>
            <ul className="treo-check-list">
              <li><Check size={17} aria-hidden="true" /> Written plan before build</li>
              <li><Check size={17} aria-hidden="true" /> Honest advice if a simpler setup fits</li>
              <li><Check size={17} aria-hidden="true" /> No pressure to proceed</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="treo-section treo-promises" aria-labelledby="principles-heading">
        <div className="studio-container">
          <div className="treo-section-head">
            <span className="editorial-kicker">HOW WE WORK</span>
            <h2 id="principles-heading">What you can expect.</h2>
          </div>
          <div className="treo-promise-grid treo-promise-grid-two">
            {PRINCIPLES.map((principle) => (
              <article key={principle.title}>
                <Check size={19} aria-hidden="true" />
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="treo-section" aria-labelledby="about-offer-heading">
        <div className="studio-container treo-two-column">
          <div>
            <span className="editorial-kicker">WHAT WE DO</span>
            <h2 id="about-offer-heading">Plan it. Design it. Build it.</h2>
          </div>
          <div className="treo-link-panel">
            <button type="button" onClick={() => onNavigate('/services')}>Business and product planning <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="button" onClick={() => onNavigate('/services')}>Websites, stores and business systems <ArrowRight size={16} aria-hidden="true" /></button>
            <button type="button" onClick={() => onNavigate('/services')}>AI automation and integrations <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </section>

      <CallToAction onNavigate={onNavigate} />
    </AboutScrollLine>
  </div>
);
