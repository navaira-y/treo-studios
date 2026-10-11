// Text-fit estimate for the home page at the four phone widths the brief calls
// out (320 / 375 / 390 / 430). No browser binary is available in this sandbox
// (and no package mirror to fetch one), so wrapping is estimated from average
// glyph advances instead of measuring pixels. It only covers the fixed-height
// text boxes — the place where longer copy could actually clip:
//   * Section 3 pinned cards (desktop `h-[148px]`, mobile `h-[115px]`)
// Everything in the new section 4 uses auto height, so it grows instead of clipping.
const fs = require('fs');
const path = require('path');

const SECTION3 = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'components', 'Section3ScrollCards.tsx'),
  'utf8'
);

// Average glyph advance in em, from typical tight-tracked display/body faces.
const ADVANCE = { displayBold: 0.56, bodyRegular: 0.5, mono: 0.6 };

const stripTags = (s) => s.replace(/<[^>]+>/g, ' ');

function lines(text, fontSize, boxWidth, advance) {
  const perLine = Math.max(1, Math.floor(boxWidth / (fontSize * advance)));
  return Math.ceil(stripTags(text).trim().length / perLine);
}

const cases = [];

// Desktop cards: text block is h-[148px] with an h3 (text-2xl, 24px, 2 lines at
// leading 1.12) + 8px gap, inside a card that is 1/3 of max-w-7xl (1280px) with
// 28px padding each side.
const desktopBox = (1280 - 2 * 32) / 3 - 2 * 28;
for (const [id, title, body] of [
  ['01 BUSINESS ANALYSIS', 'Business <br /> Analysis', "We read your data, your tools and your team's actual day, then hand you a written brief: where the hours and the margin go, and what to fix first."],
  ['02 CUSTOM SYSTEMS', 'Custom <br /> Systems', 'Web, mobile and internal software built around how your team already works, with the messy steps taken out. You own the code and the data.'],
  ['03 AI AUTOMATION', 'AI <br /> Automation', 'Automation and AI go into the steps wasting real hours: sorting messages, reading documents, keeping stock and records in sync.'],
]) {
  const titleLines = lines(title, 24, desktopBox, ADVANCE.displayBold);
  const titleHeight = titleLines * 24 * 1.12;
  const bodyLines = lines(body, 12, desktopBox, ADVANCE.bodyRegular);
  const bodyHeight = bodyLines * 12 * 1.625;
  cases.push({
    where: `desktop card ${id}`,
    used: Math.round(titleHeight + 8 + bodyHeight),
    budget: 148,
  });
}

// Mobile cards: measured height is 240–560px, text block h-[115px] with an h3
// (text-lg, 18px, 2 lines) + 4px gap. Card width is min(300, vw - 56) with 16px
// padding each side.
for (const vw of [320, 375, 390, 430]) {
  const cardWidth = Math.min(300, Math.max(260, vw - 56));
  const box = cardWidth - 32;
  for (const [id, title, body] of [
    ['01 BUSINESS ANALYSIS', 'Business <br /> Analysis', "We read your data, your tools and your team's day, then hand you a written brief on where the hours go."],
    ['02 CUSTOM SYSTEMS', 'Custom <br /> Systems', 'Web, mobile and internal software built around how your team already works.'],
    ['03 AI AUTOMATION', 'AI <br /> Automation', 'It goes into the steps wasting real hours: sorting messages, reading documents, keeping records in sync.'],
  ]) {
    const titleLines = lines(title, 18, box, ADVANCE.displayBold);
    const bodyLines = lines(body, 10.5, box, ADVANCE.bodyRegular);
    cases.push({
      where: `${vw}px card ${id}`,
      used: Math.round(titleLines * 18 * 1.15 + 4 + bodyLines * 10.5 * 1.25),
      budget: 115,
    });
  }
}

// Hero block: the h1, three reveal lines and the buttons are shrink-0 children
// of a 100vh sticky box; the robot is absolutely positioned with a measured
// height. Report the vertical space the fixed part takes at each width so the
// robot has room left over.
const heroCases = [];
for (const [vw, h1Size, lineSize] of [[320, 20, 12], [375, 20, 12], [390, 20, 12], [430, 20, 12]]) {
  const content = vw - 16;
  const h1 = 'Treo Studios is the software & AI partner for businesses that have outgrown the way they run.';
  const reveals = [
    'We read how your business runs before we suggest anything to build.',
    'Then we build the web, mobile and internal software your team works in every day.',
    'Automation and AI go in last, only to the steps that cost real hours.',
  ];
  const h1Lines = lines(h1, h1Size, Math.min(content, 1024), ADVANCE.displayBold);
  const revealRows = reveals.reduce(
    (sum, t) => sum + lines(t, lineSize, Math.min(content, 768), ADVANCE.bodyRegular),
    0
  );
  const used = 85 + h1Lines * h1Size * 1.18 + 8 + revealRows * 24 + 10 + 40;
  heroCases.push({ where: `${vw}px hero (before robot)`, used: Math.round(used), budget: 568 });
}

let failed = 0;
for (const c of [...cases, ...heroCases]) {
  const ok = c.used <= c.budget;
  if (!ok) failed++;
  console.log(
    `${ok ? 'FITS' : 'OVER'}  ${c.where}: ~${c.used}px used of ${c.budget}px (${Math.round((c.used / c.budget) * 100)}%)`
  );
}
console.log(
  `\n${cases.length + heroCases.length - failed}/${cases.length + heroCases.length} fit checks passed (estimated)`
);
process.exit(failed ? 1 : 0);
