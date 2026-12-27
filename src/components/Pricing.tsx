import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, CalendarCheck, ShoppingBag, BellRing, LayoutDashboard } from 'lucide-react';
import { PRICING } from '../content/pricing';
import { openBookingModal } from '../utils/booking';
import { useReducedMotion } from '../utils/motion';

interface PricingProps { detailed?: boolean; heading?: string; intro?: string; }

const Diagram: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'planning') return (
    <div className="svc-diagram svc-plan" aria-hidden="true">
      <div className="svc-bar"><span>First version plan</span><b>Fixed quote</b></div>
      <div className="svc-plan-row"><span className="svc-check"><Check size={14} /></span><div><strong>The problem</strong><small>Enquiries get lost between messages and spreadsheets</small></div></div>
      <div className="svc-plan-row"><span className="svc-check"><Check size={14} /></span><div><strong>Build first</strong><small>Website with booking and one place for enquiries</small></div></div>
      <div className="svc-plan-row"><span className="svc-check"><Check size={14} /></span><div><strong>Leave for later</strong><small>Loyalty programme, only if the first version earns it</small></div></div>
      <div className="svc-plan-foot"><span>Scope and price, in writing</span><b>You approve first</b></div>
    </div>
  );
  if (id === 'website') return (
    <div className="svc-diagram svc-store" aria-hidden="true">
      <div className="svc-browser-bar"><i /><i /><i /><span>your-business.com</span></div>
      <div className="svc-store-head"><strong>Book a visit</strong><span className="svc-live"><i />Open</span></div>
      <div className="svc-slots"><span>9:00</span><span className="is-picked">10:30</span><span>12:00</span><span>2:30</span></div>
      <div className="svc-store-cta">Confirm booking</div>
      <div className="svc-toast"><ShoppingBag size={16} /><span><b>New enquiry received</b><small>Sent to your inbox and calendar</small></span></div>
    </div>
  );
  if (id === 'ai-automation') return (
    <div className="svc-diagram svc-ai" aria-hidden="true">
      <div className="svc-bar"><span><MessageCircle size={15} /> Enquiries</span><b>Handled</b></div>
      <div className="svc-msg is-in">Hi, do you have anything Saturday morning?</div>
      <div className="svc-msg is-out">We do. 10:30 is free. Shall I book you in?<span className="svc-typing"><i /><i /><i /></span></div>
      <div className="svc-msg is-in">Yes please</div>
      <div className="svc-ai-foot"><span><CalendarCheck size={16} /> Booked for Saturday 10:30</span><b>You approved it</b></div>
      <div className="svc-toast svc-toast-bell"><BellRing size={16} /><span><b>Reminder scheduled</b><small>Sent automatically, checked by a person</small></span></div>
    </div>
  );
  return (
    <div className="svc-diagram svc-dash" aria-hidden="true">
      <div className="svc-bar"><span><LayoutDashboard size={15} /> Operations</span><b>Live</b></div>
      <div className="svc-kpis"><div><strong>24</strong><small>Jobs this week</small></div><div><strong>3</strong><small>Need attention</small></div><div><strong>98%</strong><small>On time</small></div></div>
      <div className="svc-board">
        <div><h4>New</h4><span>Site visit, Patel</span><span>Quote, Green Co</span></div>
        <div><h4>In progress</h4><span className="is-moving">Install, Harbour Cafe</span><span>Review, North Clinic</span></div>
        <div><h4>Done</h4><span>Invoice sent</span><span>Training complete</span></div>
      </div>
      <div className="svc-plan-foot"><span>One place for the whole operation</span><b>Your data, yours</b></div>
    </div>
  );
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
      setActive(Math.min(PRICING.length - 1, Math.floor(progress * PRICING.length)));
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
            <h2 id="pricing-heading">Pick the work. Know the price.</h2>
            <p>Four ways to start. Each one leaves something in your hands.</p>
          </div>
          <div className="treo-wire-body">
            <div className="treo-wire-slot">
              <span className="treo-wire-rule" aria-hidden="true"><i /></span>
              {PRICING.map((tier, index) => (
                <article key={tier.id} className={`treo-wire-item${index === active ? ' is-active' : index < active ? ' is-past' : ' is-next'}`} data-service-stop data-active={index === active ? 'true' : 'false'} aria-hidden={index !== active}>
                  <span className="treo-wire-num">0{index + 1} / 04</span>
                  <h3>{tier.name}</h3>
                  <p className="treo-wire-problem">{tier.problem}</p>
                  <ul>
                    {tier.includes.slice(0, detailed ? 5 : 4).map((item, j) => (
                      <li key={item} style={{ transitionDelay: `${j * 90}ms` }}><Check size={15} aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                  <p className="treo-wire-price"><span>From {tier.from} AUD</span><small>fixed quote in writing before we build</small></p>
                  <p className="treo-wire-scope">Bigger work is planned and quoted separately, before you commit.</p>
                </article>
              ))}
            </div>
            <div className="svc-stage" key={PRICING[active].id}>
              <Diagram id={PRICING[active].id} />
            </div>
          </div>
        </div>
      </div>
      <div className="treo-services-end">
        <p>Scope and fixed price are agreed in writing before we build. No hourly billing and no surprise extras.</p>
        <button type="button" className="treo-button treo-button-peach" onClick={openBookingModal}>Book a free intro call <ArrowUpRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
};
