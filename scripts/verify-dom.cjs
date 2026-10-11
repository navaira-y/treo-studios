/**
 * DOM verification for the Treo Studios site.
 *
 * This sandbox has no browser binary and no package mirrors to fetch one, so the
 * production bundle is mounted inside jsdom instead and the rendered DOM is
 * inspected. That covers element ids, nav targets, section structure, dropdown
 * options and removed copy. It does not cover layout/pixels — see
 * scripts/check-mobile-fit.cjs for the breakpoint fit estimates.
 *
 * Requirements: `npm i --no-save jsdom` (not a project dependency).
 * Run:          node scripts/verify-dom.cjs
 */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'node_modules', '.cache', 'treo-domtest');

const BANNED = [
  'secp', 'fbr', 'e-filing', 'efiling', 'iris', 'ntn', 'strn', 'statutory',
  'governance', 'promise', 'guarantee', 'trusted', 'seamless', 'cutting-edge',
  'robust', 'world-class', 'empower', 'unlock', 'elevate', 'leverage',
];

const norm = (s) => s.replace(/\s+/g, ' ');

// Text of the rendered page only — the inline <script> holding the bundle would
// otherwise contribute React's internals ("isTrusted", "Promise", ...).
const pageTextOf = (doc) => {
  const clone = doc.body.cloneNode(true);
  clone.querySelectorAll('script, style').forEach((el) => el.remove());
  return norm(clone.textContent);
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function buildDomTestBundle() {
  // jsdom cannot execute ES modules, so build a classic (IIFE) bundle first.
  const { build } = await import('vite');
  const react = (await import('@vitejs/plugin-react')).default;
  await build({
    root: ROOT,
    logLevel: 'error',
    configFile: false,
    plugins: [react()],
    build: {
      outDir: OUT,
      emptyOutDir: true,
      target: 'es2018',
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          format: 'iife',
          entryFileNames: 'app.js',
          assetFileNames: 'app.[ext]',
          inlineDynamicImports: true,
        },
      },
    },
  });
}

const results = [];
const check = (label, ok) => results.push([label, ok]);

(async () => {
  await buildDomTestBundle();

  const appJs = fs.readFileSync(path.join(OUT, 'app.js'), 'utf8');
  const shell = fs
    .readFileSync(path.join(OUT, 'index.html'), 'utf8')
    .replace(/<script[^>]*><\/script>/g, '')
    .replace(/<link rel="stylesheet"[^>]*>/g, '<link rel="stylesheet" href="/app.css">');

  const polyfill = `
    window.matchMedia = window.matchMedia || function () {
      return { matches: false, addListener: function () {}, removeListener: function () {},
               addEventListener: function () {}, removeEventListener: function () {} };
    };
    // jsdom logs "not implemented" for these; stub them out (the app's scroll
    // behaviour itself is not what these checks are about).
    Element.prototype.scrollIntoView = function () {};
    window.scrollTo = function () {};
    window.getComputedStyle = window.getComputedStyle.bind(window);
  `;

  async function render(route) {
    const vc = new VirtualConsole();
    const errors = [];
    vc.on('jsdomError', (e) => errors.push(String((e && e.message) || e)));
    // NB: function replacer — a string replacement would interpret `$$`, `$&`
    // and friends inside the bundle and silently corrupt it.
    const html = shell.replace('</body>', () => `<script>${polyfill}</script><script>${appJs}</script></body>`);
    const dom = new JSDOM(html, {
      url: 'http://localhost' + route,
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      virtualConsole: vc,
    });
    // React 18 schedules the initial render, so let the task queue drain first.
    await wait(200);
    return { dom, errors };
  }

  // ---------- HOME ----------
  const { dom: home, errors: homeErrors } = await render('/');
  const doc = home.window.document;
  const homeText = pageTextOf(doc);

  check('app mounted (h1 rendered)', Boolean(doc.querySelector('h1')));
  check('no JS errors during mount', homeErrors.length === 0);
  if (homeErrors.length) console.log('   mount errors:', homeErrors.slice(0, 3));

  const services = doc.getElementById('services');
  check('#services exists (fixes the "What We Do" nav link)', Boolean(services));
  check('#services contains the bottlenecks copy', Boolean(services && /get stuck/i.test(services.textContent)));
  check('#ai-automation exists', Boolean(doc.getElementById('ai-automation')));
  check('#systems still exists (pinned section 3 untouched)', Boolean(doc.getElementById('systems')));

  const h1 = doc.querySelector('h1');
  check('hero h1 = new niche line', /software & AI partner/.test(h1.textContent) && /outgrown the way they run/.test(h1.textContent));

  ['before we suggest anything', 'web, mobile and internal software', 'only to the steps'].forEach((line) =>
    check(`hero reveal line present: "${line}"`, homeText.includes(line))
  );

  ['BUSINESS ANALYSIS', 'CUSTOM SYSTEMS', 'AI AUTOMATION'].forEach((label) =>
    check(`section 3 card label: ${label}`, homeText.includes(label))
  );

  const ai = doc.getElementById('ai-automation');
  const aiText = ai ? norm(ai.textContent) : '';
  ['READ', 'MAP', 'BUILD', 'AUTOMATE'].forEach((s) => check(`section 4 step: ${s}`, aiText.includes(s)));
  check('section 4 heading', /We start with your data, not with a tool/.test(aiText));
  check('section 4 "What you get" panel', /What you get/.test(aiText));
  check('section 4 "Where AI actually helps" list', /Where AI actually helps/.test(aiText));
  check('section 4 "Where we do not use it" paragraph', /Where we do not use it/.test(aiText));

  const footerText = norm(doc.querySelector('footer').textContent);
  const mottoCount = (homeText.match(/make growing businesses fly/g) || []).length;
  check(`motto appears once in home content (found ${mottoCount - 1})`, mottoCount - 1 === 1);
  check('motto present once in footer', (footerText.match(/make growing businesses fly/g) || []).length === 1);
  check('home: no banned words', !BANNED.some((w) => homeText.toLowerCase().includes(w)));
  check('home: no old compliance copy', !/SECP|FBR|e-filing|Iris|corporate/i.test(homeText));
  check('footer: "What We Build" column', /What We Build/.test(footerText));
  check('footer: governance column gone', !/Corporate Governance Desk/.test(footerText));

  home.window.close();

  // ---------- "WHAT WE DO" NAV CLICK (from another route) ----------
  const { dom: aboutDom, errors: aboutErrors } = await render('/about');
  const aboutDoc = aboutDom.window.document;
  const navButton = Array.from(aboutDoc.querySelectorAll('button')).find(
    (b) => b.textContent.trim() === 'What We Do'
  );
  check('/about: "What We Do" nav button rendered', Boolean(navButton));
  if (navButton) {
    navButton.dispatchEvent(new aboutDom.window.MouseEvent('click', { bubbles: true }));
    await wait(400);
    check('nav click navigates home', aboutDom.window.location.pathname === '/');
    check('nav click lands on the #services section', Boolean(aboutDom.window.document.getElementById('services')));
  }
  check('/about: no JS errors', aboutErrors.length === 0);
  if (aboutErrors.length) console.log('   nav-click errors:', aboutErrors.slice(0, 3));
  aboutDom.window.close();

  // ---------- OTHER PAGES ----------
  const pages = {
    '/about': [
      ['rendered', (t) => t.length > 500],
      ['"How we work" section', (t) => /HOW WE WORK/.test(t)],
      ['process heading', (t) => /The order of the work does not change/.test(t)],
      ['teams sitting on data card', (t) => /Teams sitting on data/.test(t) && /Records and no system/.test(t)],
      ['AI, used carefully section', (t) => /AI, Used Carefully/.test(t) && /Where it earns its place/.test(t)],
      ['old client-promise block gone', (t) => !/client promise/i.test(t)],
      ['old compliance card gone', (t) => !/Compliance & Governance|Enterprises in Pakistan/i.test(t)],
    ],
    '/projects': [
      ['six problem statements', (t) => (t.match(/The problem/g) || []).length === 6],
      ['six "what we built" blocks', (t) => (t.match(/What we built/g) || []).length === 6],
      ['kept stat: Sub-800ms Paint', (t) => /Sub-800ms Paint/.test(t)],
      ['kept stat: 24 Tests Live', (t) => /24 Tests Live/.test(t)],
      ['kept stat: < 2s Medicine Search', (t) => /< 2s Medicine Search/.test(t)],
      ['kept stat: 33.1% Gross Margin', (t) => /33\.1% Gross Margin/.test(t)],
      ['kept stat: 99.4% Precision', (t) => /99\.4% Precision/.test(t)],
      ['CTA paragraph has no e-filing', (t) => !/e-filing|SECP|FBR/i.test(t)],
    ],
    '/contact': [
      ['dropdown led by "Not sure yet"', (t) => /Not sure yet — help me work it out/.test(t)],
      ['dropdown has 5 options', (t, d) => d.querySelectorAll('#contact-service option').length === 5],
      ['country-code picker intact', (t, d) => /Country calling code/.test(d.body.textContent)],
      ['no SECP/FBR options or hero copy', (t) => !/SECP|FBR|e-filing/i.test(t)],
      ['hero paragraph rewritten', (t) => /Tell us how the business runs today/.test(t)],
    ],
  };

  for (const [route, checks] of Object.entries(pages)) {
    const { dom, errors } = await render(route);
    const d = dom.window.document;
    const t = pageTextOf(d);
    for (const [label, fn] of checks) check(`${route}: ${label}`, Boolean(fn(t, d)));
    check(`${route}: no JS errors`, errors.length === 0);
    if (errors.length) console.log(`   ${route} errors:`, errors.slice(0, 3));
    check(`${route}: no banned words`, !BANNED.some((w) => t.toLowerCase().includes(w)));
    dom.window.close();
  }

  let failed = 0;
  for (const [label, ok] of results) {
    if (!ok) failed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  }
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error('ERROR', err);
  process.exit(2);
});
