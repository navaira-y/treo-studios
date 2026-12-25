import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { Pricing } from '../components/Pricing';
import { ProcessRail } from '../components/ProcessRail';
import { ScrollLine } from '../components/ScrollLine';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

const MANIFESTO = 'Most businesses do not need more software. They need less work around the work, a website that explains the offer clearly, and systems that fit the way the team already operates.';
const STICKERS = ['Enquiry assigned', 'Document read', 'Updated, automatically'];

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
  const words = MANIFESTO.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      if (reduced) {
        setProgress(1);
        return;
      }
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * 0.2);
      const next = Math.min(1, Math.max(0, (window.innerHeight * 0.82 - rect.top) / travel));
      setProgress(next);
      section.dataset.manifestoProgress = next.toFixed(4);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} id="who" className="treo-section treo-manifesto" aria-labelledby="who-heading">
      <div className="studio-container">
        <span className="editorial-kicker">WHO WE ARE</span>
        <h2 id="who-heading" className="treo-visually-hidden">A safe place to bring the work</h2>
        <p className="treo-manifesto-text" aria-label={MANIFESTO}>
          {words.map((word, index) => {
            const threshold = index / words.length;
            const filled = reduced || progress >= threshold;
            return (
              <span key={`${word}-${index}`} aria-hidden="true" data-filled={filled} style={{ opacity: filled ? 1 : 0.22 }}>
                {word}{' '}
              </span>
            );
          })}
        </p>
        <div className="treo-stickers" aria-hidden="true">
          {STICKERS.map((sticker, index) => {
            const active = reduced || progress >= 0.28 + index * 0.2;
            return (
              <span key={sticker} data-active={active} style={{ transform: active ? `rotate(${index === 1 ? 2 : -3}deg) scale(1)` : 'rotate(0deg) scale(.82)', opacity: active ? 1 : 0.25 }}>
                <Check size={15} /> {sticker}
              </span>
            );
          })}
        </div>
        <div className="treo-safe-grid">
          <div>
            <h3>A safe place to bring the work.</h3>
            <p>Treo is a small studio for growing businesses that need a website, custom software or AI automation without the agency fog. You will know who you are reaching, what happens first and what the work will cost before we build.</p>
          </div>
          <ul>
            <li><Check size={17} aria-hidden="true" /> Written plan and fixed scope</li>
            <li><Check size={17} aria-hidden="true" /> Plain language, no technical theatre</li>
            <li><Check size={17} aria-hidden="true" /> One clear next step</li>
          </ul>
        </div>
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
      <ScrollLine
        label="home"
        nodes={[
          { label: 'Safe place', at: 0.13, x: 84 },
          { label: 'How we work', at: 0.31, x: 16 },
          { label: 'Services', at: 0.5, x: 84 },
          { label: 'Promises', at: 0.68, x: 16 },
          { label: 'Examples', at: 0.81, x: 82 },
          { label: 'Questions', at: 0.92, x: 18 },
        ]}
      >
        <section className="treo-hero" aria-labelledby="home-heading">
          <div className="studio-container treo-hero-grid">
            <div>
              <span className="editorial-kicker">TREO STUDIOS FOR GROWING BUSINESSES</span>
              <h1 id="home-heading">Grow your business with a website, software and AI that fit how you work.</h1>
              <p className="treo-hero-copy">
                Tell us what is not working. We listen first, explain the options in plain language and agree the scope and fixed price with you before any work begins.
              </p>
              <div className="treo-hero-actions">
                <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>
                  Book a free intro call <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <button type="button" className="treo-button treo-button-dark" onClick={showPricing}>
                  See starting prices <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
              <p className="treo-hero-note">A rough idea is enough. {SITE.responsePromise}</p>
            </div>
            <aside className="treo-next-card" aria-label="What happens next">
              <span className="editorial-kicker">A CLEAR NEXT STEP</span>
              <h2>You know what happens next.</h2>
              <ol>
                <li><span>01</span><div><strong>A conversation first</strong><p>A rough idea is enough. No polished brief needed.</p></div></li>
                <li><span>02</span><div><strong>A plan to review</strong><p>Scope and fixed price agreed in writing.</p></div></li>
                <li><span>03</span><div><strong>A build you can try</strong><p>Working versions, feedback and a clear handover.</p></div></li>
              </ol>
            </aside>
          </div>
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
      </ScrollLine>
    </div>
  );
};
