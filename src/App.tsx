import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TreoBotCompanion } from './components/TreoBotCompanion';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectJourneyPage } from './pages/ProjectJourneyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { sounds } from './utils/sound';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path === '' ? '/' : path;
    }
    return '/';
  });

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

  const isProjectJourney = currentPage.startsWith('/project/');
  const currentProjectId = isProjectJourney ? currentPage.replace('/project/', '') : '';

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col font-sans selection:bg-peach selection:text-petrol">
      {/* Clean Navbar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Pages */}
      <main className="flex-grow w-full bg-white">
        {(currentPage === '/' || currentPage === '/capabilities' || currentPage === '/philosophy' || currentPage === '/diagnostic') && (
          <HomePage onNavigate={navigateTo} />
        )}
        {currentPage === '/projects' && <ProjectsPage onNavigate={navigateTo} />}
        {isProjectJourney && (
          <ProjectJourneyPage projectId={currentProjectId} onNavigate={navigateTo} />
        )}
        {currentPage === '/about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === '/contact' && <ContactPage onNavigate={navigateTo} />}
      </main>

      {/* Treo Bot Floating Desktop Companion */}
      <TreoBotCompanion onNavigate={navigateTo} />

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
