import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { openBookingModal } from '../utils/booking';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: string) => currentPage === path || (path === '/projects' && currentPage.startsWith('/project/'));

  return (
    <header className="treo-header">
      <div className={`treo-nav${scrolled ? ' is-scrolled' : ''}`}>
        <button onClick={() => handleNav('/')} className="treo-brand" aria-label="Treo Studios home">
          <img src="/assets/logo/treo-icon.svg" alt="" className="treo-brand-mark" />
          <span>TREO STUDIOS</span>
        </button>

        <nav className="treo-nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={isActive(item.path) ? 'is-active' : ''}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button type="button" className="treo-button treo-button-peach treo-nav-cta" onClick={openBookingModal}>
          Book a call <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="treo-menu-button"
        >
          {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="treo-mobile-nav">
          {NAV_LINKS.map((item) => (
            <button key={item.path} onClick={() => handleNav(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
              {item.label}<ArrowUpRight size={16} aria-hidden="true" />
            </button>
          ))}
          <button type="button" className="treo-button treo-button-peach" onClick={() => { setMobileOpen(false); openBookingModal(); }}>
            Book a free intro call <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
};
