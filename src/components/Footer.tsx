import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SITE } from '../config/site';
import { openBookingModal } from '../utils/booking';

interface FooterProps { onNavigate: (page: string) => void; }

const FOOTER_LINKS = [
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['About', '/about'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
] as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="studio-footer treo-footer">
      <div className="studio-container">
        <div className="footer-top">
          <p>Understand it.<br />Then build it.</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email} <ArrowUpRight size={20} aria-hidden="true" /></a>
        </div>
        <div className="footer-middle">
          <p className="footer-studio-description">
            Treo Studios
            <span>Websites, custom software and AI automation for {SITE.audience}.</span>
          </p>
          <nav aria-label="Footer">
            {FOOTER_LINKS.map(([label, path]) => (
              <a key={path} href={path} onClick={(event) => navigate(event, path)} className="treo-footer-link">
                {label}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div>
            <span>START HERE</span>
            <p>Business planning<br />Websites and stores<br />Custom software<br />AI automation</p>
            <button type="button" onClick={openBookingModal} className="treo-footer-book">
              Book a free intro call <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <p className="treo-footer-response">{SITE.responsePromise}</p>
          </div>
        </div>
        <button className="footer-wordmark" onClick={() => onNavigate('/')} aria-label="Treo Studios home">treo<span>↗</span></button>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Treo Studios</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
