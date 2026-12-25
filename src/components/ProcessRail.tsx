import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../utils/motion';

const STEPS = [
  {
    word: 'Understand',
    title: 'Tell us what is not working.',
    body: 'Bring the problem in your own words. We look at your tools and how your team works today.',
    output: 'A clear problem to solve',
  },
  {
    word: 'Plan',
    title: 'Agree the first version.',
    body: 'You review the scope, fixed price and what can wait before work begins. If a simpler setup fits, we will say so.',
    output: 'Written plan and fixed quote',
  },
  {
    word: 'Build',
    title: 'See it working, then shape it.',
    body: 'You try each version as it is built and tell us what to change before we go further.',
    output: 'Working version to review',
  },
  {
    word: 'Launch',
    title: 'Test, hand over and support.',
    body: 'We test the agreed journeys, hand over the work and walk your team through the system. You own the delivered work.',
    output: 'Checked build and training',
  },
];

export const ProcessRail: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * 0.25);
      const progress = reduced
        ? 1
        : Math.min(1, Math.max(0, (window.innerHeight * 0.78 - rect.top) / travel));
      section.style.setProperty('--process-progress', progress.toFixed(4));
      section.dataset.processProgress = progress.toFixed(4);
      section.querySelectorAll<HTMLElement>('[data-process-step]').forEach((step, index) => {
        step.dataset.active = String(progress >= index / STEPS.length);
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} id="process" className="treo-section treo-process" aria-labelledby="process-heading">
      <div className="studio-container">
        <div className="treo-section-head">
          <span className="editorial-kicker">HOW WORKING WITH TREO WORKS</span>
          <h2 id="process-heading">You know what happens next.</h2>
          <p>No technical brief, no pressure and no building before the plan makes sense. That is how Treo becomes a safe place to bring the work.</p>
        </div>
        <div className="treo-process-track" aria-hidden="true"><span /></div>
        <ol className="treo-process-grid">
          {STEPS.map((step, index) => (
            <li key={step.word} className="treo-process-card" data-process-step data-active={reduced ? 'true' : 'false'}>
              <div className="treo-process-top"><span>0{index + 1}</span><span>{step.word}</span></div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <p className="treo-process-output">You receive: {step.output}</p>
            </li>
          ))}
        </ol>
        <p className="treo-process-note"><ArrowRight size={16} aria-hidden="true" /> Questions and feedback are part of the process. Support, maintenance and ownership are agreed in writing before launch.</p>
      </div>
      <div className="treo-merged-promises">
        <span>Fixed price in writing</span><span>You own the work</span><span>Honest advice if simpler fits</span><span>AI checked by a person</span><span>No pressure to proceed</span>
      </div>
    </section>
  );
};
