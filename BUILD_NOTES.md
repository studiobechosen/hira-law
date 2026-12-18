# Hira Law: homepage concept build notes

## What was built
Static site (HTML, CSS, vanilla JS) built by `node build.js` into `dist/`. Pages: home, thank-you, four clearly marked placeholder pages (complaints, privacy, regulatory, accessibility), 404. Also robots.txt (disallow all), empty sitemap (while `indexable` is false), web manifest, favicon set, OG image, JSON-LD (LegalService, no address, no ratings).
Run: `npm install` (dev tools only), `node build.js`, `node tools/serve.mjs` then open http://localhost:4173.

## Sign-off decisions applied
1. Hero Option 5 (eyebrow, H1 and sub exactly as the copy deck).
2. Phone, email, WhatsApp are empty in `content/site.json`, so every related button, link and the "We speak" strip are hidden. The Enquire button and form stay. Sticky mobile bar shows only "Enquire".
3. "Hira Law is a new firm" kept (hero sub and About block).

## Where to edit
- `content/site.json`: firm facts, CTA label, phone, email, WhatsApp, address, hours, languages, response time, update interval. Fill a field and its UI appears; nothing else to change.
- `content/pages/home.json`: all homepage copy. `{{reply}}`, `{{update}}` fill from site.json.
- `content/services.json`: service flags (all false).
- `content/pages/*.json`: placeholder page text.
- `src/styles/tokens.css`: design tokens (from design_system.json). `src/partials/layout.js`: shared header, footer, sticky bar.
- Set `"indexable": true` in site.json only at launch (this also changes robots.txt, sitemap and headers).

## Decisions and deviations
- Fonts: self-hosted WOFF2 from @fontsource (Cormorant Garamond 600; Inter 400 and 600), latin subset, swap. Inter 500 and Cormorant 700 dropped to save weight. About 71 KB.
- Logo: the supplied file already has a real transparent background (no white keying needed). Original is untouched in `originals/logo_original.png`. Web copies only trim empty margin and downscale (`tools/make_logo.py`). Footer shows it on an ivory plate.
- Swoosh divider is an original CSS/SVG curve inspired by the logo flourish. It is not the logo and is not claimed to be.
- Favicon: proposal only (gold H in Cormorant on charcoal, ordinary type, no logo parts). Needs Arslan's approval. OG image says "Solicitors in Stourbridge" per the design system until services are confirmed.
- Images: none exist. Documented slots: hero 4:3 1200x900 and portrait 4:5 800x1000 (set `image.src` in home.json; build emits width/height). Until then CSS/SVG atmosphere (regulation card, gold-tint block, paper texture).
- Form: 7 fields (4 required), autocomplete, honeypot, unticked required consent, error summary plus inline errors, no file upload. Concept only: it sends nothing, then goes to /thank-you/ which states this. The "enquiring for someone else" tick from the deck was left out to keep to 7 fields.
- Topic options are situations (not services) because no service is confirmed.
- Reply time, update interval and first-conversation lines are omitted while empty (e.g. "reply on working days"). Deck placeholders are not shown.
- Situation cards all link to the form (no service pages). Cards B-D use text from the deck that implies refusals/abroad work; flagged `"confirmed": false` in home.json. Confirm with Arslan or remove.
- Cookies: none set, no analytics, so no banner.
- Footer: registered office shows a visible `data-placeholder` ("to be confirmed"). Company number 17513528 (A3: verified from search listing only). SRA badge, VAT, PI details not shown until supplied.
- Fees "gov.uk" link points to the general gov.uk visas and immigration section, no figures quoted.

## Test results (local, headless Chrome 158)
Lighthouse mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 69. The SEO drop is only "page is blocked from indexing", which is intended on the preview (would be 100 when indexable). LCP 0.9 s, CLS 0, TBT 30 ms, 159 KiB transferred. No console errors. No horizontal overflow at 375, 768, 1440. Form validation and redirect tested. Not done: real-device and screen reader tests, Lighthouse CI.
Screenshots: `screenshots/` (full page and fold at 375, 768, 1440; menu open; form errors).

## Known issues and to-do
- All placeholders in the client checklist remain (phone, email, WhatsApp, address, hours, languages, fees, response time, bio, photo, complaints and privacy text).
- Pre-launch: re-check SRA register entry; Arslan approves all wording; real form service; sitemap and analytics in Phase 5.
- Nav links are same-page anchors until the Services, Fees, About pages exist.

## Phase 2 redesign (A14b): Framer "Legalis" patterns, Hira palette
Changed: tokens, base, components, sections CSS rewritten; home template restructured; bits.js (image slots); site.js (stagger, swoosh); Cormorant now weight 500 (self-hosted).
Image slots: `media()` in `src/partials/bits.js` always renders a warm stone panel (paper texture, static swoosh); if `public/img/<file>` exists at build time the real `<picture><img>` sits on top (width/height set, lazy except hero). Files expected: home-hero, service-family, service-settlement, service-refusals, helping-from-abroad, contact-doorway, fees-notebook, how-it-works-folder, home-route-line (care band background), about-portrait.webp (real photo of Arslan only). Drop files in `public/img/` and run `node build.js`. None exist yet, so all slots show panels.
ADOPTED: ivory/stone bands; 1320 container, 90/64px rhythm; type scale (sizes nudged up for Cormorant), tight tracking; gold-deep eyebrows 0.08em; eyebrow-left/statement-right; 50/50 splits mirrored (fees left, how right, about left); 3-col card grid with image, serif title, blurb; sticky hairline blurred header; 56px 2px-radius buttons with nudging arrow; 4px radius, no shadows; +5% clipped image zoom; reveal 700ms/24px/80ms stagger, reduced motion and no-JS safe.
ADAPTED: charcoal #303030 overlay band used for the client-care promise (with optional route-line image); focus ring 3px gold-deep; cards become hairline lists where a card was not needed; FAQ as serif accordion with plus/minus.
ADDED: swoosh draws once (stroke-dashoffset).
SKIPPED: navy/blue, Poppins, photos, copy, carousel, theme toggle, stats, marquee.
Tests: axe 0 violations at 375/768/1440; Lighthouse mobile 100/100/100/69 (SEO only noindex), LCP 0.9 s, 162 KiB; no overflow. `tools/axe.mjs` added. Contrast pairs: gold-light on charcoal 4.98 (large numerals), ivory on charcoal 12.34, gold-deep on stone 5.38, on gold-tint 5.19.
