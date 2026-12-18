import puppeteer from 'puppeteer-core';
import fs from 'fs';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: 'new' });
const p = await b.newPage();
async function icon(svgFile, px, out, pad = 0) {
  const svg = fs.readFileSync(svgFile, 'utf8');
  await p.setViewport({ width: px, height: px });
  await p.setContent(`<body style="margin:0;background:transparent"><div style="width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center"><div style="width:${px - 2 * pad}px;height:${px - 2 * pad}px">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div></div>`);
  await p.screenshot({ path: out, omitBackground: true });
}
await icon('public/icon.svg', 48, 'tools/i48.png');
await icon('public/icon.svg', 32, 'tools/i32.png');
await icon('tools/icon-nounderline.svg', 16, 'tools/i16.png');
await icon('tools/icon-flat.svg', 180, 'public/apple-touch-icon.png');
await icon('public/icon.svg', 192, 'public/icon-192.png');
await icon('public/icon.svg', 512, 'public/icon-512.png');
await icon('tools/icon-flat.svg', 512, 'public/maskable-512.png', 51);
// maskable: fill the padding with charcoal
// OG image
const logo = fs.readFileSync('public/img/logo-960.png').toString('base64');
const font = fs.readFileSync('public/fonts/cormorant-garamond-latin-600-normal.woff2').toString('base64');
const inter = fs.readFileSync('public/fonts/inter-latin-400-normal.woff2').toString('base64');
await p.setViewport({ width: 1200, height: 630 });
await p.setContent(`<style>
@font-face{font-family:C;src:url(data:font/woff2;base64,${font});font-weight:600}
@font-face{font-family:I;src:url(data:font/woff2;base64,${inter});font-weight:400}
body{margin:0;width:1200px;height:630px;background:#FAF7F0;position:relative;overflow:hidden;font-family:I}
.t{position:absolute;left:96px;top:150px;width:560px}
img{width:560px;display:block}
.rule{width:96px;height:4px;background:#9E7102;margin:30px 0 24px}
h1{font:600 52px/1.1 C;color:#1F2022;margin:0}
p{font-size:24px;color:#1F2022;margin:18px 0 0;line-height:1.4}
.blk{position:absolute;right:0;top:0;bottom:0;width:300px;background:#F1E6C8}
</style><div class="blk"></div><div class="t"><img src="data:image/png;base64,${logo}"><div class="rule"></div><h1>Solicitors in Stourbridge</h1><p>Authorised and regulated by the Solicitors Regulation Authority. SRA number 8017819.</p></div>`);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og-image.png' });
await b.close();
