#!/usr/bin/env node
// Hira Law static build. No framework: templates are plain JS functions returning HTML strings.
// Usage: node build.js        -> writes ./dist
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const dist = path.join(root, 'dist');

const site = json('content/site.json');
const services = json('content/services.json');

// ---- helpers shared with templates -----------------------------------------
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Fill {{reply}}, {{update}} etc. in content strings. Empty site facts collapse cleanly.
function tokens() {
  const reply = site.response_time ? `within ${site.response_time} on working days` : 'on working days';
  return {
    reply,
    replyCap: site.response_time ? `We reply within ${site.response_time} on working days. ` : '',
    update: site.update_interval ? ` at least every ${site.update_interval}` : '',
    updateC: site.update_interval ? `, at least every ${site.update_interval}` : '',
    since: site.regulated_since,
  };
}
const T = (s) => {
  const t = tokens();
  return String(s).replace(/\{\{(\w+)\}\}/g, (_, k) => t[k] ?? '').replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1');
};
const enabledServices = Object.entries(services).filter(([k, v]) => !k.startsWith('_') && v === true).map(([k]) => k);

// ---- assets: hash CSS and JS so they can be cached for a year -------------
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });

function minCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').replace(/: /g, ':').trim();
}
function emit(name, content, ext) {
  const h = crypto.createHash('md5').update(content).digest('hex').slice(0, 8);
  const file = `${name}.${h}.${ext}`;
  fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'assets', file), content);
  return `/assets/${file}`;
}
const cssFiles = ['tokens', 'base', 'components', 'sections', 'ui'].map((f) => read(`src/styles/${f}.css`)).join('\n');
const assets = {
  css: emit('site', minCss(cssFiles), 'css'),
  js: emit('site', read('src/js/vendor/lenis.min.js') + '\n' + read('src/js/site.js').replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*\n/g, '\n'), 'js'),
};

const ctx = { site, services, enabledServices, assets, esc, T };
const { layout } = await import('./src/partials/layout.js');
const pages = [];
async function page(url, mod, extra = {}) {
  const m = await import(`./src/templates/${mod}.js`);
  const out = m.default({ ...ctx, ...extra });
  const html = layout({ ...ctx, url, ...out });
  const dir = url === '/' ? dist : path.join(dist, url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, url === '/404.html' ? '' : 'index.html'), html);
  pages.push({ url, noindex: out.noindex !== false });
}

await page('/', 'home', { copy: json('content/pages/home.json') });
await page('/thank-you/', 'thankyou');
for (const s of ['complaints', 'privacy', 'regulatory', 'accessibility']) {
  await page(`/${s}/`, 'stub', { stub: json(`content/pages/${s}.json`) });
}
// 404 must be a flat file for Vercel
{
  const m = await import('./src/templates/notfound.js');
  const out = m.default(ctx);
  fs.writeFileSync(path.join(dist, '404.html'), layout({ ...ctx, url: '/404.html', ...out }));
}

// robots.txt and sitemap.xml: while site.indexable is false, everything is disallowed and the sitemap is empty.
fs.writeFileSync(path.join(dist, 'robots.txt'), site.indexable
  ? `User-agent: *\nAllow: /\nSitemap: ${site.site_url}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`);
const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.site_url}${p.url}</loc></url>`).join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'site.webmanifest'), JSON.stringify({
  name: site.brand, short_name: site.brand, display: 'browser', start_url: '/', theme_color: '#FAF7F0', background_color: '#FAF7F0',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
}));
fs.writeFileSync(path.join(dist, 'vercel.json'), JSON.stringify({
  cleanUrls: false, trailingSlash: true,
  headers: [
    { source: '/(.*)', headers: [
      { key: 'X-Robots-Tag', value: site.indexable ? 'all' : 'noindex, nofollow' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' } ] },
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/fonts/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ],
}, null, 2));
console.log(`Built ${pages.length + 1} pages -> dist (enabled services: ${enabledServices.length})`);
