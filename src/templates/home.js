import { icon } from '../partials/icons.js';
import { swoosh, media, arrow } from '../partials/bits.js';

const topicOptions = [
  ['', 'Choose the closest'],
  ['family', 'Helping my partner or family join me in the UK'],
  ['ending', 'My visa is ending soon'],
  ['refused', 'My application was refused'],
  ['abroad', 'I am helping someone abroad'],
  ['unsure', 'Not sure'],
];

export default function home({ site, copy, esc, T }) {
  const c = copy;
  const h = c.hero;
  const phoneHero = site.phone
    ? `<a class="btn btn--secondary" href="tel:${esc(site.phone.replace(/\s/g, ''))}">${icon('i-phone')}Call us on ${esc(site.phone)}</a>`
    : '';
  const wa = site.whatsapp
    ? `<a class="btn btn--secondary" href="https://wa.me/${esc(site.whatsapp.replace(/\D/g, ''))}" rel="noopener">${icon('i-chat')}Message us on WhatsApp</a>`
    : '';
  const strip = [
    `<li>${icon('i-shield')}<span>${esc(h.strip_regulator)}</span></li>`,
    `<li><span>SRA number <a href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${esc(site.sra_number)}<span class="vh"> (opens the SRA register in a new tab)</span></a></span></li>`,
  ];
  if (site.languages && site.languages.length) {
    strip.push(`<li><span>We speak: ${site.languages.map((l) => `<span lang="${esc(l.code || 'en')}">${esc(l.name || l)}</span>`).join(', ')}</span></li>`);
  }
  const M = (file, o = {}) => media({ file, ...o });
  const situImg = { family: 'service-family.webp', ending: 'service-settlement.webp', refused: 'service-refusals.webp', abroad: 'helping-from-abroad.webp', unsure: 'contact-doorway.webp' };
  const cards = c.situations.cards.map((k) => `<li class="card" ${k.confirmed ? '' : 'data-unconfirmed'}>
      ${M(situImg[k.topic], { w: 1920, h: 1080, ratio: '4/3', cls: 'media--zoom' })}
      ${site.concept_notes && !k.confirmed ? '<p><span class="concept-tag">Concept: Arslan to confirm this service</span></p>' : ''}<h3 class="card-title"><a class="card-link" href="/#enquiry" data-topic="${esc(k.topic)}">${esc(k.title)}</a></h3>
      <p>${esc(k.text)}</p>
      <span class="card-more" aria-hidden="true">${esc(c.situations.link_label)} ${arrow()}</span>
    </li>`).join('');

  const tick = (t, i) => `<li>${icon(i)}<span>${esc(T(t))}</span></li>`;
  const feeTiles = c.fees.tiles.map((t) => {
    const todo = /to be added/i.test(t.h);
    return `<li class="fee-tile${todo ? ' fee-tile--todo' : ''}"><h3 class="fee-h">${esc(t.h)}</h3><p>${esc(t.text)}</p>${t.link_href ? `<p><a href="${esc(t.link_href)}" target="_blank" rel="noopener noreferrer">${esc(t.link_label)}<span class="vh"> (opens in new tab)</span></a></p>` : ''}</li>`;
  }).join('');
  const firstConv = site.first_conversation ? `<p class="fee-first">${esc(site.first_conversation)}</p>` : '';
  const steps = c.process.steps.map((s, i) => `<li class="step"><span class="step-n" aria-hidden="true">${i + 1}</span><h3>${esc(s.h)}</h3><p>${esc(T(s.text))}</p></li>`).join('');
  const care = c.care.points.map((p, i) => `<li><span class="care-n" aria-hidden="true">${i + 1}</span><span>${esc(T(p))}</span></li>`).join('');
  const faq = c.faq.items.map((f) => `<details class="faq-item"><summary><span class="faq-q">${esc(f.q)}</span><span class="faq-pm" aria-hidden="true"></span></summary><div class="faq-a"><p>${esc(f.a)}${f.link_href ? ` <a href="${esc(f.link_href)}">${esc(f.link_label)}</a>.` : ''}</p></div></details>`).join('');
  const unconfirmedTopics = ['family', 'ending', 'refused', 'abroad'];
  const options = topicOptions.map(([v, l]) => `<option value="${v}">${esc(l)}${site.concept_notes && unconfirmedTopics.includes(v) ? ' (concept: Arslan to confirm)' : ''}</option>`).join('');
  const e = c.enquiry;
  const ext = icon('i-ext');
  const regLink = `<a class="text-link" href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${esc(c.about.register_label)}<span class="vh"> (opens in new tab)</span> ${ext}</a>`;

  const heroCap = `<div class="media-cap"><strong>Check us yourself</strong>SRA number ${esc(site.sra_number)}. <a href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${esc(c.about.register_label)}<span class="vh"> (opens in new tab)</span></a></div>`;
  const portraitFile = c.about.portrait && c.about.portrait.src ? c.about.portrait.src.replace(/^\/img\//, '') : 'about-portrait.webp';

  const nameplate = `<div class="media-cap nameplate-cap" style="position:absolute"><strong>Your solicitor</strong><span class="nameplate-name" style="display:block;font-size:2rem;line-height:1.1">${esc(site.solicitor)}</span><span class="nameplate-role">Director, ${esc(site.brand)}</span></div>`;

  const body = `
<section class="hero" aria-labelledby="hero-h">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-text">
        <p class="eyebrow">${esc(h.eyebrow)}</p>
        <h1 id="hero-h">${esc(h.h1)}</h1>
        ${swoosh()}
        <p class="lead">${esc(h.sub)}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="/#enquiry">${esc(site.cta_label)}${arrow()}</a>
          <a class="btn btn--secondary" href="${esc(h.cta2_href)}">${esc(h.cta2_label)}</a>
          ${phoneHero}${wa}
        </div>
        <p class="hero-note">${esc(T(site.response_time ? `We reply within ${site.response_time} on working days. ` : '') + (site.first_conversation ? site.first_conversation + ' ' : '') + h.no_obligation)}</p>
      </div>
      <!-- IMAGE SLOT hero: public/img/home-hero.webp (16:9 source, cropped to 4:5 on desktop). Decorative, empty alt. -->
      ${M('home-hero.webp', { w: 1920, h: 1080, ratio: '4/3', cls: 'hero-media', eager: true, extra: heroCap })}
    </div>
    <ul class="trust-strip" aria-label="Regulation">${strip.join('')}</ul>
  </div>
</section>

<section class="section section--stone" id="situations" aria-labelledby="worry-h">
  <div class="container">
    <div class="editorial situ-intro">
      <p class="eyebrow">Where you are</p>
      <div class="reveal">
        <h2 id="worry-h" class="statement">${esc(c.worry.h2)}</h2>
        <p class="prose-lg">${esc(c.worry.body)}</p>
      </div>
    </div>
    <div class="situ-head reveal">
      <h2 id="situ-h">${esc(c.situations.h2)}</h2>
      ${swoosh()}
    </div>
    <ul class="situ-grid reveal-group">${cards}</ul>
  </div>
</section>

<section class="section" id="promise" aria-labelledby="promise-h">
  <div class="container">
    <div class="editorial">
      <p class="eyebrow">Our promise</p>
      <div class="reveal">
        <h2 id="promise-h">${esc(c.promise.h2)}</h2>
        <div class="promise-grid">
          <div class="promise-col promise-col--no">
            <h3 class="col-title">${esc(c.promise.cannot_h)}</h3>
            <ul class="tick-list tick-list--no">${c.promise.cannot.map((t) => tick(t, 'i-x')).join('')}</ul>
          </div>
          <div class="promise-col promise-col--yes">
            <h3 class="col-title">${esc(c.promise.do_h)}</h3>
            <ul class="tick-list">${c.promise.do.map((t) => tick(t, 'i-check')).join('')}</ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--stone" id="fees" aria-labelledby="fees-h">
  <div class="container">
    <div class="split">
      <div class="split-media reveal">${M('fees-notebook.webp', { w: 1200, h: 900, ratio: '4/5', cls: 'media--zoom' })}</div>
      <div class="split-text">
        <p class="eyebrow">Fees</p>
        <h2 id="fees-h" class="reveal">${esc(c.fees.h2)}</h2>
        <p class="prose-lg reveal">${esc(c.fees.body)}</p>
        ${firstConv}
        <ul class="fee-list reveal-group">${feeTiles}</ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="how" aria-labelledby="how-h">
  <div class="container">
    <div class="split split--flip">
      <div class="split-media reveal">${M('how-it-works-folder.webp', { w: 1200, h: 900, ratio: '4/5', cls: 'media--zoom' })}</div>
      <div class="split-text">
        <p class="eyebrow">How we work</p>
        <h2 id="how-h" class="reveal">${esc(c.process.h2)}</h2>
        <ol class="steps reveal-group">${steps}</ol>
      </div>
    </div>
  </div>
</section>

<section class="section section--charcoal" id="promise-care" aria-labelledby="care-h">
  <div class="band-media" aria-hidden="true">${M('home-route-line.webp', { w: 1920, h: 1080, ratio: 'auto' })}</div>
  <div class="container">
    <div class="editorial">
      <p class="eyebrow eyebrow--light">Client care</p>
      <div>
        <h2 id="care-h" class="reveal">${esc(c.care.h2)}</h2>
        <ol class="care-list reveal-group">${care}</ol>
        <p class="care-cta"><a class="btn btn--light" href="/#enquiry">${esc(site.cta_label)}${arrow()}</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section section--stone" id="about" aria-labelledby="about-h">
  <div class="container">
    <div class="split">
      <div class="split-media reveal">
        <!-- IMAGE SLOT portrait: public/img/about-portrait.webp, 4:5. Real photo of Arslan only, with permission. Never a stock or AI face. -->
        ${M(portraitFile, { w: 800, h: 1000, ratio: '4/5', extra: nameplate })}
      </div>
      <div class="split-text about-text">
        <p class="eyebrow">Your solicitor</p>
        <h2 id="about-h" class="reveal">${esc(c.about.h2)}</h2>
        <div class="reveal"><p class="prose-lg">${esc(c.about.body1)}</p><p>${esc(c.about.body2)}</p></div>
        <p>${regLink}</p>
        <div class="note">
          <h3>${esc(c.about.new_h)}</h3>
          <p>${esc(T(c.about.new_body))}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="container">
    <div class="editorial">
      <div class="faq-aside">
        <p class="eyebrow">FAQ</p>
      </div>
      <div>
        <h2 id="faq-h" class="reveal" style="margin-bottom:var(--s7)">${esc(c.faq.h2)}</h2>
        <div class="faq reveal">${faq}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--stone section--enquiry" id="enquiry" aria-labelledby="enq-h">
  <div class="container enquiry-grid">
    <div class="enquiry-intro">
      <p class="eyebrow">Enquire</p>
      <h2 id="enq-h">${esc(e.h2)}</h2>
      ${swoosh()}
      <p class="prose-lg">${esc(T(e.body))}</p>
      <p>${esc(e.deadline_line)}</p>
      <div class="note note--privacy">
        <h3>${esc(c.privacy.h2)}</h3>
        <p>${esc(c.privacy.body)}</p>
        <p><a href="/privacy/">${esc(c.privacy.link_label)}</a></p>
      </div>
    </div>
    <div class="form-card">
      <form id="enquiry-form" class="form" method="post" action="/thank-you/" novalidate>
        <div id="error-summary" class="error-summary" role="alert" tabindex="-1" hidden>
          <p class="error-summary-h">${icon('i-alert')}<strong>Please check these before we send your message</strong></p>
          <ul></ul>
        </div>
        <div class="field">
          <label for="f-name">Your full name <span class="req">(required)</span></label>
          <p class="help" id="f-name-h">As on your passport, if you can.</p>
          <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-h" data-error="Please tell us your name.">
        </div>
        <div class="field">
          <label for="f-email">Your email <span class="req">(required)</span></label>
          <p class="help" id="f-email-h">We reply here unless you ask otherwise.</p>
          <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-email-h" data-error="Please add your email so we can reply." data-error-type="That email does not look right. Please check it.">
        </div>
        <div class="field">
          <label for="f-phone">Phone or WhatsApp <span class="opt">(optional)</span></label>
          <p class="help" id="f-phone-h">Only if you want us to call or message you.</p>
          <input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" aria-describedby="f-phone-h">
        </div>
        <div class="field">
          <label for="f-topic">What do you need help with? <span class="req">(required)</span></label>
          <p class="help" id="f-topic-h">Choose the closest. &ldquo;Not sure&rdquo; is fine.</p>
          <select id="f-topic" name="topic" required aria-describedby="f-topic-h" data-error="Please choose the closest option. &ldquo;Not sure&rdquo; is fine.">${options}</select>
        </div>
        <div class="field">
          <label for="f-date">Is there a date that matters? <span class="opt">(optional)</span></label>
          <p class="help" id="f-date-h">For example a visa end date or a decision letter date.</p>
          <input id="f-date" name="date" type="date" aria-describedby="f-date-h">
          <label class="check check--inline" for="f-nodate"><input id="f-nodate" name="no_deadline" type="checkbox"><span>No deadline, or I do not know</span></label>
        </div>
        <div class="field">
          <label for="f-msg">Tell us briefly what is happening <span class="req">(required)</span></label>
          <p class="help" id="f-msg-h">A few lines is enough. Please do not include passport or ID numbers.</p>
          <textarea id="f-msg" name="message" rows="5" maxlength="1500" required aria-describedby="f-msg-h" data-error="Please tell us a little about what is happening."></textarea>
        </div>
        <div class="field">
          <label for="f-time">Best time to contact you <span class="opt">(optional)</span></label>
          <select id="f-time" name="contact_time">
            <option value="any">Any time</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option>
          </select>
        </div>
        <div class="hp" aria-hidden="true"><label for="f-web">Leave this field empty</label><input id="f-web" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <div class="field field--consent">
          <label class="check" for="f-consent"><input id="f-consent" name="consent" type="checkbox" required data-error="Please tick the box so we can use your details to reply." aria-describedby="f-consent-h"><span>I have read the <a href="/privacy/">privacy notice</a> and I am happy for ${esc(site.brand)} to use my details to reply to my enquiry.</span></label>
          <p class="help" id="f-consent-h">${esc(e.consent)}</p>
        </div>
        <button class="btn btn--primary btn--block" type="submit" id="submit-btn" data-label="${esc(site.form_submit_label)}">${esc(site.form_submit_label)}</button>
        <p class="form-aside">${esc(T(site.response_time ? `We reply within ${site.response_time} on working days. ` : '') + e.beside_button)}</p>
        <p class="concept-note">${icon('i-alert')}<span>${esc(e.concept_note)}</span></p>
        <noscript><p class="concept-note">This form needs JavaScript. It is a concept and sends nothing yet.</p></noscript>
      </form>
    </div>
  </div>
</section>`;

  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${site.site_url}/#legalservice`,
    name: site.brand,
    legalName: site.firm_name,
    url: `${site.site_url}/`,
    description: 'Immigration solicitors in Stourbridge, West Midlands. Authorised and regulated by the Solicitors Regulation Authority.',
    logo: `${site.site_url}/img/logo-960.png`,
    image: `${site.site_url}/og-image.png`,
    areaServed: { '@type': 'AdministrativeArea', name: 'West Midlands' },
    identifier: { '@type': 'PropertyValue', propertyID: 'SRA number', value: site.sra_number },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
  };
  return { title: c.title, description: c.description, body, jsonld, bodyClass: 'home' };
}
