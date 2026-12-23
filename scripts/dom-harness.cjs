/** Production React/Vite code, rebundled as a classic script for jsdom.
 * No browser layout engine is involved. Never treat these checks as a pixel pass.
 */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'node_modules', '.cache', 'treo-domtest');
const wait = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));
const norm = (text) => text.replace(/\s+/g, ' ').trim();

async function buildHarness() {
  const { build } = await import('vite');
  const react = (await import('@vitejs/plugin-react')).default;
  await build({
    root: ROOT,
    configFile: false,
    logLevel: 'error',
    plugins: [react()],
    build: {
      outDir: OUT,
      emptyOutDir: true,
      target: 'es2018',
      cssCodeSplit: false,
      rollupOptions: { output: { format: 'iife', entryFileNames: 'app.js', assetFileNames: 'app.[ext]', inlineDynamicImports: true } },
    },
  });
  const js = fs.readFileSync(path.join(OUT, 'app.js'), 'utf8');
  const shell = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8').replace(/<script[^>]*><\/script>/g, '');
  return async (route = '/', { width = 1200, height = 800, reduced = false } = {}) => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on('jsdomError', (error) => errors.push(error.message));
    vc.on('error', (...messages) => errors.push(messages.map(String).join(' ')));
    const dom = new JSDOM(shell.replace('</body>', () => `<script>${js}</script></body>`), {
      url: `https://treo.test${route}`,
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(window) {
        window.innerWidth = width;
        window.innerHeight = height;
        window.matchMedia = (query) => ({
          matches: query.includes('prefers-reduced-motion') ? reduced : query.includes('pointer: fine'),
          media: query,
          addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
        });
        window.IntersectionObserver = class {
          observe() {} unobserve() {} disconnect() {}
        };
        window.ResizeObserver = class {
          observe() {} unobserve() {} disconnect() {}
        };
        window.__scrollTargets = [];
        window.Element.prototype.scrollIntoView = function () { window.__scrollTargets.push(this.id); };
        window.scrollTo = () => {};
        window.CSS = { ...window.CSS, escape: (value) => String(value).replace(/[^a-zA-Z0-9_-]/g, (character) => `\\${character}`) };
      },
    });
    await wait(200);
    return { dom, window: dom.window, doc: dom.window.document, errors };
  };
}

function textOf(element) {
  const clone = element.cloneNode(true);
  clone.querySelectorAll('script, style, svg, .sr-only').forEach((node) => node.remove());
  clone.querySelectorAll('br').forEach((node) => node.replaceWith(' '));
  const walker = clone.ownerDocument.createTreeWalker(clone, 4);
  const fragments = [];
  while (walker.nextNode()) fragments.push(walker.currentNode.textContent);
  return norm(fragments.join(' '));
}

/** Count all scroll-revealed home copy once, for the chosen responsive variant.
 * Excludes site chrome, the hidden ticker repetitions and the other offering set.
 * This is narrative copy across the whole page, not only the first viewport.
 */
function homeCopy(doc, width = 1200) {
  const clone = doc.querySelector('main').cloneNode(true);
  clone.querySelectorAll('.capability-group[aria-hidden="true"], .capability-star').forEach((node) => node.remove());
  clone.querySelectorAll('[class]').forEach((node) => {
    const classes = node.classList;
    if ((width < 768 && classes.contains('hidden') && (classes.contains('md:flex') || classes.contains('md:block'))) ||
        (width >= 768 && classes.contains('md:hidden')) ||
        (width < 640 && classes.contains('hidden') && classes.contains('sm:inline-flex'))) node.remove();
  });
  return textOf(clone);
}
const words = (text) => norm(text).split(/\s+/).filter(Boolean).length;

function loadSourceModule(relative) {
  const output = path.join(OUT, path.basename(relative).replace(/\.tsx?$/, '.cjs'));
  require('esbuild').buildSync({ entryPoints: [path.join(ROOT, relative)], bundle: true, platform: 'node', format: 'cjs', packages: 'external', outfile: output, logLevel: 'silent' });
  return require(output);
}

function mockScroll(element, window, totalScreens = 3) {
  let progress = 0;
  const height = window.innerHeight * totalScreens;
  element.getBoundingClientRect = () => ({ top: -progress * (height - window.innerHeight), bottom: height - progress * (height - window.innerHeight), height, width: window.innerWidth, left: 0, right: window.innerWidth });
  return async (next) => { progress = next; window.dispatchEvent(new window.Event('scroll')); await wait(); };
}
function click(element, window) { element?.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); }
function setField(element, value, window) {
  const prototype = element.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(prototype, 'value').set.call(element, value);
  element.dispatchEvent(new window.Event('input', { bubbles: true }));
}

module.exports = { ROOT, OUT, buildHarness, wait, norm, textOf, homeCopy, words, loadSourceModule, mockScroll, click, setField };
