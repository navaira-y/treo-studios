import React, { useEffect, useRef, useState } from 'react';
import { nearestRailPanel, railMetrics, useReducedMotion, useScrollProgress, useViewportSize } from '../utils/motion';
import { Reveal } from './Reveal';

const STEPS = [
  { name: 'READ', output: 'A written brief', body: 'We work through the idea, the customer needs and any existing records before deciding what the first build should do.' },
  { name: 'MAP', output: 'A workflow and build plan', body: 'We map the customer journey and the work behind it, including the screens, handoffs and tools the business needs.' },
  { name: 'BUILD', output: 'A website, app or working system', body: 'We design and build a working version, so you can try the experience before the next part is added.' },
  { name: 'AUTOMATE', output: 'Less repeated handling', body: 'Where repeated work is clear enough to check, we connect the tools and add automation that has a defined job.' },
];

export const ProcessRail: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(sectionRef);
  const reduced = useReducedMotion();
  const { width } = useViewportSize();
  const gutter = Math.max(20, Math.min(80, width * 0.045));
  const panel = width < 768 ? width - 2 * gutter : Math.min(width * 0.66, 720);
  const gap = 24;
  const [travel, setTravel] = useState(() => railMetrics(width, panel, gap, gutter).travel);

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      // Read the actual laid-out widths, not an approximation of the last card.
      setTravel(track.scrollWidth && viewport.clientWidth
        ? Math.max(0, track.scrollWidth - viewport.clientWidth)
        : railMetrics(width, panel, gap, gutter).travel);
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (viewportRef.current) observer?.observe(viewportRef.current);
    if (trackRef.current) observer?.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [width, panel, gutter]);

  const active = nearestRailPanel(progress, width, panel, gap, gutter);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="process-section"
      data-reduced-motion={reduced}
      aria-labelledby="process-heading"
      style={{ '--rail-gutter': `${gutter}px`, '--rail-panel': `${panel}px` } as React.CSSProperties}
    >
      <div className="process-sticky">
        <div className="process-heading-wrap">
          <Reveal mask><h2 id="process-heading" className="display-title text-white">How we work</h2></Reveal>
          <Reveal><p className="process-intro">An idea needs a plan before it needs a stack. An existing business needs the same attention to its customers, records and daily work.</p></Reveal>
        </div>
        <div ref={viewportRef} className="process-viewport">
          <div
            ref={trackRef}
            className="process-track"
            data-process-track
            data-travel={travel}
            style={{ transform: reduced ? 'none' : `translate3d(${-progress * travel}px, 0, 0)` }}
          >
            {STEPS.map((step, index) => (
              <article
                key={step.name}
                className="process-panel"
                data-process-panel={step.name}
                data-active={!reduced && index === active}
                aria-current={index === active && !reduced ? 'step' : undefined}
              >
                <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.name}</h3>
                <p>{step.body}</p>
                <span className="process-output">{step.output}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="process-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </section>
  );
};
