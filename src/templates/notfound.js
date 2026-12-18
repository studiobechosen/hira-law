import { swoosh } from '../partials/bits.js';
export default function notfound({ site, esc }) {
  const body = `
<section class="section page-hero">
  <div class="container container--narrow">
    <h1 class="h1">We cannot find that page.</h1>
    ${swoosh('swoosh--hero')}
    <p class="prose-lg">It may have moved, or the address may have a typing mistake. That is our fault, not yours. Here are some places that may help.</p>
    <ul class="link-list">
      <li><a href="/">Go to the homepage</a></li>
      <li><a href="/#situations">Our services</a></li>
      <li><a href="/#fees">Our fees</a></li>
      <li><a href="/#enquiry">Contact us</a></li>
    </ul>
    ${site.phone ? `<p>If you need help now, call <a href="tel:${esc(site.phone.replace(/\s/g, ''))}">${esc(site.phone)}</a>. We are here.${site.opening_hours ? ' ' + esc(site.opening_hours) : ''}</p>` : ''}
  </div>
</section>`;
  return { title: 'Page not found | Hira Law', description: 'We cannot find that page.', body, noindex: true };
}
