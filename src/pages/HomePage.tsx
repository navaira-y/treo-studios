import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Plus, Settings } from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { Pricing } from '../components/Pricing';
import { ProcessRail } from '../components/ProcessRail';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

const MANIFESTO = 'We are Treo. We build the website your customers judge you by, the software your team actually enjoys using, and the AI that quietly handles the repeat work, so you can grow without carrying the mess.';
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
    body: 'You see the work as it takes shape and tell us what to change.',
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
    a: 'Starting prices in AUD are listed with the services. After a free intro call, we agree the scope and give you a fixed quote in writing before work begins.',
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
        {PROMISES.map((promise, index) => (
          <article key={promise.title}>
            <span className={`treo-promise-visual visual-${index + 1}`} aria-hidden="true"><i /><i /><i /></span>
            <h3>{promise.title}</h3>
            <p>{promise.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const ExamplesTeaser: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <section className="treo-projects" aria-labelledby="examples-heading">
    <div className="treo-projects-top">
      <span className="treo-projects-eyebrow">SELECTED WORK</span>
      <div className="treo-projects-badge" aria-hidden="true">SELECTED<br />WORK<br />• TREO •</div>
      <h2 id="examples-heading">Work we are<br />proud <em>of.</em></h2>
      <p>Real screens from real builds. Each one replaced a mess of messages, spreadsheets and memory with one calm place to run the job.</p>
    </div>
    <div className="treo-projects-wave">
      <div className="treo-projects-cards">
        <article className="treo-project-card card-orange">
          <div className="treo-project-screen" aria-hidden="true">
            <div className="tp-bar"><span>Valery · Book a visit</span><b>Open</b></div>
            <div className="tp-slots"><span>9:00</span><span className="picked">10:30</span><span>12:00</span><span>1:15</span><span>2:30</span><span>4:00</span></div>
            <div className="tp-cta">Confirm booking</div>
            <div className="tp-toast"><span>✓</span><span><b>Booked for 10:30</b><small>Confirmation sent to the customer</small></span></div>
          </div>
          <div className="tp-meta"><span className="tp-chip">Custom software</span><h3>Valery</h3><p>Customers book themselves in. Nobody plays phone tag.</p></div>
          <button type="button" className="tp-arrow" aria-label="View Valery project" onClick={() => onNavigate('/project/valery-residences')}>↗</button>
        </article>
        <article className="treo-project-card card-cream">
          <div className="treo-project-screen" aria-hidden="true">
            <div className="tp-bar"><span>ACELT · Today</span><b>Live</b></div>
            <div className="tp-timetable">
              <time>09:00</time><div className="tp-lesson">English A2<small>Room 2 · 14 students</small></div>
              <time>10:30</time><div className="tp-lesson hot">Speaking club<small>Reminder sent to 18 students</small></div>
              <time>12:00</time><div className="tp-lesson">Kids phonics<small>Room 1 · 11 students</small></div>
            </div>
          </div>
          <div className="tp-meta"><span className="tp-chip">Software + automation</span><h3>ACELT Admin</h3><p>The timetable runs the reminders. Staff just teach.</p></div>
          <button type="button" className="tp-arrow" aria-label="View ACELT Admin project" onClick={() => onNavigate('/project/acelt-admin')}>↗</button>
        </article>
        <article className="treo-project-card card-petrol">
          <div className="treo-project-screen" aria-hidden="true">
            <div className="tp-bar"><span>PharmaCore · Reorder</span><b>Ready</b></div>
            <div className="tp-order">
              <div className="tp-row"><span>Paracetamol 500mg</span><span>× 40</span></div>
              <div className="tp-row"><span>Vitamin D3</span><span>× 24</span></div>
              <div className="tp-row"><span>Gloves, box</span><span>× 12</span></div>
              <div className="tp-total"><span>Order total</span><span>£486</span></div>
              <div className="tp-approve"><span>Review</span><span className="yes">Approve order</span></div>
            </div>
          </div>
          <div className="tp-meta"><span className="tp-chip">Custom software</span><h3>PharmaCore</h3><p>Low stock becomes a ready order. One tap approves it.</p></div>
          <button type="button" className="tp-arrow" aria-label="View PharmaCore project" onClick={() => onNavigate('/project/pharmacore-pos')}>↗</button>
        </article>
      </div>
    </div>
    <div className="treo-projects-marquee" aria-hidden="true"><span>WEBSITES ✕ CUSTOM SOFTWARE ✕ AI AUTOMATION ✕ WEBSITES ✕ CUSTOM SOFTWARE ✕ AI AUTOMATION ✕&nbsp;</span></div>
    <p className="treo-projects-note">Screens shown with sample data. <button type="button" onClick={() => onNavigate('/projects')}>See all projects</button></p>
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
  const showProcess = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('process')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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
            <p className="treo-hero-v2-copy">Tell us what is not working. We listen first, explain the options in plain language and agree scope and fixed price before we build.</p>
            <div className="treo-hero-actions">
              <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
              <button type="button" className="treo-button treo-button-dark" onClick={showProcess}>See how it works <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            <p className="treo-hero-note">A rough idea is enough. No pressure to proceed.</p>
            <div className="treo-hero-auto" aria-hidden="true">
              <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
                <path className="auto-wire" d="M60 430 C300 430 320 150 560 150 C800 150 820 380 1140 380" />
                <path className="auto-wire auto-wire-faint" d="M60 150 C340 150 420 470 700 470 C900 470 980 220 1140 220" />
                <path className="auto-wire auto-wire-faint" d="M200 540 C420 340 760 340 1000 90" />
                <circle className="auto-pulse" r="7"><animateMotion dur="7s" repeatCount="indefinite" path="M60 430 C300 430 320 150 560 150 C800 150 820 380 1140 380" /></circle>
                <circle className="auto-pulse auto-pulse-2" r="6"><animateMotion dur="9s" repeatCount="indefinite" path="M60 150 C340 150 420 470 700 470 C900 470 980 220 1140 220" /></circle>
                <circle className="auto-pulse auto-pulse-3" r="5"><animateMotion dur="11s" repeatCount="indefinite" path="M200 540 C420 340 760 340 1000 90" /></circle>
              </svg>
              <span className="auto-chip chip-1">Enquiry received</span>
              <span className="auto-chip chip-2">Reply sent</span>
              <span className="auto-chip chip-3">Booked</span>
              <span className="auto-chip chip-4">Reminder scheduled</span>
              <span className="auto-chip chip-5">Follow-up done</span>
            </div>
          </div>
        </section>

        <Manifesto />
        <ProcessRail />
        <div id="services" className="scroll-mt-24">
          <Pricing />
        </div>
        <ExamplesTeaser onNavigate={onNavigate} />
        <FaqAccordion />
        <CallToAction onNavigate={onNavigate} />
      </>
    </div>
  );
};
