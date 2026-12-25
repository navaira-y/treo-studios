import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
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
    const length = 100;
    path.style.strokeDasharray = `0 ${length}`;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = journey.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = reduced ? 1 : Math.min(1, Math.max(0, -rect.top / travel));
      journey.style.setProperty('--services-progress', progress.toFixed(4));
      path.style.strokeDasharray = `${progress * length * 0.5} ${length}`; path.style.strokeDashoffset = String(-length * (0.5 - progress * 0.5));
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

  const route = 'M 945 0 C 700 -25, 220 -5, 125 70 C 85 150, 100 270, 230 340 C 450 460, 790 390, 875 500 C 925 575, 900 690, 760 750 C 520 850, 210 790, 130 900 C 85 1000, 95 1120, 220 1175 C 450 1270, 800 1180, 885 1280 C 925 1360, 905 1460, 760 1530 C 520 1640, 190 1585, 95 1600';
  const headingParts = heading.split('.').filter(Boolean);

  return (
    <section id="pricing" className="treo-services-journey treo-services-horizontal" aria-labelledby="pricing-heading" data-scroll-line="services">
      <div className="treo-services-head">
        <span className="treo-services-eyebrow">OUR SERVICES</span>
        <h2 id="pricing-heading">{headingParts.map((part, index) => <span key={part}>{part.trim()}{index === headingParts.length - 1 ? <em>.</em> : '.'}</span>)}</h2>
        <p>{intro}</p>
      </div>
      <div ref={journeyRef} className="treo-services-pin">        <div className="treo-wave-wrap" aria-hidden="true"><svg className="treo-services-line treo-services-wave" viewBox="0 0 1000 200" preserveAspectRatio="none" focusable="false"><path className="treo-services-line-ghost" d="M0 100 C 125 20, 250 180, 375 100 C 500 20, 625 180, 750 100 C 875 20, 1000 180, 1125 100" pathLength={100} /><path ref={progressRef} className="treo-services-line-progress scroll-line-progress" d="M0 100 C 125 20, 250 180, 375 100 C 500 20, 625 180, 750 100 C 875 20, 1000 180, 1125 100" pathLength={100} /></svg><span className="treo-wave-point" /></div>
<div className="treo-services-track">
        <span className="treo-services-terminal treo-services-terminal-start" aria-hidden="true" />
        <span className="treo-services-terminal treo-services-terminal-end" aria-hidden="true" />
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
              <p className="treo-service-boundary">Bigger work is planned and quoted separately, before you commit.</p>
            </article>
          );
        })}
      </div></div>
      <div className="treo-services-end">
        <p>{PRICING_NOTE}</p>
        <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
};
