import { sprite, icon } from './icons.js';

const waLink = (n) => `https://wa.me/${String(n).replace(/\D/g, '')}`;

export function header({ site, esc }) {
  const nav = site.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('');
  const phone = site.phone ? `<a class="header-phone" href="tel:${esc(site.phone.replace(/\s/g, ''))}">${icon('i-phone')}<span>${esc(site.phone)}</span></a>` : '';
  const dot = '<span class="btn-dot" aria-hidden="true"></span>';
  return `<header class="site-header" id="top">
  <div class="container">
    <div class="nav-card">
      <a class="brand" href="/" aria-label="${esc(site.brand)}, home"><img src="/img/logo-480.webp" srcset="/img/logo-480.webp 480w, /img/logo-960.webp 960w" sizes="(min-width:768px) 168px, 140px" width="480" height="103" alt="${esc(site.brand)}" fetchpriority="high"></a>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul>${nav}<li class="nav-cta"><a class="btn btn--dark" href="/#enquiry">${esc(site.cta_label)}${dot}</a></li></ul>
      </nav>
      <div class="header-actions">${phone}<a class="btn btn--dark btn--sm" href="/#enquiry">${esc(site.cta_label)}${dot}</a></div>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">${icon('i-menu', 'menu-open')}${icon('i-close', 'menu-close')}<span class="vh">Menu</span></button>
    </div>
  </div>
</header>`;
}

export function stickyBar({ site, esc }) {
  const items = [];
  if (site.phone) items.push(`<a class="bar-btn" href="tel:${esc(site.phone.replace(/\s/g, ''))}">${icon('i-phone')}<span>Call</span></a>`);
  if (site.whatsapp) items.push(`<a class="bar-btn" href="${esc(waLink(site.whatsapp))}" rel="noopener">${icon('i-chat')}<span>WhatsApp</span></a>`);
  items.push(`<a class="bar-btn bar-btn--main" href="/#enquiry">${icon('i-pen')}<span>${esc(site.bar_label)}</span></a>`);
  return `<nav class="sticky-bar" aria-label="Quick contact" data-count="${items.length}">${items.join('')}</nav>`;
}

export function footer({ site, esc }) {
  const reg = site.address
    ? `<p>Registered office: ${esc(site.address)}</p>`
    : (site.concept_notes ? `<p>Registered office: <span data-placeholder title="To be confirmed with Arslan before launch">to be confirmed</span></p>` : '');
  const contact = [];
  if (site.phone) contact.push(`<li><a href="tel:${esc(site.phone.replace(/\s/g, ''))}">${esc(site.phone)}</a></li>`);
  if (site.email) contact.push(`<li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>`);
  if (site.whatsapp) contact.push(`<li><a href="${esc(waLink(site.whatsapp))}" rel="noopener">WhatsApp</a></li>`);
  if (site.opening_hours) contact.push(`<li>${esc(site.opening_hours)}</li>`);
  contact.push(`<li><a href="/#enquiry">Send an enquiry</a></li>`);
  const vat = site.vat_number ? `<p>VAT number: ${esc(site.vat_number)}</p>` : '';
  const pi = site.pi_insurer ? `<p>${esc(site.pi_insurer)}</p>` : '';
  const dot = '<span class="btn-dot" aria-hidden="true"></span>';
  const explore = site.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="footer-logo" href="/" aria-label="${esc(site.brand)}, home"><img src="/img/logo-960.webp" width="960" height="206" loading="lazy" alt="${esc(site.brand)}"></a>
        <p class="footer-statement">Immigration solicitors in ${esc(site.locality)}, authorised and regulated by the Solicitors Regulation Authority.</p>
        <p><a class="btn btn--dark" href="/#enquiry">${esc(site.cta_label)}${dot}</a></p>
      </div>
      <div>
        <h2 class="footer-h">Explore</h2>
        <ul class="footer-links">${explore}</ul>
      </div>
      <div>
        <h2 class="footer-h">Firm information</h2>
        <ul class="footer-links">
          <li><a href="/#fees">Fees</a></li>
          <li><a href="/complaints/">Complaints procedure</a></li>
          <li><a href="${esc(site.legal_ombudsman_url)}" target="_blank" rel="noopener noreferrer">Legal Ombudsman<span class="vh"> (opens in new tab)</span></a></li>
          <li><a href="/privacy/">Privacy and cookies</a></li>
          <li><a href="/regulatory/">Terms and regulatory information</a></li>
          <li><a href="/accessibility/">Accessibility</a></li>
          <li><a href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">SRA register entry<span class="vh"> (opens in new tab)</span></a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-h">Contact</h2>
        <ul class="footer-links">${contact.join('')}</ul>
      </div>
    </div>
    <div class="footer-compliance">
      <p><strong>${esc(site.firm_name)}</strong> is authorised and regulated by the Solicitors Regulation Authority. SRA number <a href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${esc(site.sra_number)}<span class="vh"> (opens the SRA register in a new tab)</span></a>.</p>
      <p>Company number ${esc(site.company_number)}.</p>
      ${reg}${vat}${pi}
      <p>General information on this site is not legal advice.</p>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} ${esc(site.firm_name)}</p>
      <p><a href="${esc(site.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(site.credit.text)}<span class="vh"> (opens in new tab)</span></a></p>
    </div>
    <p class="footer-mark" aria-hidden="true"><span class="footer-mark-t"></span></p>
  </div>
</footer>`;
}

export function layout(ctx) {
  const { site, esc, url, title, description, body, jsonld, assets, ogTitle, noindex = true, bodyClass = '' } = ctx;
  const robots = site.indexable && !noindex ? 'index, follow' : 'noindex, nofollow';
  const canonical = `${site.site_url}${url === '/404.html' ? '/' : url}`;
  const ogImage = `${site.site_url}/og-image.png`;
  return `<!doctype html>
<html lang="en-GB" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.className="js"</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#FAF7F0">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_GB">
<meta property="og:site_name" content="${esc(site.brand)}">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Hira Law logo with the line: Solicitors in Stourbridge">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/albert-sans-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Skip to main content</a>
${sprite}
${header(ctx)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx)}
${stickyBar(ctx)}
<script src="${assets.js}" defer></script>
</body>
</html>
`;
}
