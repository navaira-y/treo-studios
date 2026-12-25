/* Customer walkthrough: render the real React app and exercise its main journeys. */
const assert = require('node:assert/strict');
const { buildHarness, wait, textOf, click, setField } = require('../scripts/dom-harness.cjs');

const results = [];
const check = (label, condition, detail = '') => {
  results.push([label, Boolean(condition)]);
  console.log(`${condition ? 'PASS' : 'FAIL'} ${label}${condition ? '' : ` ${detail}`}`);
};

(async () => {
  process.env.VITE_BOOKING_URL = 'https://calendar.app.google/PDnYceuC3ephp4us9';
  process.env.VITE_BOOKING_EMBED_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Rt6VKx2BpFzd_UtClttpXMWesyCe-eyAn0pGEzrvGoFjfD6pXx8I7pAyKi11aZOAQO_VZXkl-?gv=true';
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
  check('home has one clear value proposition', home.doc.querySelectorAll('main h1').length === 1 && homeText.includes('Grow your') && homeText.includes('We build') && homeText.includes('what helps'));
  check('home names the audience without Australia-only positioning', homeText.includes('growing businesses') && !homeText.includes('AUSTRALIA') && !homeText.includes('Australia time'));
  check('hero CTAs are visible without scrolling', homeText.includes('Book a free intro call') && homeText.includes('See starting prices') && !home.doc.querySelector('[data-custom-cursor]'));
  const heroBook = [...home.doc.querySelectorAll('button')].find(button => button.textContent.includes('Book a free intro call'));
  click(heroBook, home.window);
  await wait(120);
  check('hero booking opens the on-page calendar popup', home.doc.querySelector('[role="dialog"]') && home.doc.querySelector('iframe')?.src === process.env.VITE_BOOKING_EMBED_URL && [...home.doc.querySelectorAll('a')].some(a => a.href === process.env.VITE_BOOKING_URL && a.target === '_blank' && a.rel.includes('noopener')));
  check('booking popup explains the 24 hour preparation rule', textOf(home.doc.querySelector('[role="dialog"]')).includes('book at least 24 hours ahead') && textOf(home.doc.querySelector('[role="dialog"]')).includes('go through your business and understand it'));
  click(home.doc.querySelector('button[aria-label="Close booking popup"]'), home.window);
  await wait(80);
  check('services and starting prices are present without timelines', home.doc.querySelector('#services') && home.doc.querySelector('#pricing') && homeText.includes('$950') && homeText.includes('$2,900') && homeText.includes('$3,500') && homeText.includes('$6,500') && !homeText.includes('weeks'));
  check('process includes client outputs without durations', homeText.includes('You receive:') && homeText.includes('Written plan and fixed quote') && !homeText.includes('weeks'));
  check('home makes the first step approachable', homeText.includes('A rough idea is enough') && homeText.includes('website that sells') && homeText.includes('software without') && homeText.includes('AI for the repeat') && !homeText.includes('A CLEAR NEXT STEP'));
  const aiQuestion = [...home.doc.querySelectorAll('.faq-question')].find(button => button.textContent.includes('What could AI do'));
  click(aiQuestion, home.window);
  await wait(80);
  check('FAQ answers cost, ownership and AI data questions', homeText.includes('What does a project cost?') && homeText.includes('Who owns the finished work?') && textOf(home.doc.body).includes('what data it can see'));
  check('no unsupported performance stats or mascot are shown', !homeText.includes('99.4') && !homeText.includes('1,800+') && !home.doc.querySelector('img[src*="robot"]'));
  check('home has the scroll-drawn line and no em dashes', home.doc.querySelector('[data-scroll-line="services"] .treo-services-line-progress') && home.doc.querySelectorAll('[data-service-stop]').length === 4 && home.doc.querySelector('[data-treo-loader]') && !homeText.includes('—'));
  check('only the studio email is published', homeText.includes('treostudios@gmail.com') && !homeText.includes('hello@treo-studios.com'));

  const services = await render('/services');
  const servicesText = textOf(services.doc.body);
  check('services page has four scoped offers and prices', services.doc.querySelectorAll('#pricing article').length === 4 && servicesText.includes('Bigger work is planned and quoted separately') && !servicesText.includes('What is not included') && servicesText.includes('$950') && servicesText.includes('$6,500'));
  check('services page has scroll line and no timelines', services.doc.querySelector('[data-scroll-line="services"] .treo-services-line-progress') && !servicesText.includes('weeks') && !servicesText.includes('—'));

  const projects = await render('/projects');
  const projectText = textOf(projects.doc.body);
  check('projects page has six browsable cards', projects.doc.querySelectorAll('section[aria-label="Project examples"] article').length === 6);
  check('projects page has no scroll-to-rotate gimmick', !projectText.includes('Scroll to rotate') && !projects.doc.querySelector('[data-project-orbit]'));
  check('every project has a detail link', projects.doc.querySelectorAll('section[aria-label="Project examples"] article a[href^="/project/"]').length === 6);
  check('concept previews disclose sample data', projectText.toLowerCase().includes('sample data') && projectText.includes('illustrative') && projectText.includes('not measured client results'));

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
  check('privacy discloses analytics and booking providers', textOf(privacy.doc.body).includes('Vercel Analytics') && textOf(privacy.doc.body).includes('Google Calendar') && textOf(privacy.doc.body).includes('Google Meet') && textOf(privacy.doc.body).includes('Gmail'));
  const terms = await render('/terms');
  check('terms route renders instead of 404', textOf(terms.doc.querySelector('main')).includes('Terms of use') && !textOf(terms.doc.querySelector('main')).includes('acceptedp>'));

  const contact = await render('/contact');
  const contactText = textOf(contact.doc.body);
  check('contact form has all required fields', ['contact-name', 'contact-email', 'contact-message', 'contact-phone'].every(id => contact.doc.getElementById(id)));
  check('contact page shows audience and response promise without local hours', contactText.includes('UK, US and Australia') && !contactText.includes('Australia time') && contactText.includes('1 business day'));
  const contactBook = [...contact.doc.querySelectorAll('button')].find(button => button.textContent.includes('Book a free intro call'));
  click(contactBook, contact.window);
  await wait(120);
  check('contact page uses the same booking popup', contact.doc.querySelector('[role="dialog"]') && contact.doc.querySelector('iframe')?.src === process.env.VITE_BOOKING_EMBED_URL);
  click(contact.doc.querySelector('button[aria-label="Close booking popup"]'), contact.window);
  await wait(80);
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
  check('contact form shows confirmation after success', textOf(contact.doc.querySelector('.contact-note')).includes('Thanks, your enquiry has been submitted'));

  const mobile = await render('/', { width: 390, height: 844, reduced: true });
  check('mobile home renders the same buying information', textOf(mobile.doc.body).includes('See starting prices') && mobile.doc.querySelectorAll('#pricing article').length === 4);
  check('mobile navigation is available', mobile.doc.querySelector('button[aria-controls="mobile-nav-drawer"]'));
  check('mobile projects do not depend on orbit scrolling', !mobile.doc.querySelector('[data-project-orbit]'));

  for (const page of pages) page.dom.window.close();
  const failed = results.filter(([, ok]) => !ok);
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
  process.exit(failed.length ? 1 : 0);
})().catch(error => { console.error(error); process.exit(1); });
