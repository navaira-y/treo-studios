import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { SITE, bookingHref } from '../config/site';
interface FooterProps { onNavigate: (page: string) => void; }
export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const isExternal = bookingHref.startsWith('http');
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault(); onNavigate(path);
    }
  };
  return (
  <footer className="studio-footer">
    <div className="studio-container">
      <div className="footer-top"><p>Understand it.<br/>Then build it.</p><a href={`mailto:${SITE.email}`}>{SITE.email} <ArrowUpRight size={20}/></a></div>
      <div className="footer-middle"><p className="footer-studio-description">Treo Studios<br/><span>Software, design &amp; AI<br/>for growing businesses in {SITE.location}.</span></p><nav aria-label="Footer">{[['Home','/'],['Projects','/projects'],['About','/about'],['Contact','/contact'],['Privacy','/privacy'],['Terms','/terms']].map(([label,path])=><a key={path} href={path} onClick={event=>navigate(event,path)} className="flex items-center justify-between max-w-[150px] text-sm">{label}<ArrowUpRight size={15}/></a>)}</nav><div><span>WHAT WE DO</span><p>Business planning<br/>Websites, apps & systems<br/>AI & automation</p><a href={bookingHref} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} onClick={(e) => { if (!isExternal) { e.preventDefault(); onNavigate('/contact'); } }} className="studio-text-link">Book a free intro call <ArrowUpRight size={15}/></a><p className="mt-2 text-sm text-slate-500">{SITE.businessHours}<br/>{SITE.responsePromise}</p></div></div>
      <button className="footer-wordmark" onClick={()=>onNavigate('/')} aria-label="Treo Studios home">treo<span>↗</span></button>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Treo Studios</span><button onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <ArrowUp size={15}/></button></div>
    </div>
  </footer>
  );
};
