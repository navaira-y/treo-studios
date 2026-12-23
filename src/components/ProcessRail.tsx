import React from 'react';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  { word: 'Discover', duration: 'Free intro call', title: 'Start with the real work.', body: 'We listen, look at your tools and follow the steps your customers and team take.', output: 'Requirements + success criteria' },
  { word: 'Plan', duration: '1–2 weeks', title: 'Agree the first version.', body: 'We decide what to keep, improve and connect, then agree scope, timeline and a fixed quote.', output: 'Brief + fixed proposal' },
  { word: 'Build', duration: '3–12 weeks', title: 'Make something you can try.', body: 'We design and build working versions. Your feedback shapes the next step before launch.', output: 'Working version to review' },
  { word: 'Launch', duration: 'Agreed in your plan', title: 'Test, hand over and support.', body: 'We test the agreed journeys, prepare handover and walk your team through the system.', output: 'Checked build + training' },
];

export const ProcessRail: React.FC = () => (
  <section id="process" className="process-ribbon scroll-mt-24" aria-labelledby="process-heading">
    <div className="studio-container">
      <div className="max-w-2xl">
        <span className="editorial-kicker">HOW WE WORK</span>
        <h2 id="process-heading" className="section-title mt-3">Good builds start here.</h2>
        <p className="mt-4 text-slate-600">Understand it. Then build it. You always know what happens next and what you will receive.</p>
      </div>
      <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.word} className="editorial-card rounded-xl p-6 flex flex-col">
            <div className="flex items-center justify-between font-mono text-xs text-slate-500"><span>0{index + 1} / {step.word.toUpperCase()}</span><span>{step.duration}</span></div>
            <h3 className="mt-5 font-display text-xl">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">{step.body}</p>
            <p className="mt-5 border-t border-slate-200 pt-4 text-xs font-mono text-petrol">YOU RECEIVE: {step.output}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 flex items-center gap-2 text-sm text-slate-500"><ArrowRight size={16} aria-hidden="true" /> Support, maintenance and ownership are agreed in writing before launch.</p>
    </div>
  </section>
);
