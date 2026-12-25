import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { Pricing } from '../components/Pricing';
import { ProcessRail } from '../components/ProcessRail';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

const MANIFESTO = 'We are Treo. We build the website your customers judge you by, the software your team actually enjoys using, and the AI that quietly handles the repeat work, so your business feels lighter, clearer and in control.';
const MANIFESTO_STICKERS = [
  { at: 0.48, text: 'software = one place for the job', className: 'sticker-one' },
  { at: 0.82, text: 'AI = repeat work, checked by a person', className: 'sticker-two' },
  { at: 0.985, text: 'your mess-sorting growth buddies', className: 'sticker-three' },
];

const PROMISES = [
  {
    title: 'A written plan before we build',
    body: 'You see the first version, the scope and the fixed price in writing before work begins.',
  },
  {
    title: 'Honest advice if simpler fits',
    body: 'If a tool you already pay for can solve it, or a smaller setup is enough, we will say so.',
  },
  {
    title: 'You own the work',
    body: 'The delivered website, system, content and accounts are yours under the written proposal.',
  },
  {
    title: 'Working versions, not slideware',
    body: 'You review real work as it takes shape and shape the next step with feedback.',
  },
  {
    title: 'AI with a person checking',
    body: 'We agree what data AI can see before connecting anything. Important outputs get human review.',
  },
  {
    title: 'No pressure to proceed',
    body: 'Ask questions, review the plan and take your time. Sending an enquiry does not start a project.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What does a project cost?',
    a: 'Starting prices in AUD are listed with the services. They are for a focused first version. After a free intro call, we agree the scope and give you a fixed quote in writing before work begins.',
  },
  {
    q: 'What if we know the problem, but not the solution?',
    a: 'You do not need a technical brief. Bring the task that takes too long, the information that gets lost, or the experience you want to improve. Planning can define a useful first version and the honest options around it.',
  },
  {
    q: 'Can you improve what we already use?',
    a: 'Yes. We look at your existing website, tools and workflow before recommending changes. A connection, focused redesign or simpler setup may make more sense than replacing everything.',
  },
  {
    q: 'What could AI do for our business?',
    a: 'AI can help answer routine enquiries, pull information from documents, search company knowledge and prepare follow-ups. We agree what data it can see before connecting anything, and a person reviews important outputs.',
  },
  {
    q: 'Who owns the finished work?',
    a: 'The delivered website, system and content are yours under the written proposal. Handover and training are included. Any third-party licences are listed in the scope.',
  },
  {
    q: 'What happens after launch?',
    a: 'We test the agreed journeys and provide handover and training. Support, maintenance, running costs and any ongoing changes are scoped and priced in writing before launch.',
  },
  {
    q: 'Can we take our time to decide?',
    a: 'Yes. You can ask questions and review the written proposal before deciding whether to proceed. There is no pressure to say yes on the first call.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'One person who can explain the business and the work, access to any existing tools we need, and feedback on working versions. You do not need to prepare a technical specification.',
  },
];

const Manifesto: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  const chars = MANIFESTO.split('');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      if (reduced) { setProgress(1); return; }
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, -rect.top / travel)));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [reduced]);

  const frontier = progress * (chars.length + 22);
  return (
    <section ref={sectionRef} id="who" className="treo-manifesto-v2" aria-labelledby="who-heading">
      <div className="treo-manifesto-v2-sticky">
        <span className="treo-manifesto-eyebrow"><i /> WHO WE ARE</span>
        <h2 id="who-heading" className="treo-visually-hidden">Who Treo is and how we help your business</h2>
        <p className="treo-manifesto-v2-text" aria-label={MANIFESTO}>
          {chars.map((char, index) => {
            const distance = frontier - index;
            const state = reduced || distance > 14 ? 'done' : distance > 0 ? 'frontier' : 'ghost';
            const weight = state === 'done' ? 760 : state === 'frontier' ? 820 : 430;
            const width = state === 'ghost' ? 72 : 96;
            return <span key={index} aria-hidden="true" data-state={state} style={{ fontWeight: weight, fontVariationSettings: `'wdth' ${width}` }}>{char}</span>;
          })}
        </p>
        {MANIFESTO_STICKERS.map((sticker) => (
          <span key={sticker.text} className={`treo-manifesto-sticker ${sticker.className}`} data-visible={reduced || progress >= sticker.at}>{sticker.text}</span>
        ))}
      </div>
    </section>
  );
};

const Promises: React.FC = () => (
  <section className="treo-section treo-promises" aria-labelledby="promises-heading">
    <div className="studio-container">
      <div className="treo-section-head">
        <span className="editorial-kicker">WHAT WORKING WITH US FEELS LIKE</span>
        <h2 id="promises-heading">Promises we put in writing.</h2>
        <p>These are Treo promises, not customer quotes. They are how we remove fear before you hand over important work.</p>
      </div>
      <div className="treo-promise-grid">
        {PROMISES.map((promise) => (
          <article key={promise.title}>
            <Check size={19} aria-hidden="true" />
            <h3>{promise.title}</h3>
            <p>{promise.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const ExamplesTeaser: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <section className="treo-section treo-examples" aria-labelledby="examples-heading">
    <div className="studio-container treo-examples-grid">
      <div>
        <span className="editorial-kicker">EXAMPLES</span>
        <h2 id="examples-heading">See the kind of work Treo builds.</h2>
        <p>Explore interface examples for retail operations, learning tools and customer journeys. Previews are illustrative and sample data is labelled where it is used.</p>
        <button type="button" className="treo-button treo-button-dark" onClick={() => onNavigate('/projects')}>
          View project examples <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="treo-example-stack" aria-hidden="true">
        <span>PharmaCore</span>
        <span>ACELT Admin</span>
        <span>Valery</span>
      </div>
    </div>
  </section>
);

const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="faq-section treo-faq" aria-labelledby="faq-heading">
      <div className="studio-container">
        <div className="section-eyebrow"><span>QUESTIONS BEFORE WE TALK</span></div>
        <div className="faq-editorial-grid">
          <div className="faq-heading-block">
            <h2 id="faq-heading">Questions, answered<br /><span>plainly.</span></h2>
            <p>No finished brief needed.<br />Start with what you know.</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, index) => {
              const open = openIndex === index;
              return (
                <div key={item.q} className="faq-item" data-open={open}>
                  <h3>
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenIndex(open ? -1 : index)}
                    >
                      <span className="faq-row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span className="faq-row-title">{item.q}</span>
                      <Plus size={18} aria-hidden="true" className="faq-icon" />
                    </button>
                  </h3>
                  {open && (
                    <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`}>
                      <p className="faq-answer">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomePage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const showPricing = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('pricing')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="treo-page treo-home">
      <>
        <section className="treo-hero-v2" aria-labelledby="home-heading">
          <div className="treo-hero-v2-inner">
            <span className="treo-hero-eyebrow">TREO STUDIOS FOR GROWING BUSINESSES · WEBSITES, SOFTWARE & AI</span>
            <h1 id="home-heading">
              <span>Grow your</span>
              <span>business<em>.</em></span>
              <span className="treo-hero-outline">We build</span>
              <span>what helps<em>.</em></span>
            </h1>
            <span className="treo-hero-sticker sticker-web">a website that sells the offer</span>
            <span className="treo-hero-sticker sticker-soft">software without the busywork</span>
            <span className="treo-hero-sticker sticker-ai">AI for the repeat work</span>
            <span className="treo-hero-sticker sticker-mess">professional mess-sorters, growth buddies for hire</span>
            <p className="treo-hero-v2-copy">Tell us what is not working. We listen first, explain the options in plain language and agree scope and fixed price before we build.</p>
            <div className="treo-hero-actions">
              <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
              <button type="button" className="treo-button treo-button-dark" onClick={showPricing}>See starting prices <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            <p className="treo-hero-note">A rough idea is enough. {SITE.responsePromise}</p>
            <div className="treo-hero-stage" aria-hidden="true">
              <svg className="treo-hero-route" viewBox="0 0 1200 360" preserveAspectRatio="none"><path d="M-20 300 C 220 80, 420 340, 650 170 C 850 25, 1030 260, 1220 90" /></svg>
              <div className="treo-stage-browser">
                <div className="treo-stage-bar"><i /><i /><i /><span>yourbusiness.com</span></div>
                <strong>Clear offer.<br />Easy enquiry.</strong>
                <span className="treo-stage-button">Book now</span>
              </div>
              <div className="treo-stage-card card-job"><small>NEW ENQUIRY</small><strong>Assigned</strong><span>Right person, right away</span></div>
              <div className="treo-stage-card card-done"><small>REPEAT WORK</small><strong>Handled</strong><span>Checked by a person</span></div>
              <div className="treo-stage-phone"><small>Today</small><strong>All caught up</strong><span>✓ Enquiries answered</span><span>✓ Documents read</span><span>✓ Team updated</span></div>
            </div>
          </div>
          <div className="treo-marquee" aria-hidden="true"><div>UNDERSTAND IT · THEN BUILD IT · UNDERSTAND IT · THEN BUILD IT · UNDERSTAND IT · THEN BUILD IT · </div></div>
        </section>

        <Manifesto />
        <ProcessRail />
        <div id="services" className="scroll-mt-24">
          <Pricing />
          <div className="studio-container treo-services-link">
            <button type="button" onClick={() => onNavigate('/services')}>
              Compare services and scope in detail <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <Promises />
        <ExamplesTeaser onNavigate={onNavigate} />
        <FaqAccordion />
        <CallToAction onNavigate={onNavigate} />
      </>
    </div>
  );
};
