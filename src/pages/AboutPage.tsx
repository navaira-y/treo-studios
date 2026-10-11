import React from 'react';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';
import { CallToAction } from '../components/CallToAction';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

const WORK = [
  ['Read before quoting', 'Your exports and the people using them come before the estimate or the stack.'],
  ['Ship a working piece', 'Your team tests the smallest working build before we decide what to add next.'],
  ['Leave the keys with you', 'The repository and database accounts sit in your name, with notes for the handover.'],
];

const RULES = [
  ['Talk to the builders', 'You speak with the engineers reading your process and writing the code each week.'],
  ['Agree the written scope', 'Each milestone has a written scope and an agreed price before the work starts.'],
  ['A staging link', 'You test the working build on staging before it becomes part of daily work.'],
  ['Read the decision notes', 'We write down what we changed, what we left alone and the reason why.'],
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => (
  <div className="w-full bg-white text-petrol">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-40 pb-20 sm:pb-32 space-y-20 sm:space-y-32">
      <section className="max-w-4xl" aria-labelledby="about-heading">
        <span className="editorial-kicker">About the studio</span>
        <Reveal mask><h1 id="about-heading" className="display-title mt-4">The work behind<br />the software.</h1></Reveal>
        <Reveal><p className="editorial-body mt-6 max-w-2xl">Treo reads the spreadsheets, chat threads and workarounds holding a growing business together today.</p></Reveal>
      </section>

      <section aria-labelledby="work-heading">
        <Reveal mask><h2 id="work-heading" className="section-title">How we work</h2></Reveal>
        <div className="about-work-cards mt-8 sm:mt-12">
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
        <Reveal mask><h2 id="rules-heading" className="section-title">Our ground rules</h2></Reveal>
        <div className="ground-rules mt-8">
          {RULES.map(([heading, body]) => (
            <Reveal className="ground-rule" key={heading}>
              <h3>{heading}</h3><p>{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-3xl" aria-labelledby="ai-heading">
        <Reveal mask><h2 id="ai-heading" className="section-title">A person keeps the decision</h2></Reveal>
        <Reveal><p className="editorial-body mt-5" data-ai-limitation>AI never signs off pricing, hiring or medical decisions; those stay with your team.</p></Reveal>
      </section>

      <section className="about-bot" aria-labelledby="bot-heading">
        <div className="about-bot-copy">
          <span className="editorial-kicker text-peach">Our studio mascot</span>
          <Reveal mask><h2 id="bot-heading" className="section-title text-white mt-3">Meet our Treo-Bot.</h2></Reveal>
          <Reveal><p className="editorial-body text-white mt-5">The little robot from our homepage follows your cursor and carries the studio's FAQ.</p></Reveal>
        </div>
        <div className="about-bot-figure"><StandingRobotWithEyes width={203} height={340} /></div>
      </section>
    </div>
    <CallToAction onNavigate={onNavigate} heading="Bring us the messy part." />
  </div>
);
