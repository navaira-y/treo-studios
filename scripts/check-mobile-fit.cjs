/**
 * Estimates text wrapping from glyph advances, using the CURRENT source copy.
 * There is no browser binary or browser download mirror in this sandbox.
 * These 23 fit checks are estimates/arithmetic, not measured browser pixels.
 */
const fs = require('fs');
const path = require('path');
const { ROOT, loadSourceModule } = require('./dom-harness.cjs');
const { orbitMetrics, railMetrics } = loadSourceModule('src/utils/motion.ts');
const cardSource = fs.readFileSync(path.join(ROOT, 'src/components/Section3ScrollCards.tsx'), 'utf8');
const homeSource = fs.readFileSync(path.join(ROOT, 'src/pages/HomePage.tsx'), 'utf8');
const processSource = fs.readFileSync(path.join(ROOT, 'src/components/ProcessRail.tsx'), 'utf8');
const text = (markup) => markup.replace(/<br\s*\/?\s*>/g, '__BR__').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().split('__BR__').map((line) => line.trim()).join('\n');
const ADVANCE = { display: .56, body: .5, mono: .6 };

function lines(copy, size, width, advance) {
  const capacity = Math.max(1, width / (size * advance));
  let rows = 0;
  for (const paragraph of copy.split('\n')) {
    let used = 0;
    rows++;
    for (const word of paragraph.trim().split(/\s+/)) {
      const length = word.length;
      if (used && used + 1 + length > capacity) { rows++; used = length; }
      else used += (used ? 1 : 0) + length;
    }
  }
  return rows;
}

// Extract both real responsive card variants, including their forced line break.
const cards = [...cardSource.matchAll(/h-\[(148|115)px\][^\"]*\">\s*<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((match) => ({ budget: Number(match[1]), title: text(match[2]), body: text(match[3]) }));
if (cards.length !== 6) throw new Error(`Expected six source card variants; found ${cards.length}`);
const desktop = cards.filter((card) => card.budget === 148);
const mobile = cards.filter((card) => card.budget === 115);
const checks = [];

// One check per desktop card, taking the worst of the responsive desktop sizes.
for (const [index, card] of desktop.entries()) {
  const heights = [768, 1024, 1440].map((width) => {
    const large = width >= 1024;
    const cardWidth = (Math.min(1280, width - 64) - 40) / 3;
    const box = cardWidth - (width >= 640 ? 56 : 48);
    const titleSize = large ? 30 : 24;
    // lg:text-3xl supplies a 36px line-height; use the conservative larger value.
    return lines(card.title, titleSize, box, ADVANCE.display) * (large ? 36 : 24 * 1.12) + 8 + lines(card.body, large ? 13 : 12, box, ADVANCE.body) * (large ? 13 : 12) * 1.625;
  });
  checks.push({ name: `desktop offering ${index + 1}, worst of 768/1024/1440px`, used: Math.max(...heights), budget: card.budget });
}

for (const width of [320, 375, 390, 430]) {
  const cardWidth = Math.min(300, Math.max(260, width - 56));
  for (const [index, card] of mobile.entries()) {
    checks.push({ name: `${width}px offering ${index + 1}`, used: lines(card.title, 18, cardWidth - 32, ADVANCE.display) * 18 * 1.25 + 4 + lines(card.body, 10.5, cardWidth - 32, ADVANCE.body) * 10.5 * 1.25, budget: card.budget });
  }
}

const heading = text(homeSource.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
const reveals = [...homeSource.matchAll(/text="([^"]+)"\n\s+highlightWord/g)].map((match) => match[1]);
for (const width of [320, 375, 390, 430]) {
  const titleSize = Math.max(28.8, Math.min(88, width * .065));
  const titleHeight = lines(heading, titleSize, width - 16, ADVANCE.display) * titleSize * 1.02;
  const revealHeight = reveals.reduce((sum, line) => sum + Math.max(24, lines(line, 12, width - 32, ADVANCE.body) * 12 * 1.375 + 4), 0);
  // Header offset + kicker/gap + heading + reveal margins + buttons. Leave the
  // original robot's 100px minimum, 10px clearance and 5px floor gap available.
  const used = 85 + 24 + titleHeight + 8 + revealHeight + 8 + 10 + 40;
  checks.push({ name: `${width}px hero, leaving 115px for the robot`, used, budget: 568 - 115 });
}

// Four geometry checks cover the moving orbit and both process-rail end gutters.
for (const width of [320, 375, 390, 430]) {
  const orbit = orbitMetrics(width, 568);
  const halfScreen = width / 2;
  const orbitExtent = orbit.radiusX + Math.max(orbit.tileWidth, orbit.appWidth) / 2;
  const gutter = Math.max(20, Math.min(80, width * .045));
  const panel = width - gutter * 2;
  const metrics = railMetrics(width, panel, 24, gutter);
  const rightGutter = width - (gutter + 3 * (panel + 24) + panel - metrics.travel);
  const verticalOK = orbit.radiusY + orbit.appHeight / 2 <= (568 - 192) / 2;
  const railOK = Math.abs(rightGutter - gutter) < .01 && panel + 2 * gutter <= width;
  const railBodies = [...processSource.matchAll(/body: '([^']+)'/g)].map((match) => match[1]);
  const railBodyHeight = Math.max(...railBodies.map((body) => lines(body, 12.8, panel - 48, ADVANCE.body) * 12.8 * 1.65));
  const railHeadingHeight = lines('Read the work. Then move it.', 30, panel, ADVANCE.display) * 30 * 1.02;
  const railPanelHeight = Math.max(240, 48 + 12 + 40 + 36 + railBodyHeight + 24 + 1 + 16 + 12);
  const railHeightOK = 96 + 24 + railHeadingHeight + 20 + 48 + railPanelHeight + 15 <= 568;
  checks.push({ name: `${width}px orbit bounds + process gutters/height`, used: orbitExtent, budget: halfScreen - 12, extra: verticalOK && railOK && railHeightOK });
}

let failed = 0;
for (const check of checks) {
  const ok = check.used <= check.budget && check.extra !== false;
  if (!ok) failed++;
  console.log(`${ok ? 'FITS' : 'OVER'}  ${check.name}: ~${check.used.toFixed(1)}px of ${check.budget.toFixed(1)}px`);
}
console.log(`\n${checks.length - failed}/${checks.length} fit checks passed (glyph estimates and geometry only, not a visual pass).`);
if (checks.length !== 23) throw new Error(`Expected 23 checks, got ${checks.length}`);
process.exit(failed ? 1 : 0);
