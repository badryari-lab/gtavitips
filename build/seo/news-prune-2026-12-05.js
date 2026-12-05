// News pruning, Dec 5 2026 (SEO scan, Badr: "voer het allemaal uit").
// 301: pre-launch "every confirmed X" roundups -> their live hub; the map-in-development article -> /map.
// noindex: three in-house site updates with no search intent (stay on /news, leave the sitemap).
// Updates _redirects (above the splat block), news.json, feed.xml, sitemap.xml, search-index.json and internal links.
// Run node build/prerender-hubs.js afterwards. Exact-count checks; one miss aborts before anything is written.
const fs = require('fs'), path = require('path');
const H = path.join(__dirname, '..', '..', 'hub');
const MOVE = {
  'every-confirmed-character-in-gta-6': '/gameplay/characters',
  'every-confirmed-gang-and-faction-in-gta-6': '/gameplay/gangs-and-factions',
  'animals-of-leonida': '/gameplay/animals',
  'weapons-of-leonida': '/gameplay/weapons',
  'vehicle-roster-vice-city': '/gameplay/vehicles',
  'brands-of-vice-city': '/gameplay/brands',
  'gtavitips-interactive-leonida-map': '/map',
};
const NOINDEX = ['gtavitips-database-update-february-2026', 'gtavitips-site-rebuild-april-2026', 'gtavitips-launch-day-plan'];
const W = new Map(), P = [];
const rd = f => W.has(f) ? W.get(f) : fs.readFileSync(path.join(H, f), 'utf8');
const n = (h, s) => h.split(s).length - 1;

// _redirects
let r = rd('_redirects');
const marker = '# --- Dynamic (splat) rules';
if (n(r, marker) !== 1) P.push('_redirects marker');
const rules = Object.entries(MOVE).filter(([s]) => !r.includes(`/news/${s} `)).map(([s, t]) => `/news/${s}`.padEnd(52) + t.padEnd(34) + '301').join('\n');
if (rules) r = r.replace(marker, () => `# SEO scan Dec 5 2026: pre-launch roundups fold into their hubs\n${rules}\n\n${marker}`);
for (const t of Object.values(MOVE)) if (new RegExp(`^${t.replace(/\//g, '\/')}\s`, 'm').test(r)) P.push(`target ${t} is itself redirected`);
W.set('_redirects', r);

// news.json
const nj = JSON.parse(rd('assets/data/news.json'));
const before = nj.articles.length;
nj.articles = nj.articles.filter(a => !MOVE[a.url.replace('/news/', '')]);
if (before - nj.articles.length !== Object.keys(MOVE).length) P.push(`news.json removed ${before - nj.articles.length}`);
W.set('assets/data/news.json', JSON.stringify(nj, null, 2) + '\n');

// feed.xml
let fx = rd('feed.xml');
fx = fx.replace(/\s*<item>(?:(?!<\/item>)[\s\S])*?<\/item>/g, it => Object.keys(MOVE).some(s => it.includes(`/news/${s}</link>`)) ? '' : it);
W.set('feed.xml', fx);

// sitemap.xml
let sm = rd('sitemap.xml');
for (const s of [...Object.keys(MOVE), ...NOINDEX]) {
  const re = new RegExp(String.raw`\s*<url>\s*<loc>https://gtavitips\.com/news/` + s + String.raw`</loc>[\s\S]*?</url>`);
  if (!re.test(sm)) P.push(`sitemap: ${s}`); else sm = sm.replace(re, '');
}
W.set('sitemap.xml', sm);

// search-index.json
const si = JSON.parse(rd('search-index.json'));
const siN = si.length;
W.set('search-index.json', JSON.stringify(si.filter(e => !MOVE[(e.u || '').replace('/news/', '')])));
if (siN - JSON.parse(W.get('search-index.json')).length !== Object.keys(MOVE).length) P.push('search-index count');

// internal links in other pages (the redirected articles themselves are left alone)
const walk = d => fs.readdirSync(path.join(H, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'map' && d === '.' ? [] : walk(path.join(d, e.name))) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
let links = 0;
for (const f of walk('.')) {
  if (Object.keys(MOVE).some(s => f.includes(path.join('news', s)))) continue;
  let h = rd(f), c = 0;
  for (const [s, t] of Object.entries(MOVE)) { const a = `href="/news/${s}"`; c += n(h, a); h = h.split(a).join(`href="${t}"`); }
  if (c) { W.set(f, h); links += c; }
}

// noindex on the in-house articles
for (const s of NOINDEX) {
  const f = path.join('news', s, 'index.html'); let h = rd(f);
  if (h.includes('name="robots"')) continue;
  const m = '<meta name="description"';
  if (n(h, m) !== 1) { P.push(`${s}: description tag`); continue; }
  W.set(f, h.replace(m, () => `<meta name="robots" content="noindex, follow">\n  ${m}`));
}

if (P.length) { console.error('ABORTED:\n  ' + P.join('\n  ')); process.exit(1); }
for (const [f, h] of W) fs.writeFileSync(path.join(H, f), h);
console.log(`Written ${W.size} files; ${links} internal links repointed.`);
