// Home page and the request-training page.
import { SITE, DOMAINS, VENDORS } from './site.mjs';
import { esc } from './layout.mjs';

export const homeFaq = [
  { q: 'Is this CISSP master class really free?', a: 'Yes. Every lesson, practice question and cheat sheet on CISSP Master is free to read, with no signup or login. If you want live instruction, you can ask for training options, but you never need to.' },
  { q: 'How long does it take to study for the CISSP?', a: 'Most self study candidates spend two to four months, often 10 to 15 hours a week. People with broad security experience across several domains tend to need less time than specialists.' },
  { q: 'How many questions are on the CISSP exam?', a: 'The English CISSP exam is computerized adaptive testing (CAT) with 100 to 150 questions over three hours. You need a scaled score of 700 out of 1000 to pass.' },
  { q: 'How much does the CISSP exam cost?', a: 'ISC2 lists the CISSP exam at $749 in the United States as of 2026. Prices differ by region, so confirm the current fee on isc2.org before you book.' },
  { q: 'Do I need work experience to take the CISSP?', a: 'You can sit the exam without it, but to become certified you need five years of cumulative paid work in two or more of the eight domains. A four year degree or an approved credential can count for one year. Passing without the experience makes you an Associate of ISC2 while you earn it.' },
  { q: 'Is CISSP Master affiliated with ISC2?', a: 'No. CISSP Master is an independent study resource. It isn’t affiliated with or endorsed by ISC2 or any training company.' },
];

export function homeBody() {
  const cards = DOMAINS.map((d) => {
    const inner = `<span class="card-num">Domain ${d.n}</span><span class="card-title">${esc(d.name)}</span><span class="card-weight">${d.weight}% of the exam</span>${d.ready ? '<span class="card-go"><span>Start lesson →</span></span>' : '<span class="card-soon">Coming soon</span>'}`;
    return d.ready ? `<a class="card" href="/${d.slug}/">${inner}</a>` : `<div class="card is-soon">${inner}</div>`;
  }).join('');

  return `
<section class="hero">
  <div class="wrap">
    <span class="pill">Free CISSP Master Class</span>
    <h1>A free CISSP master class <span class="grad-text">you can read, not watch</span></h1>
    <p class="lead">CISSP Master is a free online CISSP course built around all eight domains of the ISC2 exam. Each domain has plain language lessons, practice questions with explanations and a one page cheat sheet. No videos to sit through and no account to create.</p>
    <div class="hero-actions">
      <a class="btn" href="/${DOMAINS[0].slug}/">Start with Domain 1</a>
      <a class="btn btn-ghost" href="/request-training/">Prefer a live class?</a>
    </div>
    <div class="stats" role="list">
      <div role="listitem"><strong>8</strong><span>Exam domains</span></div>
      <div role="listitem"><strong>100%</strong><span>Free to read</span></div>
      <div role="listitem"><strong>0</strong><span>Signups needed</span></div>
    </div>
  </div>
</section>

<div class="wrap content">
<section id="domains">
  <div class="section-head">
  <p class="eyebrow">The course</p>
  <h2>What does the CISSP master class cover?</h2>
  <p>The course follows the eight domains in the ISC2 CISSP exam outline effective April 15, 2024. The percentage on each card is that domain’s share of the exam, so you can see where the points are.</p>
  </div>
  <div class="cards">${cards}</div>
</section>

<section>
  <h2>How does this free CISSP course work?</h2>
  <p>Every domain page uses the same five tabs, so you always know where to look.</p>
  <table>
    <thead><tr><th>Tab</th><th>What you get</th></tr></thead>
    <tbody>
      <tr><td>Overview</td><td>What the domain covers, how hard it is and how to study it</td></tr>
      <tr><td>Key Concepts</td><td>The lessons themselves, written in plain language with worked examples</td></tr>
      <tr><td>Exam Tips</td><td>Common mistakes and how ISC2 frames questions in that domain</td></tr>
      <tr><td>Practice Questions</td><td>Exam style questions with full explanations</td></tr>
      <tr><td>Cheat Sheet</td><td>One table with the facts to memorize the week before your test</td></tr>
    </tbody>
  </table>
  <p>Start with Domain 1 even if you know it well. It sets the management mindset the rest of the exam expects.</p>
</section>

<section id="exam">
  <h2>What is the CISSP exam like in 2026?</h2>
  <p>The Certified Information Systems Security Professional (CISSP) exam from ISC2 is a three hour adaptive test. Here are the basics.</p>
  <table>
    <tbody>
      <tr><th>Format</th><td>Computerized adaptive testing (CAT) in English</td></tr>
      <tr><th>Questions</th><td>100 to 150</td></tr>
      <tr><th>Time</th><td>3 hours</td></tr>
      <tr><th>Passing score</th><td>700 out of 1000</td></tr>
      <tr><th>Exam fee (US)</th><td>$749</td></tr>
      <tr><th>Experience to certify</th><td>5 years paid work in 2 or more domains (1 year can be waived)</td></tr>
    </tbody>
  </table>
  <p>Source: <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">ISC2 CISSP certification page</a>. ISC2 updates the exam every few years, so check there before you book.</p>
</section>

<section class="cta-band">
  <h2>Would you rather learn CISSP with an instructor?</h2>
  <p>Self study works for a lot of people. If you’d rather have a live class or bootcamp, tell us what you need and pick which CISSP training providers you’d like to hear from.</p>
  <a class="btn" href="/request-training/">Compare CISSP training options</a>
</section>

<section id="faq">
  <h2>CISSP master class FAQ</h2>
  ${faqHtml(homeFaq)}
</section>
</div>`;
}

export function faqHtml(faq) {
  return faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n');
}

export function faqSchema(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function requestBody() {
  const opts = (arr) => arr.map((o) => `<option>${esc(o)}</option>`).join('');
  return `
<div class="wrap content narrow">
<h1>Compare CISSP training options</h1>
<p class="lead">Tell us how you want to learn, then choose which CISSP training providers can contact you. You can pick one or all of them. It’s free and there’s no obligation.</p>

<form class="request-form" method="post" action="/request.php">
  <div class="row">
    <label>First name<input name="first_name" required autocomplete="given-name"></label>
    <label>Last name<input name="last_name" required autocomplete="family-name"></label>
  </div>
  <label>Email<input type="email" name="email" required autocomplete="email"></label>
  <label>Phone (optional)<input type="tel" name="phone" autocomplete="tel"></label>
  <div class="row">
    <label>How do you want to learn?<select name="format" required><option value="">Choose one</option>${opts(['Live online class', 'In person bootcamp', 'Self paced course', 'Not sure yet'])}</select></label>
    <label>When do you want to test?<select name="timeline" required><option value="">Choose one</option>${opts(['Within 1 month', '1 to 3 months', '3 to 6 months', 'Just researching'])}</select></label>
  </div>
  <label>Who is paying?<select name="payer"><option value="">Choose one</option>${opts(['Me', 'My employer', 'Government or military benefit', 'Not sure'])}</select></label>
  <label>Anything else we should know? (optional)<textarea name="notes" rows="3"></textarea></label>
  <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <fieldset class="vendors">
    <legend>Which training providers can contact you?</legend>
    <p class="fine">Check each provider you want CISSP Master to send your details to. We only send them to the ones you check.</p>
    ${VENDORS.map((v) => `<label class="vendor"><input type="checkbox" name="vendors[]" value="${v.id}"><span><strong>${esc(v.name)}</strong><a href="${v.url}" target="_blank" rel="noopener">${esc(v.url.replace(/^https:\/\/|\/$/g, ''))}</a></span></label>`).join('\n    ')}
    <p class="vendor-error" hidden>Choose at least one provider.</p>
  </fieldset>
  <label class="consent"><input type="checkbox" name="consent" required> By checking providers above and submitting, I agree that CISSP Master can share my name, email, phone and answers with the providers I checked, and that they may contact me about CISSP training by email or phone.</label>
  <button class="btn" type="submit">Send my request</button>
  <p class="fine">CISSP Master may receive a referral fee from these providers. That never changes what the free course says.</p>
</form>
<script>
document.querySelector('.request-form').addEventListener('submit', (e) => {
  const picked = e.target.querySelectorAll('input[name="vendors[]"]:checked').length;
  const err = e.target.querySelector('.vendor-error');
  err.hidden = picked > 0;
  if (!picked) { e.preventDefault(); err.scrollIntoView({ block: 'center' }); }
});
</script>
</div>`;
}
