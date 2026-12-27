import React from 'react';
import { ArrowRight, Check, MessageCircle, FileSpreadsheet, StickyNote, KeyRound, MonitorCheck, MessagesSquare, ClipboardCheck } from 'lucide-react';

const STEPS = [
  { word: 'Understand', title: 'Tell us what is not working.', body: 'Bring the problem in your own words. We look at your tools, your messages and how your team works today, then name the one problem worth solving first.', features: ['Your current tools, reviewed', 'Where work gets stuck', 'What your team repeats daily', 'Honest advice if simpler fits'], output: 'A clear problem to solve', tone: 'peach' },
  { word: 'Plan', title: 'Agree the first version.', body: 'You see the scope, the fixed price and what can wait, in writing, before any building starts. Nothing begins until the plan makes sense to you.', features: ['Written scope, plain language', 'Fixed price agreed upfront', 'What can wait, listed clearly', 'No pressure to proceed'], output: 'Written plan and fixed quote', tone: 'mint' },
  { word: 'Build', title: 'See it working, then shape it.', body: 'You try each version as it is built and tell us what to change before we go further. AI parts are checked by a person, not left to guess.', features: ['Working versions to try', 'Your feedback, built in', 'AI checked by a person', 'Changes agreed before they happen'], output: 'Working version to review', tone: 'sand' },
  { word: 'Launch', title: 'Test, hand over and support.', body: 'We test the journeys your customers actually take, walk your team through the system, and hand over the keys. The work, accounts and data are yours.', features: ['Real customer journeys tested', 'Your team walked through it', 'You own the work and accounts', 'Support agreed in writing'], output: 'Checked build and training', tone: 'teal' },
];

const Diagram: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) return (
    <div className="treo-flow treo-flow-understand" aria-hidden="true">
      <div className="treo-flow-sources">
        <span><MessageCircle size={15} /> Messages waiting</span>
        <span><FileSpreadsheet size={15} /> Spreadsheet, version 7</span>
        <span><StickyNote size={15} /> Sticky notes and chasing</span>
      </div>
      <svg className="treo-flow-lines" viewBox="0 0 120 220" preserveAspectRatio="none"><path d="M0 30 C60 30 60 110 120 110" /><path d="M0 110 L120 110" /><path d="M0 190 C60 190 60 110 120 110" /></svg>
      <div className="treo-flow-target"><small>TREO MAPS IT</small><strong>One clear problem</strong><span>The first thing worth fixing</span></div>
    </div>
  );
  if (index === 1) return (
    <div className="treo-flow treo-flow-doc" aria-hidden="true">
      <div className="treo-flow-doc-head"><span>First version plan</span><b>Fixed price</b></div>
      <ul>
        <li><Check size={15} /> Website that takes bookings</li>
        <li><Check size={15} /> Enquiries in one place</li>
        <li><Check size={15} /> Reminder messages, automatic</li>
        <li className="is-later"><span>Later</span> Loyalty programme</li>
      </ul>
      <div className="treo-flow-doc-foot"><span>Scope and price, in writing</span><b>You approve first</b></div>
    </div>
  );
  if (index === 2) return (
    <div className="treo-flow treo-flow-build" aria-hidden="true">
      <div className="treo-flow-browser">
        <div className="treo-flow-browser-bar"><i /><i /><i /><span>your-business.com</span></div>
        <div className="treo-flow-screen">
          <div className="treo-flow-screen-head"><strong>Book a visit</strong><span>Version 2</span></div>
          <div className="treo-flow-slots"><span>9:00</span><span className="is-picked">10:30</span><span>12:00</span><span>2:30</span></div>
          <div className="treo-flow-cta">Confirm booking</div>
        </div>
      </div>
      <div className="treo-flow-comment"><MessagesSquare size={15} /><span><b>You:</b> This bit, simpler.</span><b className="treo-flow-done">Done</b></div>
    </div>
  );
  return (
    <div className="treo-flow treo-flow-launch" aria-hidden="true">
      <div className="treo-flow-live"><span className="treo-flow-dot" /><strong>Live and taking bookings</strong><span>Checked today</span></div>
      <ul>
        <li><MonitorCheck size={16} /> Customer journey tested end to end</li>
        <li><ClipboardCheck size={16} /> Team trained on the system</li>
        <li><KeyRound size={16} /> Accounts, code and data handed to you</li>
      </ul>
      <div className="treo-flow-owner">Owner: you. Not locked in.</div>
    </div>
  );
};

export const ProcessRail: React.FC = () => (
  <section id="process" className="treo-section treo-process" aria-labelledby="process-heading">
    <div className="studio-container">
      <div className="treo-section-head">
        <span className="editorial-kicker">HOW WORKING WITH TREO WORKS</span>
        <h2 id="process-heading">Everything around your work, handled.</h2>
        <p>No technical brief, no pressure and no building before the plan makes sense. Four steps, each one visible, each one leaving something in your hands.</p>
      </div>
      <ol className="treo-process-grid">
        {STEPS.map((step, index) => (
          <li key={step.word} className={`treo-process-card tone-${step.tone}`}>
            <div className="treo-process-copy">
              <div className="treo-process-top"><span>{index + 1} / {STEPS.length}</span><span>{step.word}</span></div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <ul className="treo-process-features">
                {step.features.map((f) => <li key={f}><Check size={15} aria-hidden="true" />{f}</li>)}
              </ul>
              <p className="treo-process-output">You receive: {step.output}</p>
            </div>
            <div className="treo-process-stage"><Diagram index={index} /></div>
          </li>
        ))}
      </ol>
      <p className="treo-process-note"><ArrowRight size={16} aria-hidden="true" /> Questions and feedback are part of the process. Support, maintenance and ownership are agreed in writing before launch.</p>
    </div>
  </section>
);
