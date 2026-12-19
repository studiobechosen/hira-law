import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from '../partials/icons.js';
const imgDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'img');
import { swoosh, media, arrow } from '../partials/bits.js';

const topicOptions = [
  ['', 'Choose the closest'],
  ['family', 'Helping my partner or family join me in the UK'],
  ['ending', 'My visa is ending soon'],
  ['refused', 'My application was refused'],
  ['abroad', 'I am helping someone abroad'],
  ['unsure', 'Not sure'],
];

// Round button with a dot, the shared button pattern (original code, Hira colours)
const dot = () => '<span class="btn-dot" aria-hidden="true"></span>';
const pill = (t, cls = '') => `<p class="pill ${cls}"><span class="pill-dot" aria-hidden="true"></span>${t}</p>`;

export default function home({ site, copy, esc, T }) {
  const c = copy;
  const h = c.hero;
  const M = (file, o = {}) => media({ file, ...o });
  const phoneHero = site.phone
    ? `<a class="btn btn--glass" href="tel:${esc(site.phone.replace(/\s/g, ''))}">Call us on ${esc(site.phone)}${dot()}</a>`
    : '';
  const wa = site.whatsapp
    ? `<a class="btn btn--glass" href="https://wa.me/${esc(site.whatsapp.replace(/\D/g, ''))}" rel="noopener">Message us on WhatsApp${dot()}</a>`
    : '';
  const sraLink = (label) => `<a href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${label}<span class="vh"> (opens the SRA register in a new tab)</span></a>`;
  const languages = site.languages && site.languages.length
    ? `<li class="chip">We speak: ${site.languages.map((l) => `<span lang="${esc(l.code || 'en')}">${esc(l.name || l)}</span>`).join(', ')}</li>`
    : '';
  const ext = icon('i-ext');
  const regLink = `<a class="btn btn--outline" href="${esc(site.sra_register_url)}" target="_blank" rel="noopener noreferrer">${esc(c.about.register_label)}<span class="vh"> (opens in new tab)</span>${dot()}</a>`;
  const fm = (n) => String(n).padStart(2, '0');

  // services (situations)
  const situIcon = { family: 'i-people', ending: 'i-calendar', refused: 'i-letter', abroad: 'i-globe', unsure: 'i-compass' };
  const cards = c.situations.cards.map((k) => `<li class="svc" ${k.confirmed ? '' : 'data-unconfirmed'}>
      <span class="svc-icon" aria-hidden="true">${icon(k.icon || situIcon[k.topic])}</span>
      ${site.concept_notes && !k.confirmed ? '<p><span class="concept-tag">Concept: Arslan to confirm this service</span></p>' : ''}
      <h3 class="svc-title"><a class="svc-link" href="/#enquiry" data-topic="${esc(k.topic)}">${esc(k.title)}</a></h3>
      <p class="svc-text">${esc(k.text)}</p>
      <span class="svc-more" aria-hidden="true">${esc(c.situations.link_label)}${dot()}</span>
    </li>`).join('');

  // promise: what we do (numbered list) and what we cannot (dark card)
  const cannot = c.promise.cannot.map((t) => `<li>${icon('i-x')}<span>${esc(T(t))}</span></li>`).join('');
  const doLabels = ['Plain advice', 'Fee in writing', 'Replies', 'Kept informed'];
  const doRows = c.promise.do.map((t, i) => `<li>
        <span class="do-n" aria-hidden="true">${fm(i + 1)}</span>
        <div><p class="do-k">${esc(doLabels[i] || '')}</p><p class="do-t">${esc(T(t))}</p></div>
        <span class="do-ok" aria-hidden="true">${icon('i-check')}</span>
      </li>`).join('');

  // fees
  const feeCardMeta = [
    { tag: '(Our fee)', foot: 'Quoted in writing first', cls: '' },
    { tag: '(Set by the Home Office)', foot: 'Listed for you, with links', cls: 'fcard--dark' },
    { tag: '(If they apply)', foot: 'Explained early', cls: '' },
  ];
  const feeTiles = c.fees.tiles.filter((t) => !/to be added/i.test(t.h));
  const feeTodo = c.fees.tiles.find((t) => /to be added/i.test(t.h));
  const feeCards = feeTiles.slice(0, 3).map((t, i) => `<li class="fcard ${feeCardMeta[i].cls}">
      <p class="label">${esc(feeCardMeta[i].tag)}</p>
      <h3 class="fcard-h">${esc(t.h)}</h3>
      <p class="fcard-text">${esc(t.text)}</p>
      ${t.link_href ? `<p class="fcard-link"><a href="${esc(t.link_href)}" target="_blank" rel="noopener noreferrer">${esc(t.link_label)}<span class="vh"> (opens in new tab)</span></a></p>` : ''}
      <p class="fcard-foot">${esc(feeCardMeta[i].foot)}</p>
    </li>`).join('');
  const firstConv = site.first_conversation ? `<p class="fee-first">${esc(site.first_conversation)}</p>` : '';

  // process ruler
  const steps = c.process.steps;
  const ticks = Array.from({ length: 61 }, (_, i) => `<i class="${i % 20 === 0 ? 'mj' : ''}" style="left:${(i / 60) * 100}%"></i>`).join('');
  const stops = steps.map((s, i) => `<span class="scale-stop${i === steps.length - 1 ? ' end' : ''}" style="left:${(i / (steps.length - 1)) * 100}%">Step ${i + 1}</span>`).join('');
  const stepList = steps.map((s, i) => `<li class="scale-step is-on"><span class="scale-day">Step ${i + 1}</span><h3>${esc(s.h)}</h3><p>${esc(T(s.text))}</p></li>`).join('');

  // client care promise (stacked cards with tabs)
  const careMeta = [
    { tab: 'Replies', img: 'thank-you-envelope.webp', box: 'A real person reads every enquiry.' },
    { tab: 'Fees in writing', img: 'fees-notebook.webp', box: 'No costs added without asking you first.' },
    { tab: 'Plain English', img: 'faq-notebook.webp', box: 'Honest about difficult cases. No promised result.' },
    { tab: 'Kept updated', img: 'service-citizenship.webp', box: 'You will know when you will next hear from us.' },
    { tab: 'Your details', img: 'how-it-works-folder.webp', box: 'You can always go to the Legal Ombudsman.' },
  ];
  const careTabs = c.care.points.map((p, i) => `<li><a class="ctab${i === 0 ? ' is-active' : ''}" href="#care-${i + 1}" data-care="${i + 1}"><span class="ctab-n" aria-hidden="true">${fm(i + 1)}</span>${esc(careMeta[i].tab)}</a></li>`).join('');
  const careCards = c.care.points.map((p, i) => `<article class="ccard" id="care-${i + 1}" style="--k:${i}">
      <div class="ccard-img">${M(careMeta[i].img, { w: 1200, h: 900, ratio: '3/4', cls: 'media--zoom' })}</div>
      <div class="ccard-body">
        <div>
          <p class="label">(Promise ${fm(i + 1)} of ${fm(c.care.points.length)})</p>
          <h3 class="ccard-h">${esc(careMeta[i].tab)}</h3>
          <p class="ccard-text">${esc(T(p))}</p>
        </div>
        <div class="ccard-box"><p class="ccard-box-h">What you get</p><p>${esc(careMeta[i].box)}</p></div>
      </div>
    </article>`).join('');

  const careH = esc(c.care.h2).replace(/client-care/, '<span class="nowrap">client-care</span>').replace(/(\S+)$/, '<em>$1</em>');
  const faq = c.faq.items.map((f, i) => `<details class="faq-item" name="faq"${i === 0 ? ' open' : ''}><summary><span class="faq-q">${esc(f.q)}</span><span class="faq-pm" aria-hidden="true"></span></summary><div class="faq-a"><div class="faq-a-in"><p>${esc(f.a)}${f.link_href ? ` <a href="${esc(f.link_href)}">${esc(f.link_label)}</a>.` : ''}</p></div></div></details>`).join('');
  const unconfirmedTopics = ['family', 'ending', 'refused', 'abroad'];
  const options = topicOptions.map(([v, l]) => `<option value="${v}">${esc(l)}${site.concept_notes && unconfirmedTopics.includes(v) ? ' (concept: Arslan to confirm)' : ''}</option>`).join('');
  const e = c.enquiry;
  const portraitFile = c.about.portrait && c.about.portrait.src ? c.about.portrait.src.replace(/^\/img\//, '') : 'about-portrait.webp';
  const hasPortrait = fs.existsSync(path.join(imgDir, portraitFile));

  const body = `
<section class="hero" aria-labelledby="hero-h">
  <div class="container">
    <div class="hero-wrap">
      <div class="hero-card">
        <!-- IMAGE: public/img/home-hero.webp, decorative (empty alt) -->
        <div class="hero-bg" aria-hidden="true">${M('home-hero.webp', { mobile: 'home-hero-m.webp', w: 1920, h: 1080, ratio: 'auto', eager: true })}</div>
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-content">
          ${pill(esc(h.eyebrow), 'pill--ghost')}
          <h1 id="hero-h">${h.h1.split(/(?<=[.!?])\s+/).map((t, i) => `<span class="hl hl-${i}">${esc(t)}</span>`).join(' ')}</h1>
          <div class="btn-row">
            <a class="btn btn--white" href="/#enquiry">${esc(site.cta_label)}${dot()}</a>
            <a class="btn btn--glass" href="${esc(h.cta2_href)}">${esc(h.cta2_label)}${dot()}</a>
            ${phoneHero}${wa}
          </div>
          <p class="hero-note">${esc(T(site.response_time ? `We reply within ${site.response_time} on working days. ` : '') + (site.first_conversation ? site.first_conversation + ' ' : '') + h.no_obligation)}</p>
        </div>
        <p class="hero-reg">${esc(h.strip_regulator)}</p>
      </div>
      <div class="hero-notch">
        <p class="hero-sub">${esc(h.sub)}</p>
        <ul class="hero-labels"><li>(Regulated)</li><li>(Clear prices)</li><li>(Straight answers)</li></ul>
      </div>
    </div>
    <div class="strip reveal">
      <p class="strip-text">Immigration solicitors in ${esc(site.locality)}.</p>
      <ul class="chips" aria-label="Regulation">
        <li class="chip">${sraLink(`SRA number ${esc(site.sra_number)}`)}</li>
        <li class="chip">Company number ${esc(site.company_number)}</li>
        <li class="chip">Fee in writing before we start</li>
        <li class="chip">Plain English</li>
        ${languages}
      </ul>
    </div>
  </div>
</section>

<section class="section" id="situations" aria-labelledby="worry-h">
  <div class="container">
    <div class="about-grid">
      <div class="about-text">
        ${pill('Where you are')}
        <h2 id="worry-h" class="reveal">${esc(c.worry.h2)}</h2>
        <p class="body-lg reveal">${esc(c.worry.body)}</p>
        <p class="reveal"><a class="btn btn--white-soft" href="/#enquiry">${esc(c.situations.link_label)}${dot()}</a></p>
      </div>
      <div class="about-media reveal">
        <!-- IMAGE: public/img/about-consultation-room.webp, empty room, no people -->
        ${M('about-consultation-room.webp', { w: 1920, h: 1080, ratio: '4/3', cls: 'media--zoom' })}
        <div class="float-card"><p class="label">(Our approach)</p><p class="float-card-h">You do not need to have everything worked out.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight section--bright" id="services" aria-labelledby="situ-h">
  <div class="container">
    <div class="sec-head reveal">
      <div>
        ${pill('How we can help')}
        <h2 id="situ-h">${esc(c.situations.h2)}</h2>
        <p class="body-lg">Choose the one closest to your situation. Not sure? That is fine too.</p>
      </div>
      <a class="btn btn--outline" href="/#enquiry">${esc(c.situations.link_label)}${dot()}</a>
    </div>
    <ul class="svc-grid reveal-group">${cards}</ul>
  </div>
</section>

<section class="section section--tight" id="promise" aria-labelledby="promise-h">
  <div class="container">
    <div class="sec-head reveal">
      <div>
        ${pill('Our promise')}
        <h2 id="promise-h">${esc(c.promise.h2)}</h2>
      </div>
      <div class="sec-head-aside"><p class="body-lg">Three things we cannot promise. Four we do.</p></div>
    </div>
    <div class="prom">
      <div class="pcard pcard--do reveal">
        <div class="pcard-top"><span class="label">(${esc(c.promise.do_h)})</span><span class="pcard-count">04</span></div>
        <ol class="do-list">${doRows}</ol>
      </div>
      <div class="prom-side">
        <div class="prom-img reveal">${M('service-student.webp', { w: 1200, h: 900, ratio: '16/10', cls: 'media--zoom' })}</div>
        <div class="pcard pcard--dark reveal">
          <div class="pcard-top"><span class="label">(${esc(c.promise.cannot_h)})</span><span class="pcard-count">03</span></div>
          <ul class="cannot-list">${cannot}</ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--bright" id="fees" aria-labelledby="fees-h">
  <div class="container">
    <div class="sec-head reveal">
      <div>
        ${pill('Fees')}
        <h2 id="fees-h">${esc(c.fees.h2)}</h2>
      </div>
      <div class="sec-head-aside"><p class="body-lg">${esc(c.fees.body)}</p>${firstConv}</div>
    </div>
    <ul class="fee-grid reveal-group">${feeCards}</ul>
    ${feeTodo && site.concept_notes ? `<div class="fee-todo reveal"><p class="fee-todo-h">${esc(feeTodo.h)}</p><p>${esc(feeTodo.text)}</p></div>` : ''}
  </div>
</section>

<section class="section section--tight section--pin" id="how" aria-labelledby="how-h">
  <div class="container how-pin"><div class="how-stick">
    <div class="sec-head reveal">
      <div>
        ${pill('How we work')}
        <h2 id="how-h">${esc(c.process.h2)}</h2>
      </div>
      <div class="sec-head-aside"><p class="body-lg">Nothing starts until you say yes. You do not have to hire us after the first conversation.</p></div>
    </div>
    <div class="scale" data-scale>
      <div class="scale-top" aria-hidden="true">${stops}<div class="scale-ticks">${ticks}</div><span class="scale-mark" style="left:0%"></span></div>
      <ol class="scale-steps">${stepList}</ol>
    </div>
  </div></div>
</section>

<section class="section section--bright" id="promise-care" aria-labelledby="care-h">
  <div class="container">
    <div class="care">
      <div class="care-side">
        ${pill('Client care')}
        <h2 id="care-h">${careH}</h2>
        <ul class="ctabs" aria-label="Our client-care promises">${careTabs}</ul>
        <p class="care-cta"><a class="btn btn--white-soft" href="/#enquiry">${esc(site.cta_label)}${dot()}</a></p>
      </div>
      <div class="care-list">${careCards}</div>
    </div>
  </div>
</section>

<section class="section section--tight" id="about" aria-labelledby="about-h">
  <div class="container">
    <div class="who">
      <div class="who-media reveal">
        <!-- IMAGE SLOT: replace with Arslan's own photo (4:5) when supplied. Never a stock or AI face. -->
        ${hasPortrait ? M(portraitFile, { w: 1000, h: 1250, ratio: '4/5', alt: 'Portrait of your solicitor, Arslan Shabbir' }) : M('service-skilled-worker.webp', { w: 1200, h: 900, ratio: '1/1', cls: 'media--zoom' })}
        <div class="who-card"><p class="who-card-h">Your solicitor</p><p class="who-name">${esc(site.solicitor)}</p><p class="who-role">Director, ${esc(site.brand)}</p></div>
        ${site.concept_notes && !hasPortrait ? '<p class="who-tag"><span class="concept-tag">Concept: Arslan\'s own photo goes here</span></p>' : ''}
      </div>
      <div class="who-text">
        ${pill('Your solicitor')}
        <h2 id="about-h" class="reveal">${esc(c.about.h2)}</h2>
        <p class="body-lg reveal">${esc(c.about.body1)} ${esc(c.about.body2)}</p>
        <ul class="ticks reveal-group">
          <li>${icon('i-check')}<span>Authorised and regulated by the Solicitors Regulation Authority</span></li>
          <li>${icon('i-check')}<span>You deal with a named person, not a call centre</span></li>
          <li>${icon('i-check')}<span>We say plainly that Hira Law is a new firm</span></li>
        </ul>
        <div class="note-card reveal">
          <h3>${esc(c.about.new_h)}</h3>
          <p>${esc(T(c.about.new_body))}</p>
        </div>
        <p class="reveal">${regLink}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--bright" id="faq" aria-labelledby="faq-h">
  <div class="container faq-pin">
    <div class="faq-grid">
      <div class="faq-aside">
        ${pill('FAQ')}
        <h2 id="faq-h" class="reveal">${esc(c.faq.h2)}</h2>
        <p class="body-lg reveal">Straight answers to what people ask before their first conversation with us.</p>
        <p class="reveal"><a class="btn btn--white-soft" href="/#enquiry">Ask us a question${dot()}</a></p>
      </div>
      <div class="faq reveal">${faq}</div>
    </div>
  </div>
</section>

<section class="section section--tight" id="enquiry" aria-labelledby="enq-h">
  <div class="container">
    <div class="cta reveal">
      <div class="cta-text">
        ${pill('Enquire', 'pill--ghost')}
        <h2 id="enq-h">${esc(e.h2)}</h2>
        <p class="cta-p">${esc(T(e.body))}</p>
        <p class="cta-p cta-p--dim">${esc(e.deadline_line)}</p>
        <p><a class="btn btn--white" href="#enquiry-form">Start your enquiry${dot()}</a></p>
      </div>
      <div class="cta-media" aria-hidden="true">${M('contact-doorway.webp', { w: 1920, h: 1080, ratio: 'auto' })}</div>
    </div>
    <div class="enquiry-grid">
      <div class="enquiry-intro">
        <div class="note-card">
          <h3>${esc(c.privacy.h2)}</h3>
          <p>${esc(c.privacy.body)}</p>
          <p><a href="/privacy/">${esc(c.privacy.link_label)}</a></p>
        </div>
        <div class="note-card note-card--plain">
          <h3>Check us yourself</h3>
          <p>SRA number ${esc(site.sra_number)}. You can look up our entry on the SRA register at any time.</p>
          <p>${sraLink('Open the SRA register')}</p>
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
