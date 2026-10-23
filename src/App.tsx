import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectJourneyPage } from './pages/ProjectJourneyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { sounds } from './utils/sound';
import { CustomCursor } from './components/CustomCursor';
import { PROJECT_SUMMARIES } from './content/projectSummaries';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path === '' ? '/' : path;
    }
    return '/';
  });

  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const previousPage = useRef(currentPage);
  useEffect(() => {
    const project = PROJECT_SUMMARIES.find(item => currentPage === '/project/' + item.id);
    const title = project?.name || ({'/':'Software, websites & AI automation','/about':'About us','/contact':'Contact','/projects':'Projects'} as Record<string,string>)[currentPage] || 'Page not found';
    document.title = title + ' | Treo Studios';
    if (previousPage.current !== currentPage) {
      window.scrollTo({top:0,behavior:'instant'});
      document.getElementById('main-content')?.focus({preventScroll:true});
      previousPage.current = currentPage;
    }
  },[currentPage]);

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
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const isProjectJourney = PROJECT_SUMMARIES.some(project => currentPage === `/project/${project.id}`);
  const knownPage = isProjectJourney || ['/', '/projects', '/about', '/contact'].includes(currentPage);
  const currentProjectId = isProjectJourney ? currentPage.replace('/project/', '') : '';

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col font-sans selection:bg-peach selection:text-petrol">
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />
      {/* Clean Navbar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Pages */}
      <main id="main-content" tabIndex={-1} className="flex-grow w-full bg-white">
        {!knownPage && <section className="studio-container py-40"><h1 className="display-title">This page isn’t here.</h1><p className="mt-5 mb-7">Explore our work or tell us what you have in mind.</p><button className="btn-petrol px-6 py-3" onClick={()=>navigateTo('/projects')}>View projects</button></section>}
        {currentPage === '/' && <HomePage onNavigate={navigateTo} />}
        {currentPage === '/projects' && <ProjectsPage onNavigate={navigateTo} />}
        {isProjectJourney && (
          <ProjectJourneyPage projectId={currentProjectId} onNavigate={navigateTo} />
        )}
        {currentPage === '/about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === '/contact' && <ContactPage onNavigate={navigateTo} />}
      </main>

      {/* WhatsApp Route Selection Modal */}
      <WhatsAppModal isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
