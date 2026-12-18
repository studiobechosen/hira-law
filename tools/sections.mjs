import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'screenshots/r2';
import fs from 'node:fs'; fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: 'new' });
const sizes = [[1440, 900, 'd', 1], [375, 812, 'm', 2], [820, 1000, 't', 1]];
const secs = ['.hero', '#situations', '#services', '#promise', '#fees', '#how', '#promise-care', '#about', '#faq', '#enquiry', '.site-footer'];
const errors = [];
for (const [w, h, n, dpr] of sizes) {
  const p = await b.newPage();
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`${n} ${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`${n} pageerror: ${e.message}`));
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: w < 768, hasTouch: w < 768 });
  await p.goto(base + '/', { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  for (const s of secs) {
    const el = await p.$(s); if (!el) { errors.push('missing ' + s); continue; }
    await p.evaluate((sel) => { const e = document.querySelector(sel); e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -10); }, s);
    await new Promise((r) => setTimeout(r, 1500));
    const name = s.replace(/[^a-z-]/gi, '');
    if (n === 'd' && (s === '#promise-care')) {
      // sticky stacked cards: shoot viewport at several scroll steps
      for (let i = 0; i < 4; i++) { await p.evaluate((sel, i) => { const e = document.querySelector(sel); window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY + i * 500); }, s, i); await new Promise((r) => setTimeout(r, 500)); await p.screenshot({ path: `${out}/${n}-${name}-v${i}.png` }); }
    } else {
      await el.screenshot({ path: `${out}/${n}-${name}.png` });
    }
  }
  console.log(n, 'overflow', await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
  await p.close();
}
console.log(errors.length ? errors.join('\n') : 'no console errors');
await b.close();
