import { icon } from '../partials/icons.js';
export default function thankyou({ site, esc, T }) {
  const reply = site.response_time ? `We will reply by ${esc(site.response_time)} on working days${site.opening_hours ? ` (${esc(site.opening_hours)})` : ''}.` : 'A member of the Hira Law team will read your message.';
  const body = `
<section class="section page-hero">
  <div class="container container--narrow">
    <p class="concept-banner">${icon('i-alert')}<span>Concept preview: the form did not send anything. No details were collected.</span></p>
    <h1 class="h1">${site.concept_notes ? 'Thank you. This is what visitors will see next.' : 'Thank you. We have your enquiry.'}</h1>
    <span class="gold-rule" aria-hidden="true"></span>
    <p class="prose-lg">${reply}</p>
    <h2 class="h3-serif">What happens next</h2>
    <ol class="plain-steps">
      <li>${site.response_time ? `We reply by ${esc(site.response_time)}. ` : 'We reply on working days. '}We will suggest a short call or an email, whichever you prefer.</li>
      <li>We ask about your situation and any dates.${site.first_conversation ? ' ' + esc(site.first_conversation) : ''}</li>
      <li>If you want our help, we send you our fee and what it covers in writing. Nothing starts until you agree.</li>
    </ol>
    <h2 class="h3-serif">It helps to have these ready</h2>
    <p>Please do not send them yet.</p>
    <ul class="plain-list">
      <li>Your passport or travel document.</li>
      <li>Your visa or eVisa details, if you have them.</li>
      <li>Any Home Office letters or emails.</li>
      <li>A short list of key dates (arrival, visa end date, any refusal date).</li>
      <li>Your partner's or sponsor's details if it is a family case.</li>
    </ul>
    <div class="note"><p>Have a visa end date or a decision letter date coming up? Please put it in your message${site.phone ? ` or call ${esc(site.phone)}` : ''}.</p></div>
    <p>Please do not send passport copies by email or WhatsApp. We will send a secure way to share documents.</p>
    <p class="small">Sending the form does not yet make us your solicitor. We will explain our services and costs before any work starts.</p>
    <p><a class="btn btn--primary" href="/">Go back to the homepage</a></p>
  </div>
</section>`;
  return { title: 'Thank you | Hira Law', description: 'Thank you for your enquiry to Hira Law.', body, noindex: true };
}
