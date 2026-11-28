'use strict';

const {
  renderHead,
  renderNavAndSearch,
  FOOTER_HTML,
  SHARED_SCRIPT,
  COOKIE_BANNER_BLOCK,
  renderStatBlock,
  renderConnectionsGrid,
  renderSidebar,
} = require('./_shared');
const { renderBlock, renderInline } = require('./_markdown');

// Vehicle template (approved pattern, CLAUDE.md "Database entry conventions"):
// hero has no real photo (gradient + line-icon graphic only — vehicles never
// got real photos, see the canonical-images table), stat-block + 2 fixed
// sections: Field Assessment (freeform prose) -> Related Vehicles (data-driven
// cards). No FAQ accordion on vehicle pages.

// Two hero variants: most vehicles have no real photo yet (gradient + faint
// line-icon), a few do (real full-bleed photo with a stronger bottom scrim).
// Shared rules live once; only what actually differs is duplicated below.
const VEHICLE_HERO_CSS_SHARED = `
    .vehicle-hero__inner { position: relative; z-index: 2; max-width: 1120px; margin: 0 auto; padding: 0 28px 34px; width: 100%; }
    .vehicle-hero__back { display: inline-flex; align-items: center; gap: 7px; font-family: 'Courier Prime', monospace; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .09em; color: var(--t2); margin-bottom: 18px; transition: color .18s; text-decoration: none; }
    .vehicle-hero__back:hover { color: var(--blue); }
    .vehicle-hero__back svg { width: 14px; height: 14px; }
    .vehicle-hero__h1 { font-family: 'Anton', sans-serif; font-weight: 400; font-size: clamp(34px, 6vw, 62px); text-transform: uppercase; letter-spacing: 0; color: var(--t1); line-height: .95; margin-bottom: 14px; }
    .vehicle-hero__h1 span { color: var(--blue); }
    .vehicle-hero__sub { font-size: 15px; color: var(--t2); max-width: 560px; line-height: 1.65; }
    .vehicle-hero__sub strong { color: var(--t1); font-weight: 600; }
`;

const VEHICLE_HERO_CSS_NO_PHOTO = `
    .vehicle-hero { position: relative; min-height: 400px; display: flex; align-items: flex-end; padding-top: var(--nav-h); overflow: hidden; border-bottom: 1px solid var(--border); }
    .vehicle-hero__bg-graphic { position: absolute; inset: 0; background: linear-gradient(155deg, var(--bg-3) 0%, var(--bg-2) 55%, var(--bg) 100%); overflow: hidden; }
    .vehicle-hero__bg-graphic svg { position: absolute; right: -6%; top: 50%; transform: translateY(-50%); width: 50%; max-width: 560px; opacity: .07; color: var(--pink); }
    .vehicle-hero__overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--bg) 0%, rgba(11,10,8,.4) 55%, rgba(11,10,8,0) 100%); z-index: 1; }
    [data-theme="light"] .vehicle-hero__overlay { background: linear-gradient(to top, var(--bg) 0%, rgba(236,228,211,.45) 55%, rgba(236,228,211,0) 100%); }
${VEHICLE_HERO_CSS_SHARED}`;

const VEHICLE_HERO_CSS_PHOTO = `
    .vehicle-hero { position: relative; min-height: 440px; display: flex; align-items: flex-end; padding-top: var(--nav-h); overflow: hidden; border-bottom: 1px solid var(--border); }
    .vehicle-hero__bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 32%; z-index: 0; }
    .vehicle-hero__overlay { position: absolute; inset: 0; background: linear-gradient(to top, var(--bg) 0%, rgba(11,10,8,.55) 55%, rgba(11,10,8,0) 100%); z-index: 1; }
    [data-theme="light"] .vehicle-hero__overlay { background: linear-gradient(to top, var(--bg) 0%, rgba(236,228,211,.6) 55%, rgba(236,228,211,0) 100%); }
${VEHICLE_HERO_CSS_SHARED}`;

// Optional `photo` (Badr's own in-game captures, Nov 27 2026): shown in the
// dossier's right column beside the stat block (the existing gallery slot),
// click to enlarge in a native <dialog>. Not a hero: the hero stays the
// gradient fallback. No caption or label (secondary photos carry none).
const VEHICLE_PHOTO_CSS = `
    .entry-gallery__item.vehicle-photo__btn { padding: 56.25% 0 0; background: var(--bg-3); cursor: zoom-in; font: inherit; color: inherit; }
    .vehicle-photo__btn img { transition: transform .3s; }
    .vehicle-photo__btn:hover img, .vehicle-photo__btn:focus-visible img { transform: scale(1.04); }
    .vehicle-photo__btn:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
    .vehicle-lightbox { border: none; padding: 0; background: transparent; max-width: min(1400px, 94vw); max-height: 92vh; overflow: visible; }
    .vehicle-lightbox::backdrop { background: rgba(11,10,8,.88); }
    .vehicle-lightbox img { display: block; max-width: 100%; max-height: 92vh; width: auto; height: auto; border-radius: var(--r); }
    .vehicle-lightbox__close { position: absolute; top: -14px; right: -14px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border-b); background: var(--bg-2); color: var(--t1); font-size: 20px; line-height: 1; cursor: pointer; }
    .vehicle-lightbox__close:hover { color: var(--blue); }
    @media (max-width: 768px) {
      .vehicle-lightbox__close { top: 8px; right: 8px; }
    }
`;

// Renders the stat block with the photo in the existing gallery column, then
// turns that gallery item into a button that opens the lightbox.
function renderStatBlockWithPhoto(statBlock, photo) {
  const html = renderStatBlock(statBlock, [photo]);
  const item = '<div class="entry-gallery__item"><img ';
  if (!html.includes(item)) throw new Error('vehicles: gallery markup changed, photo button not applied');
  const start = html.indexOf(item);
  const imgEnd = html.indexOf('>', start + item.length) + 1;
  const close = '</div>';
  if (html.slice(imgEnd, imgEnd + close.length) !== close) throw new Error('vehicles: unexpected gallery item markup');
  const open = `<button type="button" class="entry-gallery__item vehicle-photo__btn" aria-label="Enlarge photo" onclick="document.getElementById('vehicle-lightbox').showModal()"><img `;
  return html.slice(0, start) + open + html.slice(start + item.length, imgEnd) + '</button>' + html.slice(imgEnd + close.length);
}

function renderLightbox(photo) {
  if (!photo) return '';
  return `  <dialog class="vehicle-lightbox" id="vehicle-lightbox" aria-label="${photo.alt}" onclick="if(event.target===this)this.close()">
    <img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" loading="lazy">
    <button type="button" class="vehicle-lightbox__close" aria-label="Close" onclick="this.closest('dialog').close()">&times;</button>
  </dialog>
`;
}

function render(entry) {
  const { slug, titleParts, seo, heroSubtitle, heroImage, photo, statBlock, gallery, connections, sidebarDatabase, sidebarExplore } = entry;
  const canonical = `https://gtavitips.com/gameplay/vehicles/${slug}`;
  const h1 = titleParts.length > 1 ? `${titleParts[0]} <span>${titleParts[1]}</span>` : titleParts[0];

  const head = renderHead({
    title: seo.title,
    description: seo.description,
    ogDescription: seo.ogDescription,
    ogImage: seo.ogImage,
    ogImagePlaceholder: seo.ogImagePlaceholder,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: seo.jsonLdHeadline,
      description: seo.jsonLdDescription,
      url: canonical,
      dateModified: seo.dateModified,
      publisher: { '@type': 'Organization', name: 'GTAVITIPS', url: 'https://gtavitips.com' },
    },
    extraCss: (heroImage ? VEHICLE_HERO_CSS_PHOTO : VEHICLE_HERO_CSS_NO_PHOTO) + (photo ? VEHICLE_PHOTO_CSS : ''),
  });

  const heroBackground = heroImage
    ? `<img src="${heroImage.src}" alt="${heroImage.alt}" width="${heroImage.width}" height="${heroImage.height}" loading="eager" class="vehicle-hero__bg-img"${heroImage.position ? ` style="object-position: ${heroImage.position}"` : ""}>`
    : `<div class="vehicle-hero__bg-graphic" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M4.2 16.5l6.2-3.2M19.8 16.5l-6.2-3.2"/></svg>
    </div>`;

  const hero = `  <header class="vehicle-hero">
    ${heroBackground}
    <div class="vehicle-hero__overlay" aria-hidden="true"></div>
    <div class="vehicle-hero__inner">
      <a href="/gameplay/vehicles" class="vehicle-hero__back">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
        Back to Vehicle Database
      </a>
      <h1 class="vehicle-hero__h1">${h1}</h1>
      <p class="vehicle-hero__sub">${renderInline(heroSubtitle)}</p>
    </div>
  </header>
`;

  const dossier = `  <div class="page">
    <div class="wrap">
${photo ? renderStatBlockWithPhoto(statBlock, photo) : renderStatBlock(statBlock, gallery)}
    </div>
  </div>
`;

  const main = `  <main id="main">
    <div class="wrap">
      <div class="content-grid">
        <div class="content-main">

          <section class="section reveal" aria-labelledby="assessment-hd">
            <h2 class="section__h2" id="assessment-hd">Field <span style="color:var(--blue)">Assessment</span></h2>
            <div class="section__body">${entry.proseHtml}</div>
          </section>

          <section class="section reveal" aria-labelledby="related-hd">
            <h2 class="section__h2" id="related-hd">Related <span style="color:var(--blue)">Vehicles</span></h2>
            <div class="connected-grid" role="list">
              ${renderConnectionsGrid(connections)}
            </div>
          </section>

        </div>
${renderSidebar('Vehicle Database', sidebarDatabase, sidebarExplore)}
      </div>
    </div>
  </main>
`;

  const parts = [head, renderNavAndSearch(), hero, dossier, main];
  if (photo) parts.push(renderLightbox(photo));
  return [...parts, FOOTER_HTML, SHARED_SCRIPT, COOKIE_BANNER_BLOCK].join('\n');
}

// renderBlock is re-exported so build.js can turn a data file's Markdown body
// into entry.proseHtml before calling render().
module.exports = { render, renderProse: renderBlock };
