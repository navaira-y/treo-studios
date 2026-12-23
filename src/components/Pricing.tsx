import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING, PRICING_NOTE } from '../content/pricing';
import { TESTIMONIALS } from '../content/testimonials';
import { bookingHref } from '../config/site';

export const Pricing: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <section id="pricing" className="scroll-mt-24 py-20 sm:py-24 bg-[#FAF8F5]" aria-labelledby="pricing-heading">
    <div className="studio-container">
      <span className="editorial-kicker">SERVICES &amp; INVESTMENT</span>
      <h2 id="pricing-heading" className="section-title mt-3 max-w-3xl">What we can help you build.<br />Honest starting prices.</h2>
      <p className="mt-4 max-w-2xl text-slate-600">Each package includes concrete deliverables and a typical timeline. Your final scope, price and schedule are fixed in writing after a free intro call, and you can review them before work begins.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRICING.map((tier) => {
          const isExternal = bookingHref.startsWith('http');
          return (
            <article key={tier.name} className={`editorial-card rounded-xl p-6 flex flex-col ${tier.featured ? 'ring-2 ring-[#014e62]' : ''}`}>
              <h3 className="font-display text-lg">{tier.name}</h3>
              <p className="mt-3 text-sm text-slate-500">{tier.blurb}</p>
              <p className="mt-4"><span className="text-xs uppercase tracking-wide text-slate-400">From</span><br /><span className="font-display text-3xl">{tier.from}</span> <span className="text-xs text-slate-500">AUD</span></p>
              <p className="mt-1 text-xs font-mono text-slate-500">Typical timeline: {tier.timeline}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                {tier.includes.map((item) => <li key={item} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#014e62]" aria-hidden="true" />{item}</li>)}
              </ul>
              <a href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={(e) => { if (!isExternal) { e.preventDefault(); onNavigate('/contact'); } }} className="btn-petrol mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs">Start with a free call <ArrowUpRight size={14} aria-hidden="true" /></a>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-slate-500">{PRICING_NOTE} Support, maintenance and ownership are covered in the written proposal.</p>
      {TESTIMONIALS.length > 0 && (
        <div className="mt-16">
          <span className="editorial-kicker">CLIENTS</span>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => <figure key={t.name} className="editorial-card rounded-xl p-6"><blockquote className="text-slate-700">&ldquo;{t.quote}&rdquo;</blockquote><figcaption className="mt-4 text-sm font-semibold">{t.name} <span className="font-normal text-slate-500">· {t.business}</span></figcaption></figure>)}
          </div>
        </div>
      )}
    </div>
  </section>
);
