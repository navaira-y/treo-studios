import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING, PRICING_NOTE } from '../content/pricing';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

interface PricingProps { detailed?: boolean; heading?: string; intro?: string; }

/* One wire, four shapes. Each shape is drawn by scroll, stroke by stroke. */
const SHAPES: Record<string, React.ReactNode> = {
  planning: (
    <g>
      <path className="wire wire-faint" d="M60 120 C180 40 260 200 380 120 C500 40 580 200 700 110" />
      <path className="wire wire-faint" d="M60 300 C200 220 300 380 430 300 C560 220 620 360 700 290" />
      <path className="wire" d="M70 330 L70 180 L250 180 L250 90 L470 90 L470 210 L690 210" />
      <path className="wire wire-accent" d="M70 330 C240 330 300 250 430 250 C560 250 600 180 690 120" />
      <rect className="wire-rect" x="180" y="52" width="220" height="76" rx="10" />
      <rect className="wire-rect wire-rect-dash" x="520" y="250" width="190" height="86" rx="10" />
      <circle className="wire-node" cx="70" cy="330" r="8" /><circle className="wire-node" cx="250" cy="180" r="8" />
      <circle className="wire-node" cx="470" cy="90" r="8" /><circle className="wire-node wire-node-accent" cx="690" cy="120" r="9" />
      <text x="52" y="368">problem</text><text x="218" y="160">workflow</text>
      <text x="430" y="70">first version</text><text x="612" y="100">fixed quote</text>
      <text x="536" y="300">later</text>
    </g>
  ),
  website: (
    <g>
      <path className="wire" d="M110 360 L110 170 L650 170 L650 360" />
      <path className="wire wire-accent" d="M80 170 L140 92 L620 92 L680 170" />
      <path className="wire" d="M140 92 L170 170 M260 92 L270 170 M380 92 L380 170 M500 92 L490 170 M620 92 L590 170" />
      <path className="wire" d="M110 205 Q177 238 245 205 Q312 238 380 205 Q447 238 515 205 Q582 238 650 205" />
      <rect className="wire-rect" x="150" y="248" width="170" height="112" rx="8" />
      <path className="wire wire-faint" d="M150 285 L320 285 M150 322 L320 322 M235 248 L235 360" />
      <path className="wire" d="M420 360 L420 262 Q470 232 520 262 L520 360" />
      <circle className="wire-node wire-node-accent" cx="498" cy="315" r="7" />
      <path className="wire wire-faint" d="M560 262 L625 262 M560 292 L625 292 M560 322 L600 322" />
      <path className="wire" d="M70 360 L690 360" />
      <text x="150" y="240">your offer, clear</text><text x="420" y="392">enquiries in</text>
    </g>
  ),
  'ai-automation': (
    <g>
      <path className="wire" d="M380 62 L380 104" />
      <circle className="wire-node wire-node-accent" cx="380" cy="48" r="14" />
      <rect className="wire-rect wire-rect-strong" x="255" y="104" width="250" height="150" rx="52" />
      <rect className="wire-eye" x="306" y="158" width="48" height="16" rx="8" /><rect className="wire-eye" x="406" y="158" width="48" height="16" rx="8" />
      <path className="wire wire-accent" d="M340 218 L420 218" /><circle className="wire-node wire-node-accent" cx="380" cy="218" r="6" />
      <path className="wire" d="M255 170 L222 170 L222 214 L255 214 M505 170 L538 170 L538 214 L505 214" />
      <path className="wire" d="M320 254 L320 330 Q320 356 380 356 Q440 356 440 330 L440 254" />
      <circle className="wire-node" cx="380" cy="305" r="17" />
      <path className="wire" d="M320 282 C240 300 205 340 185 382 M440 282 C520 300 555 340 575 382" />
      <path className="wire wire-accent" d="M120 392 L640 392 L600 430 L160 430 Z" />
      <path className="wire wire-faint" d="M250 392 L275 430 M380 392 L380 430 M510 392 L485 430" />
      <path className="wire wire-faint" d="M96 150 C150 120 190 150 228 128 M532 128 C580 105 625 135 668 110" />
      <circle className="wire-node" cx="96" cy="150" r="7" /><circle className="wire-node" cx="668" cy="110" r="7" />
      <text x="52" y="128">enquiry in</text><text x="596" y="88">followed up</text>
      <text x="300" y="466">checked by a person</text>
    </g>
  ),
  software: (
    <g>
      <rect className="wire-rect wire-rect-strong" x="90" y="80" width="400" height="280" rx="18" />
      <path className="wire" d="M90 128 L490 128" />
      <circle className="wire-node" cx="122" cy="104" r="6" /><circle className="wire-node" cx="150" cy="104" r="6" /><circle className="wire-node wire-node-accent" cx="178" cy="104" r="6" />
      <path className="wire wire-faint" d="M90 190 L210 190 M90 252 L210 252 M90 314 L210 314 M210 128 L210 360" />
      <path className="wire" d="M245 175 L330 175 L330 225 L245 225 Z M355 175 L455 175 L455 225 L355 225 Z" />
      <path className="wire wire-faint" d="M262 192 L313 192 M372 192 L438 192 M262 208 L296 208 M372 208 L420 208" /><path className="wire wire-accent" d="M245 300 L300 262 L355 288 L455 238" />
      <circle className="wire-node wire-node-accent" cx="455" cy="238" r="8" />
      <path className="wire" d="M560 150 L560 300 Q560 332 625 332 Q690 332 690 300 L690 150" />
      <ellipse className="wire-rect" cx="625" cy="150" rx="65" ry="24" />
      <path className="wire wire-faint" d="M560 205 Q625 232 690 205 M560 258 Q625 285 690 258" />
      <path className="wire wire-accent" d="M490 220 C520 220 532 200 560 200" />
      <text x="112" y="170">jobs</text><text x="112" y="232">team</text><text x="112" y="294">reports</text>
      <text x="560" y="372">your data, yours</text>
    </g>
  ),
};

export const Pricing: React.FC<PricingProps> = ({ detailed = false }) => {
  const journeyRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = journey.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = reduced ? 1 : Math.min(1, Math.max(0, -rect.top / travel));
      journey.style.setProperty('--services-progress', progress.toFixed(4));
      journey.dataset.scrollProgress = progress.toFixed(4);
      const idx = Math.min(PRICING.length - 1, Math.floor(progress * PRICING.length));
      setActive(idx);
      journey.querySelectorAll<HTMLElement>('[data-service-stop]').forEach((stop, i) => {
        stop.dataset.active = String(i === idx);
        const local = Math.min(1, Math.max(0, progress * PRICING.length - i));
        stop.style.setProperty('--local', local.toFixed(4));
      });
      journey.querySelectorAll<SVGGElement>('[data-wire-shape]').forEach((shape, i) => {
        const local = Math.min(1, Math.max(0, progress * PRICING.length - i));
        shape.style.opacity = i === idx ? '1' : '0';
        shape.querySelectorAll<SVGGeometryElement>('.wire, .wire-rect').forEach((el) => {
          try {
            const len = el.getTotalLength();
            el.style.strokeDasharray = `${len}`;
            el.style.strokeDashoffset = `${len * (1 - Math.min(1, local * 1.6))}`;
          } catch { /* shapes without length stay drawn */ }
        });
        shape.querySelectorAll<SVGElement>('text, .wire-node, .wire-eye').forEach((el, j) => {
          (el as SVGElement).style.opacity = local > 0.35 + j * 0.05 ? '1' : '0';
        });
      });
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [reduced]);

  return (
    <section id="pricing" className="treo-wire-services" aria-labelledby="pricing-heading" data-scroll-line="services">
      <div ref={journeyRef} className="treo-wire-journey">
        <div className="treo-wire-stage">
          <div className="treo-wire-head">
            <span className="treo-services-eyebrow">OUR SERVICES</span>
            <h2 id="pricing-heading">The work, drawn out. The price, upfront.</h2>
            <p>Not ready for a call? Follow the wire. Each starting price is for a focused first version, agreed in writing before we build.</p>
          </div>
          <div className="treo-wire-body">
            <div className="treo-wire-list">
              <span className="treo-wire-rule" aria-hidden="true"><i /></span>
              {PRICING.map((tier, index) => (
                <article key={tier.id} className={`treo-wire-item${index === active ? ' is-active' : ''}`} data-service-stop data-at={index / PRICING.length} data-active={index === active ? 'true' : 'false'}>
                  <span className="treo-wire-num">0{index + 1}</span>
                  <h3>{tier.name}</h3>
                  <div className="treo-wire-detail">
                    <p className="treo-wire-problem">{tier.problem}</p>
                    <p>{tier.blurb}</p>
                    <ul>
                      {tier.includes.slice(0, detailed ? 5 : 4).map((item, j) => (
                        <li key={item} style={{ transitionDelay: `${j * 90}ms` }}><Check size={15} aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                    <p className="treo-wire-price"><span>From</span><strong>{tier.from}</strong><small>AUD</small></p>
                    <p className="treo-wire-scope">{tier.scope} Bigger work is planned and quoted separately, before you commit.</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="treo-wire-canvas" aria-hidden="true">
              <svg viewBox="0 0 760 500" focusable="false">
                <path className="treo-services-line-progress" d="M0 0" />
                {PRICING.map((tier) => (
                  <g key={tier.id} data-wire-shape>{SHAPES[tier.id]}</g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="treo-services-end">
        <p>{PRICING_NOTE}</p>
        <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
};
