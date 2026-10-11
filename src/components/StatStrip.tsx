import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../utils/motion';
import { Reveal } from './Reveal';

const FIGURES = [
  { value: 6, label: 'systems in production', format: (value: number) => Math.round(value).toString() },
  { value: 1800, label: 'candidates on ACELT', format: (value: number) => `${Math.round(value).toLocaleString('en-US')}+` },
  { value: 99.4, label: 'document sorting precision', format: (value: number) => `${value.toFixed(1)}%` },
  { value: 1.2, label: 'to find stock', format: (value: number) => `<${value.toFixed(1)}s` },
];

interface StatStripProps {
  onNavigate?: (path: string) => void;
}

export const StatStrip: React.FC<StatStripProps> = ({ onNavigate }) => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(() => reduced || typeof IntersectionObserver === 'undefined' ? 1 : 0);

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setProgress(1);
      return;
    }
    let frame = 0;
    let started = false;
    let startTime = 0;
    const count = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = Math.min(1, (now - startTime) / 1100);
      setProgress(1 - Math.pow(1 - elapsed, 3));
      if (elapsed < 1) frame = window.requestAnimationFrame(count);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        frame = window.requestAnimationFrame(count);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <section ref={ref} className="proof-section" data-proof-strip aria-labelledby="proof-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="editorial-kicker">Selected work</span>
        <Reveal mask><h2 id="proof-heading" className="section-title mt-3">Work you can explore</h2></Reveal>
        <Reveal><p className="symptoms-intro">Our work includes customer-facing websites and apps, the systems behind daily operations, and software that sorts repeated work.</p></Reveal>
        <div className="proof-strip" aria-label="Figures from our production work">
          {FIGURES.map((figure) => (
            <div role="group" key={figure.label} className="proof-figure" aria-label={`${figure.format(figure.value)} ${figure.label}`}>
              <span className="proof-value" data-final-value={figure.format(figure.value)} aria-hidden="true">
                {figure.format(figure.value * progress)}
              </span>
              <span className="proof-label" aria-hidden="true">{figure.label}</span>
            </div>
          ))}
        </div>
        <Reveal>
          <button
            type="button"
            className="proof-link"
            onClick={() => onNavigate?.('/projects')}
          >
            <span>Explore our projects</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
