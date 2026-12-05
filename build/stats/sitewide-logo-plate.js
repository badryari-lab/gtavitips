// Vervangt het oude VI-ticket door het kentekenlogo (Dec 2026), site-breed.
// - favicon: inline data-URI -> /assets/brand/favicon.svg + apple-touch-icon.png
// - nav:     <div class="nav__logo-badge">VI</div> GTAVITIPS -> <img> logo-nav.svg
// - footer:  <div class="footer__brand-badge">VI</div>GTAVITIPS -> <img> logo-nav.svg
// - CSS:     .nav__logo-badge / .footer__brand-badge rules -> plate rules
// Draai vanuit de repo-root: node build/stats/sitewide-logo-plate.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const TARGETS = [
  path.join(ROOT, 'hub'),
  path.join(ROOT, 'build', 'templates', '_shared.js'),
  path.join(ROOT, 'build', 'templates', '_css-animals.js'),
  path.join(ROOT, 'build', 'templates', '_css-locations.js'),
];

const RULES = [
  ['favicon',
    /^([ \t]*)<link rel="icon" href="data:image\/svg\+xml,[^"]*">/m,
    (_, ind) => `${ind}<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">\n${ind}<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">`],
  ['nav',
    /<div class="nav__logo-badge" aria-hidden="true">VI<\/div>\s*GTAVITIPS/g,
    '<img class="nav__logo-plate" src="/assets/brand/logo-nav.svg" alt="" width="84" height="44">'],
  ['footer',
    /<div class="footer__brand-badge" aria-hidden="true">VI<\/div>\s*GTAVITIPS/g,
    '<img class="footer__brand-plate" src="/assets/brand/logo-nav.svg" alt="GTAVITIPS" width="69" height="36">'],
  ['nav-css',
    /\.nav__logo-badge\s*\{[^}]*\}/g,
    '.nav__logo-plate { display: block; width: 84px; height: 44px; }'],
  ['footer-css',
    /\.footer__brand-badge\s*\{[^}]*\}/g,
    '.footer__brand-plate { display: block; width: 69px; height: 36px; }'],
];

function* walk(p) {
  const st = fs.statSync(p);
  if (st.isFile()) { yield p; return; }
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const full = path.join(p, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (e.name.endsWith('.html')) yield full;
  }
}

const counts = Object.fromEntries(RULES.map(([k]) => [k, 0]));
let files = 0;
for (const t of TARGETS) {
  for (const f of walk(t)) {
    const before = fs.readFileSync(f, 'utf8');
    let after = before;
    for (const [key, re, rep] of RULES) {
      after = after.replace(re, (...m) => { counts[key]++; return typeof rep === 'function' ? rep(...m) : rep; });
    }
    if (after !== before) { fs.writeFileSync(f, after); files++; }
  }
}
console.log(`${files} bestanden aangepast`, counts);
