/* Customer walkthrough: render the real React app and exercise its main journeys. */
const assert = require('node:assert/strict');
const { buildHarness, wait, textOf, click, setField } = require('../scripts/dom-harness.cjs');

const results = [];
const check = (label, condition, detail = '') => {
  results.push([label, Boolean(condition)]);
  console.log(`${condition ? 'PASS' : 'FAIL'} ${label}${condition ? '' : ` ${detail}`}`);
};

(async () => {
  process.env.VITE_BOOKING_URL = 'https://calendar.google.com/calendar/app/schedule/test-only';
  const renderBundle = await buildHarness();
  const pages = [];
  const render = async (route, options = {}) => {
    const page = await renderBundle(route, options);
    pages.push(page);
    check(`${route} mounts without JavaScript errors`, page.errors.length === 0, page.errors.join('; '));
    return page;
  };

  const home = await render('/');
  const homeText = textOf(home.doc.body);
  check('home has one clear value proposition', home.doc.querySelectorAll('main h1').length === 1 && homeText.includes('Websites, software & AI for growing businesses'));
  check('home names the audience and location', homeText.includes('growing businesses') && homeText.includes('AUSTRALIA'));
  check('hero CTAs are visible without scrolling', homeText.includes('Book a free intro call') && homeText.includes('See starting prices') && !home.doc.querySelector('[data-custom-cursor]'));
  check('hero booking opens the configured calendar', [...home.doc.querySelectorAll('a')].some(a => a.href === process.env.VITE_BOOKING_URL && a.target === '_blank' && a.rel.includes('noopener')));
  check('services and starting prices are present', home.doc.querySelector('#services') && home.doc.querySelector('#pricing') && homeText.includes('$2,900') && homeText.includes('3–5 weeks'));
  check('process includes durations and client outputs', homeText.includes('YOU RECEIVE:') && homeText.includes('1–2 weeks') && homeText.includes('3–12 weeks'));
  check('home makes the first step approachable', homeText.includes('A rough idea is enough') && homeText.includes('A conversation first') && homeText.includes('You know what happens next'));
  check('FAQ answers cost, ownership and location questions', homeText.includes('What does a project cost?') && homeText.includes('Who owns the finished work?') && homeText.includes('Where are you based'));
  check('no unsupported performance stats or mascot are shown', !homeText.includes('99.4') && !homeText.includes('1,800+') && !home.doc.querySelector('img[src*="robot"]'));
  check('only the studio email is published', homeText.includes('treostudios@gmail.com') && !homeText.includes('hello@treo-studios.com'));

  const projects = await render('/projects');
  const projectText = textOf(projects.doc.body);
  check('projects page has six browsable cards', projects.doc.querySelectorAll('section[aria-label="Project examples"] article').length === 6);
  check('projects page has no scroll-to-rotate gimmick', !projectText.includes('Scroll to rotate') && !projects.doc.querySelector('[data-project-orbit]'));
  check('every project has a detail link', projects.doc.querySelectorAll('section[aria-label="Project examples"] article a[href^="/project/"]').length === 6);
  check('concept previews disclose sample data', projectText.includes('sample data') && projectText.includes('interface concepts'));

  const journey = await render('/project/pharmacore-pos');
  const journeyText = textOf(journey.doc.body);
  check('project detail explains the business problem', journeyText.includes('PharmaCore') && journeyText.includes('What needed to work better') && journeyText.includes('THE CUSTOMER & TEAM JOURNEY'));
  check('project detail shows deliverables and interface preview', journeyText.includes('WHAT WE WOULD DELIVER') && journey.doc.querySelector('.project-image-preview, .analysis-preview'));
  check('project detail has a direct contact route', [...journey.doc.querySelectorAll('a')].some(a => a.getAttribute('href') === '/contact'));
  for (const id of ['valery-residences', 'acelt-app', 'acelt-admin', 'beanpoint-sales', 'spamshield-nlp']) {
    const page = await render(`/project/${id}`);
    const copy = textOf(page.doc.querySelector('main'));
    check(`${id} renders complete project content`, copy.includes('THE BUSINESS PROBLEM') && copy.includes('THE CUSTOMER & TEAM JOURNEY') && Boolean(page.doc.querySelector('.project-image-preview, .analysis-preview')));
  }

  const about = await render('/about');
  const aboutText = textOf(about.doc.body);
  check('about page has no team placeholders', !aboutText.includes('Name to come') && !aboutText.includes('PHOTO') && aboutText.includes('What you can expect'));
  check('about page explains business and handover principles', aboutText.includes('Fixed quote, no surprises') && aboutText.includes('You own the work'));

  const privacy = await render('/privacy');
  check('privacy route renders instead of 404', textOf(privacy.doc.querySelector('main')).includes('Privacy policy') && !textOf(privacy.doc.querySelector('main')).includes('This page isn’t here'));
  check('privacy discloses analytics and booking providers', textOf(privacy.doc.body).includes('Vercel Analytics') && textOf(privacy.doc.body).includes('calendar provider'));
  const terms = await render('/terms');
  check('terms route renders instead of 404', textOf(terms.doc.querySelector('main')).includes('Terms of use') && !textOf(terms.doc.querySelector('main')).includes('acceptedp>'));

  const contact = await render('/contact');
  const contactText = textOf(contact.doc.body);
  check('contact form has all required fields', ['contact-name', 'contact-email', 'contact-message', 'contact-phone'].every(id => contact.doc.getElementById(id)));
  check('contact page shows location, hours and response promise', contactText.includes('Australia') && contactText.includes('Monday–Friday') && contactText.includes('1 business day'));
  check('contact page uses the configured calendar', [...contact.doc.querySelectorAll('a')].some(a => a.href === process.env.VITE_BOOKING_URL && a.target === '_blank'));
  check('contact page has no mascot or mailto-only form', !contact.doc.querySelector('img[src*="robot"]') && contact.doc.querySelector('form'));
  check('contact page makes starting feel unpressured', contactText.includes('at your pace') && contactText.includes('Sending a message does not start a project'));

  let requests = [];
  contact.window.fetch = async (url, options) => {
    requests.push({ url, options });
    return { ok: true, json: async () => ({ ok: true }) };
  };
  setField(contact.doc.getElementById('contact-name'), 'Customer Test', contact.window);
  setField(contact.doc.getElementById('contact-email'), 'customer@example.com', contact.window);
  setField(contact.doc.getElementById('contact-message'), 'I need a website for my growing business.', contact.window);
  contact.doc.querySelector('form').dispatchEvent(new contact.window.Event('submit', { bubbles: true, cancelable: true }));
  await wait(350);
  check('contact form submits to the backend', requests.length === 1 && requests[0].url === '/api/contact' && requests[0].options.method === 'POST');
  check('contact form sends the enquiry payload', requests[0] && JSON.parse(requests[0].options.body).email === 'customer@example.com');
  check('contact form shows confirmation after success', textOf(contact.doc.querySelector('.contact-note')).includes('Thanks — your enquiry has been submitted'));

  const mobile = await render('/', { width: 390, height: 844, reduced: true });
  check('mobile home renders the same buying information', textOf(mobile.doc.body).includes('See starting prices') && mobile.doc.querySelectorAll('#pricing article').length === 4);
  check('mobile navigation is available', mobile.doc.querySelector('button[aria-controls="mobile-nav-drawer"]'));
  check('mobile projects do not depend on orbit scrolling', !mobile.doc.querySelector('[data-project-orbit]'));

  for (const page of pages) page.dom.window.close();
  const failed = results.filter(([, ok]) => !ok);
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
  process.exit(failed.length ? 1 : 0);
})().catch(error => { console.error(error); process.exit(1); });
