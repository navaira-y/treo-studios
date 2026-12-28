import React, { useState, useEffect, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { BookingModal } from './components/BookingModal';
import { TreoLoader } from './components/TreoLoader';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectJourneyPage } from './pages/ProjectJourneyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPage';
import { PROJECT_SUMMARIES } from './content/projectSummaries';
import { BOOKING_EVENT } from './utils/booking';

const SITE_URL = 'https://treo-studios.com';
const PAGE_COPY: Record<string, { title: string; description: string }> = {
  '/': { title: 'Websites, software & AI for growing businesses', description: 'Treo Studios plans, designs and builds websites, custom software and AI automation for growing businesses in the UK, US and Australia.' },
  '/services': { title: 'Websites, software & AI for growing businesses', description: 'Treo Studios plans, designs and builds websites, custom software and AI automation for growing businesses.' },
  '/projects': { title: 'Selected projects', description: 'Explore Treo Studios project examples, customer journeys and business workflows.' },
  '/about': { title: 'About Treo Studios', description: 'A software and AI studio for growing businesses. Clear scope, fixed quotes and working handovers.' },
  '/contact': { title: 'Contact Treo Studios', description: 'Book a free intro call or send Treo Studios a project enquiry.' },
  '/privacy': { title: 'Privacy policy', description: 'How Treo Studios handles enquiry information and website analytics.' },
  '/terms': { title: 'Terms of use', description: 'Terms for using the Treo Studios website and understanding project pricing.' },
};

const normalisePath = (path: string) => path.length > 1 ? path.replace(/\/+$/, '') : path;

function updateMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(() => typeof window !== 'undefined' ? normalisePath(window.location.pathname || '/') : '/');
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const previousPage = useRef(currentPage);

  useEffect(() => {
    const project = PROJECT_SUMMARIES.find(item => currentPage === '/project/' + item.id);
    const copy = project ? { title: project.name, description: project.line } : PAGE_COPY[currentPage] || { title: 'Page not found', description: 'This page could not be found.' };
    document.title = `${copy.title} | Treo Studios`;
    updateMeta('name', 'description', copy.description);
    updateMeta('property', 'og:title', `${copy.title} | Treo Studios`);
    updateMeta('property', 'og:description', copy.description);
    updateMeta('property', 'og:url', `${SITE_URL}${currentPage === '/' ? '/' : currentPage}`);
    updateMeta('name', 'twitter:title', `${copy.title} | Treo Studios`);
    updateMeta('name', 'twitter:description', copy.description);
    updateMeta('name', 'robots', knownPageFor(currentPage) ? 'index, follow' : 'noindex, follow');
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE_URL}${currentPage === '/' ? '/' : currentPage}`;

    if (previousPage.current !== currentPage) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
      previousPage.current = currentPage;
    }
  }, [currentPage]);

  useEffect(() => {
    if (currentPage === '/services') {
      const t = window.setTimeout(() => document.getElementById('pricing')?.scrollIntoView(), 350);
      return () => window.clearTimeout(t);
    }
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => setCurrentPage(normalisePath(window.location.pathname || '/'));
    const handleOpenWhatsApp = () => setWhatsappOpen(true);
    const handleOpenBooking = () => setBookingOpen(true);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('open-whatsapp-modal', handleOpenWhatsApp);
    window.addEventListener(BOOKING_EVENT, handleOpenBooking);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('open-whatsapp-modal', handleOpenWhatsApp);
      window.removeEventListener(BOOKING_EVENT, handleOpenBooking);
    };
  }, []);

  const navigateTo = (path: string) => {
    const next = normalisePath(path);
    setCurrentPage(next);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const isProjectJourney = PROJECT_SUMMARIES.some(project => currentPage === `/project/${project.id}`);
  const knownPage = knownPageFor(currentPage);
  const currentProjectId = isProjectJourney ? currentPage.replace('/project/', '') : '';

  return (
    <div className="treo-app min-h-screen w-full flex flex-col font-sans selection:bg-peach selection:text-petrol">
      <Analytics route={currentPage} path={currentPage} />
      <TreoLoader />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      <main id="main-content" tabIndex={-1} className="flex-grow w-full">
        {!knownPage && <section className="studio-container py-40"><span className="editorial-kicker">404 / PAGE NOT FOUND</span><h1 className="display-title mt-4">This page isn’t here.</h1><p className="mt-5 mb-7 text-slate-600">Explore our work or tell us what you have in mind.</p><button className="btn-petrol px-6 py-3 rounded-lg" onClick={() => navigateTo('/projects')}>View projects</button></section>}
        {currentPage === '/' && <HomePage onNavigate={navigateTo} />}
        {currentPage === '/services' && <HomePage onNavigate={navigateTo} />}
        {currentPage === '/projects' && <ProjectsPage onNavigate={navigateTo} />}
        {isProjectJourney && <ProjectJourneyPage projectId={currentProjectId} onNavigate={navigateTo} />}
        {currentPage === '/about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === '/contact' && <ContactPage onNavigate={navigateTo} />}
        {currentPage === '/privacy' && <PrivacyPage />}
        {currentPage === '/terms' && <TermsPage />}
      </main>
      <WhatsAppModal isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

function knownPageFor(path: string) {
  return ['/', '/services', '/projects', '/about', '/contact', '/privacy', '/terms'].includes(path) || PROJECT_SUMMARIES.some(project => path === `/project/${project.id}`);
}

export default App;
