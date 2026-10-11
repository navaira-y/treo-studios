import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="bg-petrol text-white border-t border-white/20 py-10 sm:py-14">
    <div className="max-w-6xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-4">
          <button type="button" className="flex items-center gap-3" onClick={() => onNavigate('/')} aria-label="Treo Studios home">
            <img src="/assets/logo/treo-icon-white.svg" alt="" className="h-10 w-auto shrink-0" />
            <span className="font-display font-medium text-sm sm:text-base tracking-[0.12em] sm:tracking-[0.16em] whitespace-nowrap">TREO STUDIOS</span>
          </button>
          <p className="text-peach font-mono text-xs">Understand it. Then build it.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-start gap-x-6 gap-y-3 text-sm">
          {[['Projects', '/projects'], ['About', '/about'], ['Contact', '/contact']].map(([label, path]) => (
            <button type="button" key={path} onClick={() => onNavigate(path)} className="hover:text-peach transition-colors">{label}</button>
          ))}
        </nav>
        <div className="space-y-3 font-mono text-xs">
          <ul className="space-y-1 text-white/80" aria-label="What we do, in order">
            <li>Business analysis &amp; planning</li><li>Websites, apps &amp; business systems</li><li>AI automation</li>
          </ul>
          <a href="mailto:treostudios@gmail.com" className="inline-block text-peach break-all">treostudios@gmail.com</a>
        </div>
      </div>
      <div className="mt-8 pt-5 border-t border-white/15 text-[10px] font-mono text-white/70">© {new Date().getFullYear()} Treo Studios</div>
    </div>
  </footer>
);
