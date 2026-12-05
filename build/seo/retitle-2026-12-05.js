// SEO retitle, Dec 5 2026 (SEO/marketing scan with Badr).
// Rewrites <title> and og:title only. H1, deck, JSON-LD headline and news.json stay as they are:
// the H1 keeps the editorial voice, the title tag carries the search keyword up front.
// Data-driven pages (characters) and FAQ pages also get their source updated, so a rebuild keeps the new title.
//
//   node build/seo/retitle-2026-12-05.js          dry run: prints old -> new, writes nothing
//   node build/seo/retitle-2026-12-05.js --apply  writes, then bumps sitemap lastmod for the changed URLs
//
// Every replacement checks its exact hit count before anything is written; one miss aborts the whole run.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const APPLY = process.argv.includes('--apply');
const TODAY = '2026-12-05';

const S = ' | GTAVITIPS';
const items = [
  // News: poetic titles -> keyword first (keyword + outcome / curiosity)
  { url: '/news/gta-6-radio-stations', title: 'GTA 6 Radio Stations: Cocoteo FM, The Chamber and More' + S },
  { url: '/news/gta-6-out-now', title: 'GTA 6 Out Now: Free Map, Poster, Album and The Festival' + S },
  { url: '/news/gta-6-original-score-justice', title: 'GTA 6 Soundtrack: Justice Score Album Out December 11' + S },
  { url: '/news/gta-6-launch-gallery', title: 'GTA 6 Launch Gallery: Every Official Screenshot Explained' + S },
  { url: '/news/gta-6-launch-trailer', title: 'GTA 6 Launch Trailer Breakdown: What Rockstar Showed' + S },
  { url: '/news/gta-6-extended-look-breakdown', title: 'GTA 6 Extended Look Breakdown: Every Scene Explained' + S },
  { url: '/news/gta-6-first-patch-01-002-002', title: 'GTA 6 Patch 01.002.002: Crash, Autosave and Wanted Fixes' + S },
  // Hubs that already sit on positions 1-3 with zero clicks
  { url: '/gameplay/vehicles', title: 'GTA 6 Vehicles List: Top Speed, Handling and Stats' + S },
  { url: '/gameplay/characters', title: 'GTA 6 Characters: Jason, Lucia and the Full Cast' + S },
  // "things you can do in gta 6" already lands at position 5
  { url: '/gameplay/activities', title: 'Things to Do in GTA 6: Fishing, Racing and Every Activity' + S },
  // Protagonists (Lucia at position 8.8 on personality queries)
  { url: '/gameplay/characters/lucia-caminos', title: 'Lucia Caminos in GTA 6: Who She Is and How She Plays' + S, data: 'build/data/characters/lucia-caminos.md' },
  { url: '/gameplay/characters/jason-duval', title: 'Jason Duval in GTA 6: Who He Is and How He Plays' + S, data: 'build/data/characters/jason-duval.md' },
  // FAQ: match the queries people type ("gta online transfer character")
  { url: '/faq/can-i-transfer-my-gta-online-character', title: 'GTA Online Character Transfer to GTA 6: Can You?' + S,
    spec: { file: 'build/faq/specs-2026-11-20e.js', anchor: "slug: 'can-i-transfer-my-gta-online-character', q:" } },
];

const writes = new Map(), problems = [];
const read = f => writes.has(f) ? writes.get(f) : fs.readFileSync(path.join(ROOT, f), 'utf8');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const count = (h, s) => h.split(s).length - 1;
const replaceOnce = (file, h, from, to, label) => {
  const n = count(h, from);
  if (n !== 1) { problems.push(`${file}: ${label} found ${n}x (want 1)`); return h; }
  return h.replace(from, () => to);
};

for (const it of items) {
  const file = `hub${it.url}/index.html`;
  let h = read(file);
  const m = h.match(/<title>([^<]*)<\/title>/);
  if (!m) { problems.push(`${file}: no <title>`); continue; }
  const old = m[1];
  if (it.title.length > 70) problems.push(`${it.url}: new title ${it.title.length} chars (max 70)`);
  if (old === it.title) { console.log(`=  ${it.url} (already done)`); continue; }
  h = replaceOnce(file, h, `<title>${old}</title>`, `<title>${it.title}</title>`, '<title>');
  const og = `property="og:title" content="${old}"`;
  if (count(h, og)) h = replaceOnce(file, h, og, `property="og:title" content="${it.title}"`, 'og:title');
  else problems.push(`${file}: og:title does not match the old title, check by hand`);
  const tw = `name="twitter:title" content="${old}"`;
  if (count(h, tw)) h = replaceOnce(file, h, tw, `name="twitter:title" content="${it.title}"`, 'twitter:title');
  writes.set(file, h);

  if (it.data) {
    let d = read(it.data);
    d = replaceOnce(it.data, d, `"title": "${old}"`, `"title": "${it.title}"`, 'seo.title');
    writes.set(it.data, d);
  }
  if (it.spec) {
    let d = read(it.spec.file);
    if (!d.includes(`title: '${it.title}'`))
      d = replaceOnce(it.spec.file, d, it.spec.anchor, it.spec.anchor.replace(', q:', `, title: '${it.title.replace(/'/g, "\\'")}', q:`), 'spec anchor');
    writes.set(it.spec.file, d);
  }
  console.log(`${old.padEnd(66)} (${String(old.length).padStart(2)})\n -> ${it.title.padEnd(63)} (${it.title.length})   ${it.url}\n`);
}

// sitemap lastmod for every changed URL
let sm = read('hub/sitemap.xml');
for (const it of items) {
  const re = new RegExp(`(<loc>https://gtavitips\\.com${esc(it.url)}</loc>\\s*<lastmod>)[^<]*(</lastmod>)`);
  if (!re.test(sm)) { problems.push(`sitemap: no lastmod entry for ${it.url}`); continue; }
  sm = sm.replace(re, (_, a, b) => a + TODAY + b);
}
writes.set('hub/sitemap.xml', sm);

if (problems.length) { console.error('ABORTED, nothing written:\n  ' + problems.join('\n  ')); process.exit(1); }
if (!APPLY) { console.log(`Dry run OK: ${writes.size} files would change. Run with --apply to write.`); process.exit(0); }
for (const [f, h] of writes) fs.writeFileSync(path.join(ROOT, f), h);
console.log(`Written: ${writes.size} files.`);
