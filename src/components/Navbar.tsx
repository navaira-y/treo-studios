import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight, ShieldCheck, Terminal, Compass } from 'lucide-react';
import { sounds } from '../utils/sound';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const active = sounds.toggle();
    setSoundEnabled(active);
  };

  const navItems = [
    { label: 'Capabilities', path: '/capabilities', badge: '01' },
    { label: 'The Thesis', path: '/philosophy', badge: '02' },
    { label: 'Blueprints', path: '/blueprints', badge: '03' },
    { label: 'Scope Diagnostic', path: '/diagnostic', badge: 'New' },
  ];

  const handleNavClick = (path: string) => {
    sounds.playClick();
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
          scrolled
            ? 'bg-slate-950/80 backdrop-blur-xl border-cyan-500/20 shadow-[0_10px_30px_-10px_rgba(0,180,255,0.15)] py-3 px-5'
            : 'bg-slate-950/40 backdrop-blur-md border-slate-800/60 py-4 px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo Brand with Cute Blue Robot Identity */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-cyan-500/40 bg-slate-900 group-hover:border-cyan-400 group-hover:scale-105 transition-all duration-200">
              <img
                src="/assets/robot/cute-blue-robot-avatar.png"
                alt="Treo Studios Robot Identity"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-950 animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  TREO
                </span>
                <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 px-1.5 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/30">
                  STUDIOS
                </span>
              </div>
              <p className="hidden sm:block text-[10px] font-mono text-slate-400 tracking-wider">
                SYSTEMS & COMPLIANCE
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  onMouseEnter={() => sounds.playHover()}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all duration-200 relative group ${
                    isActive
                      ? 'text-cyan-300 bg-cyan-950/30 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,210,255,0.1)]'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  <span className="text-[10px] text-slate-500 group-hover:text-cyan-400 mr-1.5 font-mono">
                    {item.badge}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Audio Feedback Toggle */}
            <button
              onClick={handleToggleSound}
              title={soundEnabled ? 'Mute audio feedback' : 'Enable tactile audio feedback'}
              className={`p-2 rounded-xl border text-xs font-mono transition-colors flex items-center gap-1.5 ${
                soundEnabled
                  ? 'border-cyan-500/50 text-cyan-300 bg-cyan-950/40 shadow-[0_0_10px_rgba(0,210,255,0.2)]'
                  : 'border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span className="hidden xl:inline text-[10px]">FX ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline text-[10px]">FX OFF</span>
                </>
              )}
            </button>

            {/* Direct Strategic Intake CTA */}
            <button
              onClick={() => handleNavClick('/contact')}
              onMouseEnter={() => sounds.playHover()}
              className="relative px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-400 text-slate-950 font-bold text-xs sm:text-sm tracking-wide shadow-[0_0_20px_rgba(0,210,255,0.25)] hover:shadow-[0_0_30px_rgba(0,210,255,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-1.5 overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-1">
                <span>Executive Dispatch</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => {
                sounds.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 rounded-xl border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-800/80 space-y-2 pb-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-mono flex items-center justify-between ${
                  currentPage === item.path
                    ? 'bg-cyan-950/40 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-cyan-400 font-mono">{item.badge}</span>
              </button>
            ))}

            <button
              onClick={() => handleNavClick('/contact')}
              className="w-full mt-3 py-3 px-4 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm text-center"
            >
              Executive Project Intake
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
