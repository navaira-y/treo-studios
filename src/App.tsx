import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { TreoBotCompanion } from './components/TreoBotCompanion';
import { HomePage } from './pages/HomePage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { PhilosophyPage } from './pages/PhilosophyPage';
import { BlueprintsPage } from './pages/BlueprintsPage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { ContactPage } from './pages/ContactPage';
import { sounds } from './utils/sound';

export const App: React.FC = () => {
  // Sync state with current pathname
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path === '' ? '/' : path;
    }
    return '/';
  });

  const [prefilledBrief, setPrefilledBrief] = useState<string>('');

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    sounds.playClick();
    setCurrentPage(path);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (e.key === '1') navigateTo('/');
      if (e.key === '2') navigateTo('/capabilities');
      if (e.key === '3') navigateTo('/philosophy');
      if (e.key === '4') navigateTo('/blueprints');
      if (e.key === '5') navigateTo('/diagnostic');
      if (e.key === '6' || e.key.toLowerCase() === 'c') navigateTo('/contact');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Awwwards Custom Smooth Cursor */}
      <CustomCursor />

      {/* Main Glass Floating Header */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Dynamic Page Routing */}
      <main className="flex-grow">
        {currentPage === '/' && <HomePage onNavigate={navigateTo} />}
        {currentPage === '/capabilities' && <CapabilitiesPage onNavigate={navigateTo} />}
        {currentPage === '/philosophy' && <PhilosophyPage onNavigate={navigateTo} />}
        {currentPage === '/blueprints' && <BlueprintsPage onNavigate={navigateTo} />}
        {currentPage === '/diagnostic' && (
          <DiagnosticPage
            onNavigate={navigateTo}
            onSetBrief={(brief) => setPrefilledBrief(brief)}
          />
        )}
        {currentPage === '/contact' && (
          <ContactPage
            initialBrief={prefilledBrief}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Persistent Cute Blue Robot AI Companion Widget */}
      <TreoBotCompanion
        onOpenDiagnostic={() => navigateTo('/diagnostic')}
        onNavigate={navigateTo}
      />

      {/* Global Studio Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};
export default App;
