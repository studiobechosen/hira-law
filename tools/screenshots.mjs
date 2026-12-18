import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:4173';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: 'new' });
const sizes = [[375, 812, 'mobile-375', 2], [768, 1024, 'tablet-768', 2], [1440, 900, 'desktop-1440', 1]];
const errors = [];
for (const [w, h, name, dpr] of sizes) {
  const p = await b.newPage();
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`${name} ${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`${name} pageerror: ${e.message}`));
  await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: w < 768, hasTouch: w < 768 });
  await p.goto(base + '/', { waitUntil: 'networkidle0' });
  await p.evaluate(async () => { document.documentElement.style.scrollBehavior='auto'; for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 1200)); });
  await p.screenshot({ path: `screenshots/home-${name}-full.png`, fullPage: true });
  await p.screenshot({ path: `screenshots/home-${name}-fold.png` });
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, 'horizontal overflow px:', overflow);
  if (w < 960) {
    await p.click('.menu-btn'); await new Promise((r) => setTimeout(r, 400));
    await p.screenshot({ path: `screenshots/home-${name}-menu-open.png` });
  }
  await p.close();
}
console.log(errors.length ? errors.join('\n') : 'no console errors or warnings');
await b.close();
