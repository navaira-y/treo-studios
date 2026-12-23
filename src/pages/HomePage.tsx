import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { SelectedWork } from '../components/SelectedWork';
import { ProcessRail } from '../components/ProcessRail';
import { CallToAction } from '../components/CallToAction';
import { Pricing } from '../components/Pricing';
import { SITE, bookingHref } from '../config/site';

const FAQ_ITEMS = [
  { q: 'What does a project cost?', a: 'Starting prices in AUD are listed in the services and pricing section. After a free intro call, we agree the scope and give you a fixed quote in writing before work begins.' },
  { q: 'How long will my project take?', a: 'Typical timelines are shown for each starting package: planning 1–2 weeks, websites/stores 3–5 weeks, custom software 6–12 weeks, and AI automation 3–6 weeks. Your agreed schedule is confirmed in the proposal.' },
  { q: 'Can you improve what we already use?', a: 'Yes. We look at your existing website, tools and workflow before recommending changes. A connection or focused redesign may make more sense than replacing everything.' },
  { q: 'What if we know the problem, but not the solution?', a: 'You do not need a technical brief. Bring the task that takes too long, the information that gets lost, or the experience you want to improve. We can help define a useful first version.' },
  { q: 'Can we take our time to decide?', a: 'You can ask questions and review the written proposal before deciding whether to proceed. Sending an enquiry does not start a project.' },
  { q: 'What could AI do for our business?', a: 'AI can help answer routine enquiries, pull information from documents, search company knowledge and prepare follow-ups. We build those capabilities into your tools with human review where needed.' },
  { q: 'Can you help before the business launches?', a: 'Yes. We can work from an idea, define the customer journey and first build, then give the business its online home.' },
  { q: 'Do you build websites as well as apps?', a: 'Yes. Brand websites, stores, customer portals and mobile products sit alongside the internal systems we build for running a business.' },
  { q: 'Who owns the finished work?', a: 'The delivered website, system and content are yours under the written proposal. Handover and training are included; any third-party licences are listed in the scope.' },
  { q: 'What happens after launch?', a: 'We test the agreed journeys and provide handover and training. Support, maintenance and any ongoing changes are scoped and priced in writing before launch.' },
  { q: 'Where are you based and when do you reply?', a: `Treo Studios is based in ${SITE.location}. We use Australia time (AEST/AEDT), Monday–Friday, and reply within one business day.` },
  { q: 'What do you need from us to start?', a: 'One person who can explain the business and the work, access to any existing tools we need, and feedback on working versions. You do not need to prepare a technical specification.' },
];

const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  return (
    <section id="faq" className="faq-section scroll-mt-24" aria-labelledby="faq-heading">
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
                    <button type="button" className="faq-question" aria-expanded={open} aria-controls={`faq-panel-${index}`} id={`faq-button-${index}`} onClick={() => setOpenIndex(open ? -1 : index)}>
                      <span className="faq-row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span className="faq-row-title">{item.q}</span>
                      <Plus size={18} aria-hidden="true" className="faq-icon" />
                    </button>
                  </h3>
                  {open && <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`}><p className="faq-answer">{item.a}</p></div>}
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
  const isExternalBooking = bookingHref.startsWith('http');
  const handleBooking = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isExternalBooking) { event.preventDefault(); onNavigate('/contact'); }
  };
  const showPricing = () => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="w-full bg-white text-petrol">
      <section className="relative overflow-hidden bg-[#FAF8F5] pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="studio-container grid gap-12 lg:grid-cols-[1.35fr_.65fr] lg:items-center">
          <div>
            <span className="editorial-kicker">TREO STUDIOS · {SITE.location.toUpperCase()}</span>
            <h1 className="display-title mt-5 max-w-4xl">Websites, software &amp; AI for growing businesses.</h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">Tell us what’s not working. We’ll listen first, explain the options in plain language, and agree the scope and cost with you before any work begins.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={bookingHref} target={isExternalBooking ? '_blank' : undefined} rel={isExternalBooking ? 'noopener noreferrer' : undefined} onClick={handleBooking} className="btn-peach inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm">Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></a>
              <button type="button" onClick={showPricing} className="btn-petrol inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm">See starting prices <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            <p className="mt-5 text-sm text-slate-500">A rough idea is enough. {SITE.responsePromise}</p>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm" aria-label="What happens next">
            <span className="editorial-kicker">A CLEAR NEXT STEP</span>
            <h2 className="mt-4 text-2xl sm:text-3xl">You know what<br />happens next.</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-600">
              <li className="flex gap-3"><span className="font-mono text-xs text-[#014e62]">01</span><span><strong className="block text-petrol">A conversation first</strong>A rough idea is enough. No polished brief needed.</span></li>
              <li className="flex gap-3"><span className="font-mono text-xs text-[#014e62]">02</span><span><strong className="block text-petrol">A plan to review</strong>Scope, timeline and price agreed in writing.</span></li>
              <li className="flex gap-3"><span className="font-mono text-xs text-[#014e62]">03</span><span><strong className="block text-petrol">A build you can try</strong>Working versions, feedback and a clear handover.</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <SelectedWork onNavigate={onNavigate} />
      <ProcessRail />
      <div id="services" className="scroll-mt-24"><Pricing onNavigate={onNavigate} /></div>
      <FaqAccordion />
      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
