// Update callouts on pre-launch articles whose claims the launch overtook (CLAUDE.md: dated articles that now
// say the opposite get an update callout). Dec 5 2026, SEO scan. Exact-count checks, aborts on any miss.
const fs = require('fs'), path = require('path');
const H = path.join(__dirname, '..', '..', 'hub', 'news');
const A = '<div class="article-body reveal">';
const box = t => `${A}\n      <div class="intel-callout intel-callout--analysis">\n        <div class="intel-callout__text"><strong>Update, December 5, 2026.</strong> ${t}</div>\n      </div>`;
const items = {
  'geography-of-leonida': 'Rockstar released the official map of the Great State of Leonida at launch: five counties, Lummox, Kelly, Leonard, Vice-Dale and Mariana. This reconstruction is the pre-launch picture, and some placements below no longer match. The real thing is on <a href="/map">the map</a>.',
  'gta-6-criminal-economy-vice-city': 'Written before launch. In the game the cartel is <a href="/gameplay/gangs-and-factions/la-polilla-negra">La Polilla Negra</a> and the biker club is <a href="/gameplay/gangs-and-factions/final-chapter">Final Chapter</a>; "Leonida Cartel" and "OMG" below are the pre-launch labels. Every gang the game names is on <a href="/gameplay/gangs-and-factions">Gangs and Factions</a>.',
  'wanted-system-gta-6': 'Written before launch. In the released game, Wanted Levels run on what gets reported: six stars, Heat that lingers, icons that show what the police know. Which agency answers at which star is not settled, so read the chain below as the pre-launch picture. How it plays now: <a href="/faq/how-does-the-wanted-system-work">How Does the GTA 6 Wanted System Work?</a>',
  'gta-6-online-launch-model-rumours': 'GTA VI launched on November 19 as a single-player game, with no online mode. Rockstar has not announced one, or a date. The rumours below are the pre-launch picture; the current answer is on <a href="/faq/is-gta-online-in-gta-6">Is GTA Online in GTA 6?</a>',
  'gta-6-pc-system-requirements': 'GTA VI launched on PS5 and Xbox Series X|S only. Rockstar has not announced a PC version, so there are still no official PC specs, and the estimates below stay estimates. The latest on a PC release: <a href="/faq/is-gta-6-coming-to-pc">Is GTA 6 Coming to PC?</a>',
};
const W = new Map(), P = [];
for (const [s, t] of Object.entries(items)) {
  const f = path.join(H, s, 'index.html'); const h = fs.readFileSync(f, 'utf8');
  if (h.includes('Update, December 5, 2026')) continue;
  if (h.split(A).length !== 2) { P.push(`${s}: anchor`); continue; }
  W.set(f, h.replace(A, () => box(t)));
}
// map size + pricing: the existing Oct 25 pricing callout gets the official map size added
{
  const f = path.join(H, 'gta-6-map-size-and-pricing-rumours', 'index.html'); let h = fs.readFileSync(f, 'utf8');
  const add = ' Rockstar has also put the map at twice the size of GTA 5\'s, so the estimates below are overtaken too: <a href="/faq/gta-6-map-size">How Big Is the GTA 6 Map?</a>';
  if (!h.includes('twice the size of GTA 5')) {
    const m = h.match(/(<strong>Update, October 25, 2026\.<\/strong>[\s\S]*?)(<\/div>)/);
    if (!m) P.push('map-size: callout'); else W.set(f, h.replace(m[0], () => m[1] + add + m[2]));
  }
}
if (P.length) { console.error('ABORTED:\n  ' + P.join('\n  ')); process.exit(1); }
for (const [f, h] of W) fs.writeFileSync(f, h);
console.log(`Written ${W.size} articles.`);
