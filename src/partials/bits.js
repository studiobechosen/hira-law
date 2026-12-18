import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from './icons.js';

const imgDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'img');

// Signature swoosh: an original curve (not the logo). Single stroked path that draws itself once on scroll.
export const swoosh = (cls = '') => `<svg class="swoosh ${cls}" viewBox="0 0 400 44" aria-hidden="true" focusable="false" role="presentation"><path pathLength="1" d="M2 31C70 41 170 44 270 28C320 20 362 12 398 7"/></svg>`;

// Image slot. Always renders an intentional warm panel (stone gradient, paper texture, static swoosh).
// If public/img/<file> exists at build time, the real image sits on top. Drop files in, rebuild, done.
export function media({ file, mobile = '', w = 1920, h = 1080, ratio = '4/3', cls = '', eager = false, alt = '', extra = '' }) {
  const has = file && fs.existsSync(path.join(imgDir, file));
  const img = has
    ? `<picture>${mobile && fs.existsSync(path.join(imgDir, mobile)) ? `<source media="(max-width:767px)" srcset="/img/${mobile}">` : ''}<img src="/img/${file}" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}></picture>`
    : '';
  return `<div class="media ${cls}" style="--ratio:${ratio}" data-slot="${file || ''}"><div class="media-ph" aria-hidden="true">${swoosh('swoosh--static')}</div>${img}${extra}</div>`;
}

export const arrow = () => icon('i-arrow', 'icon--arrow');
