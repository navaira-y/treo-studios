import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE, bookingHref } from '../config/site';
import './about.css';

const PRINCIPLES = [
  { title: 'A conversation first', body: 'Bring a rough idea or an unfinished problem. We’ll ask questions and explain the next step in plain language.' },
  { title: 'Fixed quote, no surprises', body: 'You get a clear scope and fixed price in writing before we build. If a simpler setup fits, we will say so.' },
  { title: 'Working versions, not slideware', body: 'You review real, working software at each stage and shape the next step.' },
  { title: 'You own the work', body: 'The delivered website, system and content are yours. Handover and training are included.' },
];

export const AboutPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const isExternal = bookingHref.startsWith('http');
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault(); onNavigate(path);
    }
  };

  return (
    <div className="abt-page">
      <section className="abt-intro abt-container">
        <span className="editorial-kicker">ABOUT TREO STUDIOS</span>
        <h1>A head for business.<br />A hand in the build.</h1>
        <p className="mt-6 max-w-2xl text-slate-600">Treo Studios is a software and AI studio for growing businesses in {SITE.location}. We plan, design and build websites, apps and automation around the way your business actually works. You can start with a rough idea; we’ll help make the next step clear.</p>
        <p className="mt-4 text-sm font-mono text-slate-500">{SITE.businessHours} · {SITE.responsePromise}</p>
        <div className="abt-intro-bottom">
          <a href="/projects" onClick={event => navigate(event, '/projects')}>See our work <ArrowUpRight aria-hidden="true" /></a>
          <a href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={isExternal ? undefined : event => navigate(event, '/contact')}>Book a free intro call <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>

      <section className="abt-container py-16 sm:py-20" aria-labelledby="principles-title">
        <span className="editorial-kicker">HOW WE WORK</span>
        <h2 id="principles-title" className="mt-4">What you can expect.</h2>
        <div className="grid gap-5 sm:grid-cols-2 mt-8">
          {PRINCIPLES.map(principle => (
            <article key={principle.title} className="editorial-card rounded-xl p-6">
              <h3 className="font-display text-lg">{principle.title}</h3>
              <p className="mt-2 text-slate-600">{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="abt-offer" aria-labelledby="offer-title">
        <div className="abt-container">
          <span className="editorial-kicker">WHAT WE DO</span>
          <h2 id="offer-title" className="mt-4">Plan it. Design it. Build it.</h2>
          <div className="abt-offer-bottom">
            <ul aria-label="Our services">
              <li>Business &amp; product planning</li>
              <li>Websites, apps &amp; business systems</li>
              <li>AI automation &amp; integrations</li>
            </ul>
            <a href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={isExternal ? undefined : event => navigate(event, '/contact')}>Book a free intro call <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  );
};
