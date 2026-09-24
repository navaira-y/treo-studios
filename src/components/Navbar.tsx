import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'What We Do', path: '/#services' },
    { label: 'Projects', path: '/projects' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNav = (path: string) => {
    sounds.playClick();
    setMobileOpen(false);

    if (path.startsWith('/#')) {
      if (currentPage !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.getElementById(path.replace('/#', ''));
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(path.replace('/#', ''));
        el?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4">
      <div
        className={`max-w-6xl mx-auto rounded-xl px-5 sm:px-6 py-3.5 transition-all duration-300 border flex items-center justify-between ${
          scrolled
            ? 'bg-white/95 border-slate-200 backdrop-blur-md shadow-md'
            : 'bg-white/90 border-slate-200/80'
        }`}
      >
        {/* Brand Logo with Eilik Bot icon */}
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-peach/50 bg-[#F1F7F9] shrink-0 p-0.5">
            <img
              src="/assets/robot/eilik-cute-blue-bot-avatar.png"
              alt="Treo Bot"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
          <div className="flex items-center gap-1.5 font-display font-black text-lg tracking-tight text-petrol">
            <span>TREO</span>
            <span className="text-peach text-xs font-mono font-bold bg-petrol px-1.5 py-0.5 rounded">STUDIOS</span>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono text-slate-700">
          {navLinks.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={`hover:text-petrol font-semibold transition-colors ${
                currentPage === item.path ? 'text-petrol underline underline-offset-4' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Call to Action button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleNav('/contact')}
            className="px-4 py-2 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-petrol"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto p-4 rounded-xl bg-white border border-slate-200 shadow-xl space-y-3 font-mono text-xs">
          {navLinks.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-50 text-slate-800 font-medium"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('/contact')}
            className="w-full py-2.5 btn-peach rounded text-center font-bold"
          >
            Let's Talk →
          </button>
        </div>
      )}
    </header>
  );
};
