import React from 'react';
import { CallToAction } from '../components/CallToAction';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

const WHO = [
  ['Starting something new', 'An idea needs a clear first version: who it serves, what it offers and how customers reach it. We help define that scope and build the website, store or product experience people can use.'],
  ['Improving what exists', 'An established business may need a better customer experience, an internal system or fewer manual handoffs. We examine what already works and build the missing pieces around it.'],
];

const WORK = [
  ['Define the requirements', 'We work through what the business needs, who will use the software and what the first version must do. The decisions go into a written brief.'],
  ['Design, build and test', 'You see the screens and working versions as the build progresses. The customer experience and the operational work are considered together.'],
  ['Leave the ownership with you', 'You keep the custom code and business data, with the access and handover notes needed to run the work after launch.'],
];

const RULES = [
  ['Direct contact', 'You speak with the people planning and building the work, so questions can be answered in the context of the project.'],
  ['Written scope', 'We agree what a phase includes and how it is priced before that work begins. Changes are discussed rather than silently added.'],
  ['Working previews', 'You can review the build and try the important journeys before launch. Feedback becomes part of the next decision.'],
  ['Plain explanations', 'We explain the choices, limitations and handover in language you can use to make business decisions.'],
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => (
  <div className="w-full bg-white text-petrol">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-40 pb-20 sm:pb-32 space-y-16 sm:space-y-24">
      <section className="max-w-3xl" aria-labelledby="about-heading">
        <span className="editorial-kicker">About Treo Studios</span>
        <Reveal mask><h1 id="about-heading" className="display-title mt-4">A studio for your next step.</h1></Reveal>
        <Reveal><p className="editorial-body mt-6 text-slate-600">Treo Studios is a software and AI studio for founders building something new and teams improving a business already in motion.</p></Reveal>
        <Reveal><p className="editorial-body mt-4 text-slate-600">We start with the idea, the people it serves and the work behind it, then design and build the digital experience around those requirements.</p></Reveal>
      </section>

      <section aria-labelledby="who-heading">
        <span className="editorial-kicker">Who we help</span>
        <Reveal mask><h2 id="who-heading" className="section-title mt-3">From the first launch onward</h2></Reveal>
        <div className="path-cards">
          {WHO.map(([heading, body], index) => (
            <Reveal className="path-card" delay={index * 80} key={heading}>
              <h3>{heading}</h3>
              <p>{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="work-heading">
        <span className="editorial-kicker">How we work</span>
        <Reveal mask><h2 id="work-heading" className="section-title mt-3">Understand the business before the build</h2></Reveal>
        <div className="about-work-cards mt-8 sm:mt-10">
          {WORK.map(([heading, body], index) => (
            <Reveal className="about-work-card" delay={index * 80} key={heading}>
              <span className="font-mono text-xs" aria-hidden="true">0{index + 1}</span>
              <h3>{heading}</h3>
              <p>{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="rules-heading">
        <span className="editorial-kicker">Working together</span>
        <Reveal mask><h2 id="rules-heading" className="section-title mt-3">What working with us looks like</h2></Reveal>
        <div className="ground-rules">
          {RULES.map(([heading, body]) => (
            <Reveal className="ground-rule" key={heading}>
              <h3>{heading}</h3><p>{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-3xl" aria-labelledby="ai-heading">
        <span className="editorial-kicker">AI, used carefully</span>
        <Reveal mask><h2 id="ai-heading" className="section-title mt-3">Automation with a clear job</h2></Reveal>
        <Reveal><p className="editorial-body mt-5 text-slate-600" data-ai-limitation>We use AI for bounded work such as sorting, reading and drafting where the output can be checked. If a rule or an existing tool is enough, that is an option too. Decisions involving pricing, hiring or medical matters remain with the people responsible for them.</p></Reveal>
        <Reveal><p className="editorial-body mt-4 text-sm text-slate-500">We help plan and build the digital side of a new business. Commercial and investment decisions remain yours.</p></Reveal>
      </section>

      <section className="about-bot" aria-labelledby="bot-heading">
        <div className="about-bot-copy">
          <span className="editorial-kicker text-peach">Our studio mascot</span>
          <Reveal mask><h2 id="bot-heading" className="section-title text-white mt-3">Meet Treo-Bot</h2></Reveal>
          <Reveal><p className="editorial-body text-white/85 mt-5">Treo-Bot is our studio mascot and the friendly face of the site. He points you toward services and common questions; your project is handled by the people behind Treo.</p></Reveal>
        </div>
        <div className="about-bot-figure">
          <div className="about-bot-portrait">
            <img src="/assets/robot/treo-bot-avatar.png" alt="Treo-Bot, the Treo Studios robot mascot" />
          </div>
        </div>
      </section>
    </div>
    <CallToAction onNavigate={onNavigate} />
  </div>
);
