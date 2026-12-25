import React from 'react';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { PRICING, PRICING_NOTE } from '../content/pricing';
import { openBookingModal } from '../utils/booking';

interface PricingProps {
  detailed?: boolean;
  heading?: string;
  intro?: string;
}

export const Pricing: React.FC<PricingProps> = ({
  detailed = false,
  heading = 'Start with the problem. See the starting price.',
  intro = 'Not ready for a call? Start here. Each starting price is for a focused first version, with scope and fixed price agreed in writing before we build.',
}) => (
  <section id="pricing" className="treo-section treo-pricing" aria-labelledby="pricing-heading">
    <div className="studio-container">
      <div className="treo-section-head">
        <span className="editorial-kicker">SERVICES AND STARTING PRICES</span>
        <h2 id="pricing-heading">{heading}</h2>
        <p>{intro}</p>
      </div>

      <div className="treo-price-grid">
        {PRICING.map((tier) => (
          <article key={tier.id} className={`treo-price-card${tier.featured ? ' is-featured' : ''}`}>
            <p className="treo-price-problem">{tier.problem}</p>
            <h3>{tier.name}</h3>
            <p className="treo-price-blurb">{tier.blurb}</p>
            <p className="treo-price">
              <span>From</span>
              <strong>{tier.from}</strong>
              <small>AUD</small>
            </p>
            <p className="treo-price-scope">{tier.scope}</p>
            <ul className="treo-check-list">
              {tier.includes.slice(0, detailed ? undefined : 5).map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
            {detailed ? (
              <div className="treo-excludes">
                <h4>Not in the starting scope</h4>
                <ul>
                  {tier.excludes.map((item) => (
                    <li key={item}><Minus size={14} aria-hidden="true" />{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <details className="treo-scope-details">
                <summary>What is not included?</summary>
                <ul>
                  {tier.excludes.map((item) => (
                    <li key={item}><Minus size={14} aria-hidden="true" />{item}</li>
                  ))}
                </ul>
              </details>
            )}
            <button type="button" className="treo-button treo-button-dark treo-price-cta" onClick={openBookingModal}>
              Book a free intro call <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
      <p className="treo-pricing-note">{PRICING_NOTE}</p>
    </div>
  </section>
);
