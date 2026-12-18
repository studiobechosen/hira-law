import { icon } from '../partials/icons.js';
export default function stub({ site, stub: s, esc }) {
  const items = (s.items || []).map((i) => `<li>${esc(i)}</li>`).join('');
  const links = (s.links || []).map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}<span class="vh"> (opens in new tab)</span> ${icon('i-ext')}</a></li>`).join('');
  const body = `
<section class="section page-hero">
  <div class="container container--narrow">
    <p class="concept-banner" data-placeholder-block>${icon('i-alert')}<span>Placeholder page. The wording below is to be supplied and approved by ${esc(site.solicitor)} before launch.</span></p>
    <h1 class="h1">${esc(s.h1)}</h1>
    <span class="gold-rule" aria-hidden="true"></span>
    <p class="prose-lg">${esc(s.intro)}</p>
    ${items ? `<h2 class="h3-serif">To be confirmed</h2><ul class="plain-list">${items}</ul>` : ''}
    ${links ? `<h2 class="h3-serif">Useful links</h2><ul class="plain-list">${links}</ul>` : ''}
    <p><a class="btn btn--secondary" href="/">Go back to the homepage</a></p>
  </div>
</section>`;
  return { title: `${s.h1} | ${site.brand}`, description: s.intro, body, noindex: true };
}
