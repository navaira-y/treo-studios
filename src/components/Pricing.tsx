import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { PRICING, PRICING_NOTE } from '../content/pricing';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

interface PricingProps { detailed?: boolean; heading?: string; intro?: string; }

const SERVICE_ART: Record<string, React.ReactNode> = {
  planning: <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="42" /><path d="M60 18v18M60 84v18M18 60h18M84 60h18" /><path d="m76 44-10 22-22 10 10-22z" /></svg>,
  website: <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="24" width="84" height="66" rx="10" /><path d="M18 42h84M34 33h.1M48 33h.1M38 90l-8 14M82 90l8 14" /><path d="m52 58 14 8-14 8z" /></svg>,
  'ai-automation': <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="34" cy="34" r="13" /><circle cx="86" cy="60" r="13" /><circle cx="38" cy="88" r="13" /><path d="M46 40c16 4 18 8 27 13M76 68c-12 8-16 10-25 14M34 47v28" /><path d="m86 34 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" /></svg>,
  software: <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 16 102 38v44L60 104 18 82V38z" /><path d="M18 38l42 22 42-22M60 60v44M39 27l42 22" /></svg>,
};

const splitName = (name: string) => {
  const words = name.split(' ');
  return words.length === 1 ? [name, ''] : [words[0], words.slice(1).join(' ')];
};

export const Pricing: React.FC<PricingProps> = ({
  detailed = false,
  heading = 'This is our thing.',
  intro = 'Not ready for a call? Follow the line. Each starting price is for a focused first version, with scope and fixed price agreed in writing before we build.',
}) => {
  const journeyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const journey = journeyRef.current;
    const path = progressRef.current;
    if (!journey || !path) return;
    const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 2400;
    path.style.strokeDasharray = String(length);
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = journey.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * 0.42);
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.68 - rect.top) / travel));
      path.style.strokeDashoffset = String(length * (1 - progress));
      journey.dataset.scrollProgress = progress.toFixed(4);
      journey.querySelectorAll<HTMLElement>('[data-service-stop]').forEach((stop) => {
        stop.dataset.active = String(progress >= Number(stop.dataset.at || 0));
      });
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(draw); };
    draw();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(journey);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { observer?.disconnect(); window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [reduced]);

  const route = 'M 930 -30 C 760 90, 300 70, 210 210 C 130 335, 390 405, 610 430 C 845 457, 930 555, 825 690 C 720 825, 350 790, 230 905 C 115 1015, 330 1125, 590 1140 C 820 1153, 905 1245, 790 1360 C 675 1475, 300 1455, 90 1580';
  const headingParts = heading.split('.').filter(Boolean);

  return (
    <section id="pricing" className="treo-services-journey" aria-labelledby="pricing-heading" data-scroll-line="services">
      <div className="treo-services-head">
        <span className="treo-services-eyebrow">OUR SERVICES</span>
        <h2 id="pricing-heading">{headingParts.map((part, index) => <span key={part}>{part.trim()}{index === headingParts.length - 1 ? <em>.</em> : '.'}</span>)}</h2>
        <p>{intro}</p>
      </div>
      <div ref={journeyRef} className="treo-services-route">
        <svg className="treo-services-line" viewBox="0 0 1000 1600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="treo-services-line-ghost" d={route} vectorEffect="non-scaling-stroke" />
          <path ref={progressRef} className="treo-services-line-progress scroll-line-progress" d={route} vectorEffect="non-scaling-stroke" />
          <circle className="treo-services-terminal" cx="930" cy="8" r="17" vectorEffect="non-scaling-stroke" />
          <circle className="treo-services-terminal" cx="90" cy="1572" r="17" vectorEffect="non-scaling-stroke" />
        </svg>
        {PRICING.map((tier, index) => {
          const [first, rest] = splitName(tier.name);
          return (
            <article key={tier.id} className={`treo-service-stop treo-service-stop-${index + 1}${tier.featured ? ' is-featured' : ''}`} data-service-stop data-at={0.08 + index * 0.24} data-active={reduced ? 'true' : 'false'}>
              <p className="treo-service-problem">{tier.problem}</p>
              <h3><span>{first}</span><span className="treo-service-art">{SERVICE_ART[tier.id]}</span>{rest && <span>{rest}</span>}</h3>
              <p className="treo-service-pill">{tier.blurb}</p>
              <div className="treo-service-meta">
                <p className="treo-service-price"><span>From</span><strong>{tier.from}</strong><small>AUD</small></p>
                <p className="treo-service-scope">{tier.scope}</p>
              </div>
              <ul className="treo-service-includes">
                {tier.includes.slice(0, detailed ? undefined : 4).map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
              </ul>
              {detailed ? (
                <div className="treo-service-excludes"><h4>Not in the starting scope</h4><ul>{tier.excludes.map((item) => <li key={item}><Minus size={14} aria-hidden="true" />{item}</li>)}</ul></div>
              ) : (
                <details className="treo-service-details"><summary>What is not included?</summary><ul>{tier.excludes.map((item) => <li key={item}><Minus size={14} aria-hidden="true" />{item}</li>)}</ul></details>
              )}
            </article>
          );
        })}
      </div>
      <div className="treo-services-end">
        <p>{PRICING_NOTE}</p>
        <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
};
