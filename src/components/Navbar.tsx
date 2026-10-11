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
        className={`max-w-6xl mx-auto rounded-xl px-5 sm:px-6 py-3 transition-all duration-300 border flex items-center justify-between ${
          scrolled
            ? 'bg-white/95 border-slate-200 backdrop-blur-md shadow-md'
            : 'bg-white/90 border-slate-200/80'
        }`}
      >
        {/* Official TREO STUDIOS Brand Logo */}
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-petrol group cursor-pointer"
          aria-label="Treo Studios Home"
        >
          <img
            src="/assets/logo/treo-icon.svg"
            alt="Treo Studios Emblem"
            className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform"
          />
          <span className="font-display font-medium text-[10px] sm:text-[13px] text-petrol tracking-[0.12em] sm:tracking-[0.16em] whitespace-nowrap select-none">
            TREO STUDIOS
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-mono text-slate-700">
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
            className="px-4 py-2 rounded-lg btn-peach text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-sm"
          >
            <span>Book a 20-min call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden p-2 -mr-1 text-slate-700 hover:text-petrol focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol/40 rounded-lg"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden mt-2 max-w-6xl mx-auto p-4 rounded-xl bg-white border border-slate-200 shadow-xl space-y-3 font-mono text-xs"
        >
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
            className="w-full py-2.5 btn-peach rounded text-center font-semibold"
          >
            Book a 20-min call →
          </button>
        </div>
      )}
    </header>
  );
};
