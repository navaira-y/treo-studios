import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TreoBotCompanion } from './components/TreoBotCompanion';
import { WhatsAppModal } from './components/WhatsAppModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectJourneyPage } from './pages/ProjectJourneyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { sounds } from './utils/sound';
import { CustomCursor } from './components/CustomCursor';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path === '' ? '/' : path;
    }
    return '/';
  });

  const [whatsappOpen, setWhatsappOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(window.location.pathname || '/');
    };
    const handleOpenWhatsApp = () => {
      setWhatsappOpen(true);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('open-whatsapp-modal', handleOpenWhatsApp);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('open-whatsapp-modal', handleOpenWhatsApp);
    };
  }, []);

  const navigateTo = (path: string) => {
    sounds.playClick();
    setCurrentPage(path);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isProjectJourney = currentPage.startsWith('/project/');
  const currentProjectId = isProjectJourney ? currentPage.replace('/project/', '') : '';

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col font-sans selection:bg-peach selection:text-petrol">
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />
      {/* Clean Navbar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Pages */}
      <main id="main-content" className="flex-grow w-full bg-white">
        {currentPage === '/' && <HomePage onNavigate={navigateTo} />}
        {currentPage === '/projects' && <ProjectsPage onNavigate={navigateTo} />}
        {isProjectJourney && (
          <ProjectJourneyPage projectId={currentProjectId} onNavigate={navigateTo} />
        )}
        {currentPage === '/about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === '/contact' && <ContactPage onNavigate={navigateTo} />}
      </main>

      {/* Treo Bot Floating Desktop Companion */}
      <TreoBotCompanion onNavigate={navigateTo} />

      {/* WhatsApp Route Selection Modal */}
      <WhatsAppModal isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
