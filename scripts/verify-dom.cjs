/**
 * Run after `npm run build` and `npm i --no-save jsdom`.
 * Production code is rebundled as an IIFE so jsdom can execute it. These are DOM,
 * interaction and arithmetic checks, NOT browser layout or visual verification.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { ROOT, buildHarness, wait, norm, textOf, homeCopy, words, loadSourceModule, mockScroll, click, setField } = require('./dom-harness.cjs');

const BANNED = ['secp', 'fbr', 'e-filing', 'efiling', 'iris', 'ntn', 'strn', 'statutory', 'governance', 'promise', 'guarantee', 'trusted', 'seamless', 'cutting-edge', 'robust', 'world-class', 'empower', 'unlock', 'elevate', 'leverage', 'powerful', 'premium', 'elite', 'revolutionise', 'supercharge', 'streamline', 'zero risk', 'best results', '100%'];
const results = [];
const check = (label, ok) => results.push([label, Boolean(ok)]);
const source = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const hash = (text) => crypto.createHash('sha256').update(text).digest('hex');
const choreography = (file) => {
  const text = source(file);
  const start = text.indexOf('  const containerRef');
  return hash(text.slice(start, text.indexOf('  return (', start)));
};
const within = (left, right) => Math.abs(left - right) < 0.01;
const openWindows = [];
const allErrors = [];
const allCopy = [];
const hasClosingCTA = (doc) => {
  const cta = doc.querySelector('[data-closing-cta]');
  return cta && ['Book a 20-min call', 'WhatsApp us'].every((text) => [...cta.querySelectorAll('button')].some((button) => norm(button.textContent) === text)) &&
    ['Reply within one working day', 'Working US, AU and EU hours', 'You own the code and the data'].every((text) => textOf(cta).includes(text));
};

(async () => {
  const renderBundle = await buildHarness();
  const render = async (route, options) => {
    const page = await renderBundle(route, options);
    openWindows.push(page.window);
    allErrors.push([route, page.errors]);
    allCopy.push([route, textOf(page.doc.body)]);
    return page;
  };
  const motion = loadSourceModule('src/utils/motion.ts');
  const { PROJECT_SUMMARIES } = loadSourceModule('src/content/projectSummaries.ts');

  const home = await render('/');
  const { doc, window } = home;
  const copy = homeCopy(doc);
  const count = words(copy);
  console.log(`Home narrative: ${count} words (one responsive offering set; shared chrome and ticker repetitions excluded).`);
  // 01–24: home and regressions deliberately kept unchanged.
  check('home mounts one h1', doc.querySelectorAll('main h1').length === 1);
  check('home mounts without JavaScript errors', home.errors.length === 0);
  const sectionOrder = [...doc.querySelector('main > div').children].map((element) => element.id || (element.hasAttribute('data-capability-ticker') ? 'ticker' : element.hasAttribute('data-proof-strip') ? 'proof' : element.hasAttribute('data-closing-cta') ? 'cta' : 'hero'));
  check('home structure: hero → ticker → symptoms → offerings → proof → rail → CTA', sectionOrder.join(',') === 'hero,ticker,services,systems,proof,process,cta');
  check('studio line appears once in the hero', (copy.match(/Understand it\. Then build it\./g) || []).length === 1);
  check('studio line appears once in the footer', (textOf(doc.querySelector('footer')).match(/Understand it\. Then build it\./g) || []).length === 1);
  check('hero headline is 3–8 words', words(textOf(doc.querySelector('h1'))) >= 3 && words(textOf(doc.querySelector('h1'))) <= 8);
  const reveals = [...source('src/pages/HomePage.tsx').matchAll(/text="([^"]+)"\n\s+highlightWord/g)].map((match) => match[1]);
  check('three hero reveal sentences are 12–16 words each', reveals.length === 3 && reveals.every((line) => words(line) >= 12 && words(line) <= 16));
  check('What We Do target is the Sound familiar symptoms section', textOf(doc.querySelector('#services h2')) === 'Sound familiar?');
  check('home carries the exact honest limitation', copy.includes('If you need a brochure site or a logo, we are the wrong studio.'));
  const offerings = [...doc.querySelector('#systems .md\\:flex').querySelectorAll('h3')].map(textOf);
  check('offerings remain business analysis, custom systems, AI automation in order', offerings.join('|') === 'Business Analysis|Custom Systems|AI Automation');
  check('proof strip has the four supplied figures', [...doc.querySelectorAll('[data-final-value]')].map((element) => element.dataset.finalValue).join('|') === '6|1,800+|99.4%|<1.2s');
  const panels = [...doc.querySelectorAll('[data-process-panel]')];
  check('process rail has READ/MAP/BUILD/AUTOMATE in order', panels.map((panel) => panel.dataset.processPanel).join('|') === 'READ|MAP|BUILD|AUTOMATE');
  check('rail ends each step with a concrete deliverable', panels.map((panel) => textOf(panel.querySelector('.process-output'))).join('|') === 'A written brief|A workflow map|The working system|The hours returned');
  check('ticker exposes one capability set and hides its repetitions', doc.querySelectorAll('.capability-group:not([aria-hidden])').length === 1 && doc.querySelectorAll('.capability-group[aria-hidden="true"]').length === 3);
  click(doc.querySelector('.ticker-toggle'), window); await wait();
  check('ticker can be paused with its button', doc.querySelector('[data-capability-ticker]').dataset.paused === 'true');
  check('scroll reveals include blocks and masked lines', doc.querySelectorAll('[data-reveal="line"]').length >= 3 && doc.querySelectorAll('[data-reveal="block"]').length >= 3);
  check('film grain is present and hidden from assistive technology', doc.querySelector('.grain-overlay')?.getAttribute('aria-hidden') === 'true');
  check('hero robot and floating Treo-Bot remain present', doc.querySelectorAll('img[src*="/assets/robot/"]').length >= 2);
  check('body uses overflow-x: clip, never overflow-x-hidden', /overflow-x:\s*clip/.test(source('src/index.css')) && !/overflow-x-hidden/.test(doc.body.className));
  check(`home copy budget: ${count}/380 words`, count <= 380 && count > 250);
  check('home narrative contains no banned language', !BANNED.some((word) => copy.toLowerCase().includes(word)));
  check('home ends in the requested CTA pair and three trust lines', hasClosingCTA(doc));
  check('hero scroll choreography and robot scaling match the original byte-for-byte', choreography('src/pages/HomePage.tsx') === '29e36e04b4325e75f77ef1448e20915f4a935b88a5a8fc06c79d96c7b2e788dc');
  check('pinned-card math, mobile spacing, robot and country picker match the original', choreography('src/components/Section3ScrollCards.tsx') === '7beb398962c118e14abe76f9c3b80f97ba3f2ed8bd8e98e5af58c3a00cbc68df' && hash(source('src/components/StandingRobotWithEyes.tsx')) === '0e5a9dbb309bd0e7ada49a21977a47cf7a5fbda3766c422b676341ce6543c18a' && hash(source('src/components/TreoBotCompanion.tsx')) === '33a0b66e8f5be58b329f7d65f3751aeb3028bc43d9196e0abef5d745e6d8cef1' && hash(source('src/components/CountryCodePicker.tsx')) === '7aba9427ecdcd454a8d16a932d59543b015698b85eec06293dd92473df7aa4d7');

  // 25–29: actual navigation handlers, not just the presence of an id.
  const aboutNav = await render('/about');
  const navButton = [...aboutNav.doc.querySelectorAll('header button')].find((button) => norm(button.textContent) === 'What We Do');
  click(navButton, aboutNav.window); await wait(250);
  check('What We Do navigates from About to Home', aboutNav.window.location.pathname === '/');
  check('cross-route What We Do invokes scrolling on #services', aboutNav.window.__scrollTargets.includes('services') && textOf(aboutNav.doc.querySelector('#services h2')) === 'Sound familiar?');
  click([...doc.querySelectorAll('header button')].find((button) => norm(button.textContent) === 'What We Do'), window); await wait();
  check('home What We Do also invokes scrolling on #services', window.__scrollTargets.includes('services'));
  check('navbar and footer wordmark weights stay medium', [...doc.querySelectorAll('header .font-display, footer .font-display')].every((element) => element.classList.contains('font-medium')));
  click([...doc.querySelectorAll('main button')].find((button) => norm(button.textContent) === 'Our systems'), window); await wait();
  check('hero systems button invokes scrolling on #systems', window.__scrollTargets.includes('systems'));

  // 30–36: mocked geometry exercises the real rail handlers; no pixel claim.
  const rail = doc.querySelector('#process');
  const track = rail.querySelector('[data-process-track]');
  const scrollRail = mockScroll(rail, window);
  await scrollRail(0);
  check('rail starts without a horizontal translation', /translate3d\(0px,/.test(track.style.transform));
  const { track: trackWidth, travel } = motion.railMetrics(1200, 720, 24, 54);
  Object.defineProperty(rail.querySelector('.process-viewport'), 'clientWidth', { configurable: true, value: 1200 });
  Object.defineProperty(track, 'scrollWidth', { configurable: true, value: trackWidth });
  window.dispatchEvent(new window.Event('resize')); await wait(); await scrollRail(1);
  check('rail travels its measured full width', within(Number(track.dataset.travel), travel) && track.style.transform.includes(`${-travel}px`));
  check('last rail panel is the active lifted panel', rail.querySelector('[data-active="true"]').dataset.processPanel === 'AUTOMATE');
  check('first/last rail gutters are equal at all required phone widths and desktop', [320, 375, 390, 430, 1200].every((width) => {
    const gutter = Math.max(20, Math.min(80, width * .045));
    const panel = width < 768 ? width - 2 * gutter : Math.min(width * .66, 720);
    const metrics = motion.railMetrics(width, panel, 24, gutter);
    return within(width - (gutter + 3 * (panel + 24) + panel - metrics.travel), gutter) && motion.nearestRailPanel(0, width, panel, 24, gutter) === 0 && motion.nearestRailPanel(1, width, panel, 24, gutter) === 3;
  }));
  await scrollRail(0);
  check('rail reverses cleanly to READ', rail.querySelector('[data-active="true"]').dataset.processPanel === 'READ' && /translate3d\(0px,/.test(track.style.transform));
  const reduced = await render('/', { reduced: true });
  check('reduced motion opens reveals and disables the horizontal rail transform', reduced.doc.querySelector('#process').dataset.reducedMotion === 'true' && reduced.doc.querySelector('[data-process-track]').style.transform === 'none' && [...reduced.doc.querySelectorAll('[data-reveal]')].every((element) => element.dataset.visible === 'true'));
  check('each process paragraph is one 12–16-word sentence', panels.every((panel) => { const body = textOf(panel.querySelector('p')); return words(body) >= 12 && words(body) <= 16 && (body.match(/\./g) || []).length === 1; }));

  // 37–48: one orbit, real hover/focus/scroll and keyboard activation.
  const projects = await render('/projects');
  const tiles = [...projects.doc.querySelectorAll('[data-project-tile]')];
  const readout = () => textOf(projects.doc.querySelector('[data-orbit-readout]'));
  check('projects shows one six-tile orbit and no repeated project grid', tiles.length === 6 && projects.doc.querySelectorAll('[data-project-orbit]').length === 1 && !/The Work In Detail|The problem|What we built/.test(textOf(projects.doc.querySelector('main'))));
  check('project names are the six requested short names', PROJECT_SUMMARIES.map((project) => project.name).join('|') === 'Valery|ACELT|ACELT Admin|PharmaCore|BeanPoint|SpamShield');
  check('every orbit tile is a tab-reachable button', tiles.every((tile) => tile.getAttribute('role') === 'button' && tile.tabIndex === 0));
  check('every tile aria-label includes its name, plain line and stat', tiles.every((tile, index) => [PROJECT_SUMMARIES[index].name, PROJECT_SUMMARIES[index].line, PROJECT_SUMMARIES[index].stat].every((part) => tile.getAttribute('aria-label').includes(part))));
  let hoverOK = true;
  for (const [index, tile] of tiles.entries()) {
    tile.dispatchEvent(new projects.window.MouseEvent('mouseover', { bubbles: true })); await wait();
    hoverOK &&= [PROJECT_SUMMARIES[index].name, PROJECT_SUMMARIES[index].line, PROJECT_SUMMARIES[index].stat].every((part) => readout().includes(part));
    tile.dispatchEvent(new projects.window.MouseEvent('mouseout', { bubbles: true })); await wait();
  }
  check('hovering every tile changes the complete centre readout', hoverOK);
  const scrollOrbit = mockScroll(projects.doc.querySelector('[data-project-orbit]'), projects.window, 3.2);
  let scrollOK = true;
  for (let index = 0; index < 6; index++) { await scrollOrbit((index + .2) / 6); scrollOK &&= readout().includes(PROJECT_SUMMARIES[index].name); }
  check('scrolling the orbit narrates all six projects', scrollOK);
  let focusOK = true;
  for (const [index, tile] of tiles.entries()) { tile.focus(); await wait(); focusOK &&= projects.doc.activeElement === tile && readout().includes(PROJECT_SUMMARIES[index].name); }
  tiles[5].blur(); await wait();
  check('keyboard focus reaches every tile and changes its readout', focusOK);
  const translateX = (tile) => Number(tile.style.transform.match(/translate3d\(([^p]+)px/)[1]);
  await scrollOrbit(0); const firstX = translateX(tiles[0]);
  await scrollOrbit(.5); const middleX = translateX(tiles[0]);
  await scrollOrbit(1); const finalX = translateX(tiles[0]);
  check('orbit keeps one complete revolution without changing its radii', within(firstX, finalX) && within(firstX, -middleX));
  check('projects carries an honest workflow limitation', textOf(projects.doc.querySelector('main')).includes('your workflow still needs its own map'));
  check('projects ends in the requested CTA and trust lines', hasClosingCTA(projects.doc));
  tiles[0].dispatchEvent(new projects.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); await wait();
  check('Enter opens the selected project', projects.window.location.pathname === '/project/valery-residences');
  const projectsSpace = await render('/projects');
  projectsSpace.doc.querySelector('[data-project-tile="spamshield-nlp"]').dispatchEvent(new projectsSpace.window.KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })); await wait();
  check('Space opens the selected project without default scrolling', projectsSpace.window.location.pathname === '/project/spamshield-nlp');

  // 49–57: concise About, real country picker, and honest contact delivery.
  const about = await render('/about');
  check('About has three how-we-work cards', about.doc.querySelectorAll('.about-work-card').length === 3);
  check('About has four ground-rule rows', about.doc.querySelectorAll('.ground-rule').length === 4);
  check('About has no who-we-work-with grid', !/Who We Work With|Launching New Products|Records and no system/i.test(textOf(about.doc.querySelector('main'))));
  check('About has one plain AI paragraph with its limitation', about.doc.querySelectorAll('[data-ai-limitation]').length === 1 && textOf(about.doc.querySelector('[data-ai-limitation]')).includes('those stay with your team'));
  check('About retains its Treo-Bot and closing CTA', about.doc.querySelector('#bot-heading') && about.doc.querySelector('#bot-heading').closest('section').querySelector('img[src*="/assets/robot/"]') && hasClosingCTA(about.doc));
  const contact = await render('/contact');
  const options = [...contact.doc.querySelectorAll('#contact-service option')].map((option) => option.textContent);
  check('Contact has five ordered options, led by the unsure option', options.length === 5 && options[0] === 'Not sure yet - help me work it out' && /^Business analysis/.test(options[1]) && /^Custom systems/.test(options[2]) && /^AI automation/.test(options[3]));
  const picker = contact.doc.querySelector('button[aria-haspopup="listbox"]');
  click(picker, contact.window); await wait();
  const search = contact.doc.querySelector('input[role="combobox"]');
  setField(search, 'Germany', contact.window); await wait();
  search.dispatchEvent(new contact.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); await wait();
  setField(contact.doc.querySelector('#contact-name'), 'Alex Morgan', contact.window); await wait();
  check('country picker searches, selects by keyboard and persists through edits', picker.getAttribute('aria-label').includes('Germany +49') && !contact.doc.querySelector('[role="listbox"]'));
  check('Contact location matches the international working-hours line', textOf(contact.doc.querySelector('main')).includes('Pakistan & Australia - working US and EU hours'));
  const form = contact.doc.querySelector('form');
  form.dispatchEvent(new contact.window.Event('submit', { bubbles: true, cancelable: true })); await wait();
  const invalidOK = contact.doc.querySelectorAll('[aria-invalid="true"]').length === 3;
  for (const [id, value] of [['contact-email', 'alex@example.com'], ['contact-phone', '2025550143'], ['contact-message', 'Orders change in chat before the warehouse reads them.']]) setField(contact.doc.getElementById(id), value, contact.window);
  await wait(); form.dispatchEvent(new contact.window.Event('submit', { bubbles: true, cancelable: true })); await wait();
  const emailDraft = contact.doc.querySelector('main a[href^="mailto:"][href*="subject="]');
  check('Contact validates and prepares a country-coded email draft, never a fake receipt', invalidOK && emailDraft && new URL(emailDraft.href).searchParams.get('body').includes('Phone: +49 2025550143') && !/Message received|within 24 hours/.test(textOf(contact.doc.querySelector('main'))) && hasClosingCTA(contact.doc));

  // 58: timezone desks, focus trap, Escape and returning keyboard focus.
  const whatsapp = doc.querySelector('[data-closing-cta] .cta-secondary');
  whatsapp.focus(); click(whatsapp, window); await wait();
  const dialog = doc.querySelector('[role="dialog"]');
  const links = dialog ? [...dialog.querySelectorAll('a')] : [];
  let modalOK = dialog?.getAttribute('aria-modal') === 'true' && links.length === 2 && links[0].href.startsWith('https://wa.me/92326022036?') && links[1].href.startsWith('https://wa.me/61478509964?') && /Pakistan & Gulf/.test(textOf(dialog)) && /Australia & global/.test(textOf(dialog));
  if (dialog) {
    links[1].focus(); links[1].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
    modalOK &&= doc.activeElement === dialog.querySelector('button');
    dialog.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); await wait();
    modalOK &&= !doc.querySelector('[role="dialog"]') && doc.activeElement === whatsapp;
  }
  check('WhatsApp keeps both real timezone desks and handles keyboard focus/Escape', modalOK);

  // 59: all six detail pages get the same ending and no banned copy/runtime errors.
  let detailOK = true;
  for (const project of PROJECT_SUMMARIES) {
    const detail = await render(`/project/${project.id}`);
    detailOK &&= hasClosingCTA(detail.doc) && textOf(detail.doc.querySelector('main')).includes("not access to a client's live account");
  }
  const copyViolations = allCopy.flatMap(([route, text]) => BANNED.filter((word) => text.toLowerCase().includes(word)).map((word) => `${route}: ${word}`));
  const errors = allErrors.flatMap(([route, messages]) => messages.map((message) => `${route}: ${message}`));
  check('all routes and six detail pages render without errors/banned copy and with honest CTAs', detailOK && errors.length === 0 && copyViolations.length === 0);
  if (errors.length) console.log('Runtime errors:', errors);
  if (copyViolations.length) console.log('Copy violations:', copyViolations);

  let failed = 0;
  for (const [label, ok] of results) { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`); }
  console.log(`\n${results.length - failed}/${results.length} DOM/interaction checks passed. No pixel/layout pass was performed.`);
  if (results.length !== 59) throw new Error(`Expected 59 checks, got ${results.length}`);
  openWindows.forEach((window) => window.close());
  process.exit(failed ? 1 : 0);
})().catch((error) => { openWindows.forEach((window) => window.close()); console.error('ERROR', error); process.exit(2); });
