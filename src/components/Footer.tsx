import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
interface FooterProps { onNavigate: (page: string) => void; }
export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="studio-footer">
    <div className="studio-container">
      <div className="footer-top"><p>Understand it.<br/>Then build it.</p><a href="mailto:treostudios@gmail.com">treostudios@gmail.com <ArrowUpRight size={20}/></a></div>
      <div className="footer-middle"><p className="footer-studio-description">Treo Studios<br/><span>Software, design &amp; AI<br/>for growing businesses.</span></p><nav aria-label="Footer">{[['Home','/'],['Projects','/projects'],['About','/about'],['Contact','/contact']].map(([label,path])=><button key={path} onClick={()=>onNavigate(path)}>{label}<ArrowUpRight size={15}/></button>)}</nav><div><span>WHAT WE DO</span><p>Business planning<br/>Websites, apps & systems<br/>AI & automation</p></div></div>
      <button className="footer-wordmark" onClick={()=>onNavigate('/')} aria-label="Treo Studios home">treo<span>↗</span></button>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Treo Studios</span><button onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <ArrowUp size={15}/></button></div>
    </div>
  </footer>
);
