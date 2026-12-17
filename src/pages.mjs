// Home page and the request-training page.
import { SITE, DOMAINS, VENDORS, GUIDES, OUTLINE } from './site.mjs';
import { esc } from './layout.mjs';

export const homeFaq = [
  { q: 'What is a CISSP masterclass?', a: 'A CISSP masterclass is a structured course that teaches all eight domains of the ISC2 CISSP exam, usually with practice questions and exam strategy. This one is free and text based, so you read the lessons at your own pace instead of watching videos.' },
  { q: 'Is this CISSP masterclass really free?', a: 'Yes. Every lesson, practice question and cheat sheet on CISSP Master is free to read, with no signup or login. If you want live instruction, you can ask for training options, but you never need to.' },
  { q: 'How long does it take to study for the CISSP?', a: 'Most self study candidates spend two to four months, often 10 to 15 hours a week. People with broad security experience across several domains tend to need less time than specialists.' },
  { q: 'How many questions are on the CISSP exam?', a: 'The CISSP exam uses computerized adaptive testing (CAT) in every language, with 100 to 150 questions over three hours. You need a scaled score of 700 out of 1000 to pass.' },
  { q: 'How much does the CISSP exam cost?', a: 'The US price for a single CISSP exam attempt has been $749. Prices differ by region and ISC2 can change them, so confirm the fee in the ISC2 checkout before you book.' },
  { q: 'Do I need work experience to take the CISSP?', a: 'You can sit the exam without it, but to become certified you need five years of cumulative full-time work in two or more of the eight domains. A relevant bachelor’s or master’s degree, or a credential on the ISC2 approved list, can count for one year. Passing without the experience lets you become an Associate of ISC2 while you earn it.' },
  { q: 'Is the CISSP exam outline changing in 2027?', a: 'Yes. A new ISC2 CISSP exam outline takes effect on April 15, 2027. It keeps eight domains but changes the weights and renames Domain 1 to Security Governance and Risk Management. Study the current outline if you test before April 15, 2027.' },
  { q: 'Is CISSP Master affiliated with ISC2?', a: 'No. CISSP Master is an independent study resource. It isn’t affiliated with or endorsed by ISC2, and no training company owns it. It may receive a referral fee when you choose to contact a training provider through the site.' },
];

export function homeBody() {
  const cards = DOMAINS.map((d) => {
    const inner = `<span class="card-num">Domain ${d.n}</span><span class="card-title">${esc(d.name)}</span><span class="card-weight">${d.weight}% of the exam<br><small>${d.w2027}% from April 2027</small></span>${d.ready ? '<span class="card-go"><span>Start lesson</span></span>' : '<span class="card-soon">Coming soon</span>'}`;
    return d.ready ? `<a class="card" href="/${d.slug}/">${inner}</a>` : `<div class="card is-soon">${inner}</div>`;
  }).join('');

  return `
<section class="hero">
  <div class="wrap">
    <span class="pill">Free CISSP Master Class</span>
    <h1>A free CISSP masterclass <span class="grad-text">you can read, not watch</span></h1>
    <p class="lead">CISSP Master is a free CISSP master class built around all eight domains of the ISC2 exam. Each domain has plain language lessons, practice questions with explanations and a one page cheat sheet. No videos to sit through and no account to create.</p>
    <div class="hero-actions">
      <a class="btn" href="/${DOMAINS[0].slug}/">Start with Domain 1</a>
      <a class="btn btn-ghost" href="/request-training/">Prefer a live class?</a>
    </div>
    <p class="hero-note">Not sure where you stand? Take the <a href="/cissp-practice-test/">free CISSP practice test</a> and get a score for every domain.</p>
    <div class="stats" role="list">
      <div role="listitem"><strong>8</strong><span>Exam domains</span></div>
      <div role="listitem"><strong>250</strong><span>Practice questions</span></div>
      <div role="listitem"><strong>$0</strong><span>No signup, no paywall</span></div>
    </div>
  </div>
</section>

<div class="wrap content">
<section id="domains">
  <div class="section-head">
  <p class="eyebrow">The course</p>
  <h2>What does the CISSP masterclass cover?</h2>
  <p>The course follows the eight domains in the ISC2 CISSP exam outline effective April 15, 2024, which ISC2 uses for every exam through April 14, 2027. The percentage on each card is that domain’s share of the exam, so you can see where the points are. The smaller figure is its weight under the new outline that starts April 15, 2027.</p>
  </div>
  <div class="cards">${cards}</div>
</section>

<section>
  <h2>What is a CISSP masterclass?</h2>
  <p>A CISSP masterclass is a full course for the Certified Information Systems Security Professional (CISSP) exam from ISC2. It walks through all eight domains, teaches the management mindset the exam rewards, and gives you practice questions to test yourself. Most are paid video courses or live classes. This one is free and written, so you can read a lesson on your lunch break, search it, and come back to a single table the night before your exam.</p>
  <p>Written lessons have a practical edge for this exam. CISSP questions are long scenarios, so reading carefully is the skill you’re training anyway.</p>
</section>

<section>
  <h2>Who is this free CISSP masterclass for?</h2>
  <ul>
    <li>Security professionals with a few years of experience who want a structured way through all eight domains</li>
    <li>Technical people who keep missing questions because they answer like an engineer instead of a manager</li>
    <li>Anyone comparing paid courses who wants to see what a full CISSP master class covers first</li>
    <li>People who already took a bootcamp and need a review source for the weeks before the exam</li>
  </ul>
  <p>If you’re brand new to security, the CISSP probably isn’t your first certification. You need five years of full-time security experience to become fully certified, so check the <a href="/cissp-exam-cost-and-requirements/">CISSP requirements</a> before you start.</p>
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
  <p>Start with Domain 1 even if you know it well. It sets the management mindset the rest of the exam expects, and our guide on <a href="/how-to-think-like-a-manager-cissp/">how to think like a manager</a> shows that habit in action. Want to test yourself first? Try the <a href="/cissp-practice-questions/">free CISSP practice questions</a>, with a sample from every domain.</p>
</section>

<section id="exam">
  <h2>What is the CISSP exam like in 2026?</h2>
  <p>The Certified Information Systems Security Professional (CISSP) exam from ISC2 is a three hour adaptive test. Here are the basics.</p>
  <table>
    <tbody>
      <tr><th>Format</th><td>Computerized adaptive testing (CAT) in every language</td></tr>
      <tr><th>Question types</th><td>Multiple choice and advanced item types</td></tr>
      <tr><th>Questions</th><td>100 to 150</td></tr>
      <tr><th>Time</th><td>3 hours</td></tr>
      <tr><th>Passing score</th><td>700 out of 1000</td></tr>
      <tr><th>Exam fee (US)</th><td>$749 (confirm at checkout)</td></tr>
      <tr><th>Experience to certify</th><td>5 years full-time work in 2 or more domains (1 year can be waived)</td></tr>
      <tr><th>Outline in use</th><td>April 15, 2024 version until April 14, 2027</td></tr>
    </tbody>
  </table>
  <p>Source: <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">ISC2 CISSP certification page</a>. ISC2 updates the exam every few years, so check there before you book.</p>
</section>

<section id="outline-2027">
  <h2>Is the CISSP exam changing in 2027?</h2>
  <p>Yes. ISC2 <a href="${OUTLINE.news}" target="_blank" rel="noopener">announced on November 24, 2026</a> that a new CISSP exam outline takes effect on April 15, 2027. There are still eight domains. Domain 1 is renamed Security Governance and Risk Management and drops in weight, while Asset Security and Software Development Security grow. If you sit the exam before April 15, 2027, study the current outline. If you sit it on or after that date, use the new one.</p>
  <table>
    <thead><tr><th>Domain</th><th>Until April 14, 2027</th><th>From April 15, 2027</th></tr></thead>
    <tbody>
${DOMAINS.map((d) => `      <tr><td>${d.n}. ${esc(d.name)}${d.name2027 ? `<br><small>Renamed ${esc(d.name2027)}</small>` : ''}</td><td>${d.weight}%</td><td>${d.w2027}%</td></tr>`).join('\n')}
    </tbody>
  </table>
  <p>ISC2 says the update mostly refines wording and adds named technologies to topics the exam already covers. Examples include AI ethics and adversarial AI, post-quantum cryptography, operational technology, cloud-native application protection platforms (CNAPP), SOAR, EDR and XDR, immutable backups, the NIST Secure Software Development Framework and memory-safe languages. The security principles behind them don’t change, and that’s what this course teaches. Each domain page now ends with a short lesson on its newly named topics. For a domain by domain breakdown and advice on which outline to study, read our <a href="/cissp-2027-exam-outline-changes/">CISSP 2027 outline changes guide</a>.</p>
</section>

<section id="guides">
  <div class="section-head">
  <p class="eyebrow">Guides</p>
  <h2>Planning your CISSP prep</h2>
  </div>
  <div class="cards">${GUIDES.slice(0, 8).map((g) => `<a class="card" href="/${g.slug}/"><span class="card-title">${esc(g.title)}</span><span class="card-weight">${esc(g.blurb)}</span><span class="card-go"><span>Read the guide</span></span></a>`).join('')}</div>
  <p>Visual learner? The <a href="/cissp-mind-maps/">CISSP mind maps</a> put each major topic on one page you can download and print. Looking up a term? The <a href="/cissp-glossary/">CISSP glossary</a> defines 180 key terms and acronyms in plain language, each linked to the lesson that teaches it.</p>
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
  <label class="consent"><input type="checkbox" name="consent" required> By checking providers above and submitting, I agree that CISSP Master can share my name, email, phone and answers with the providers I checked, and that they may contact me about CISSP training by email or phone. See the <a href="/privacy/">privacy policy</a>.</label>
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

export function aboutBody() {
  return `
<article class="article">
  <span class="pill">About</span>
  <h1>About CISSP Master</h1>
  <p class="lead">CISSP Master is a free, text based CISSP masterclass. It covers all eight domains of the ISC2 Certified Information Systems Security Professional (CISSP) exam with written lessons, practice questions and cheat sheets, and it doesn’t ask you to sign up for anything.</p>

  <h2>Why build a free CISSP master class?</h2>
  <p>Most CISSP prep is locked behind paid video courses or week long bootcamps. Those work well for some people. Plenty of others just want to read the material, look something up quickly, and test themselves without paying first. This site is for them, and for anyone who wants to see what a full CISSP course covers before deciding whether to pay for one.</p>

  <h2>How is the course written?</h2>
  <p>Every domain follows the ISC2 CISSP exam outline effective April 15, 2024, objective by objective. ISC2 uses that outline through April 14, 2027, and each domain page also shows its weight under the new outline that starts April 15, 2027. Lessons are written in plain language with tables and worked examples. Practice questions are written for this site in the style of the exam, and each one explains why the right answer is right and why the most tempting wrong answer isn’t.</p>
  <p>Exam rules such as fees, question counts and experience requirements come from ISC2’s published information. ISC2 changes these from time to time, so each page shows when it was last updated, and you should confirm anything important on <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">isc2.org</a> before you book.</p>

  <h2>Is CISSP Master connected to ISC2?</h2>
  <p>No. CISSP is a registered certification mark of ISC2, Inc. CISSP Master is independent and isn’t affiliated with, endorsed by or sponsored by ISC2.</p>

  <h2>How does the site pay for itself?</h2>
  <p>The course is free and stays free. Some readers would rather learn with an instructor, so the <a href="/request-training/">compare training options</a> page lets you choose which CISSP training providers can contact you. CISSP Master may receive a referral fee from those providers. That doesn’t change what the lessons say, and your details only go to the providers you check.</p>

  <h2>Where should you start?</h2>
  <p>Start with <a href="/${DOMAINS[0].slug}/">Domain 1: Security and Risk Management</a>. It’s the largest domain at ${DOMAINS[0].weight}% of the exam and it sets the mindset the rest of the test expects. If you want a schedule, follow the <a href="/cissp-study-plan/">CISSP study plan</a>.</p>
</article>`;
}

export function notFoundBody() {
  return `
<section class="not-found">
  <span class="pill">Page not found</span>
  <h1>That page doesn’t exist</h1>
  <p class="lead">The link may be old or mistyped. The whole free CISSP masterclass is one click away.</p>
  <p><a class="btn" href="/">Go to the course</a></p>
</section>`;
}

export function privacyBody() {
  return `
<article class="article">
  <span class="pill">Privacy</span>
  <h1>Privacy policy</h1>
  <p class="lead">You can read every lesson on CISSP Master without giving us anything. We only collect personal details when you choose to send a training request or a message, and we only share a training request with the providers you pick.</p>
  <p class="updated">Last updated ${SITE.updatedLabel}.</p>

  <h2>Who runs this site?</h2>
  <p>CISSP Master (cisspmaster.com) is an independent, free CISSP study site. It isn’t affiliated with ISC2, and no training provider owns it, though it may receive a referral fee from providers you choose to contact. If you have a question about this policy, use the <a href="/contact/">contact form</a>.</p>

  <h2>What do we collect when you just read the course?</h2>
  <p>Nothing that identifies you. There are no accounts, no analytics tools, no advertising and no tracking cookies, and the site doesn’t set cookies at all. Like any web server, our hosting server keeps standard access logs (IP address, browser type, the page requested and the time) for security and troubleshooting.</p>

  <h2>What do we collect when you request training?</h2>
  <p>The <a href="/request-training/">compare training options</a> form asks for your name, email address, an optional phone number, how and when you want to study, who is paying, any notes you add, and which providers may contact you. We also record the time of the request and the IP address it came from, which helps us spot spam.</p>
  <p>We send your request to the providers you checked, and to no one else, so they can contact you about CISSP training by email or phone. Each provider then handles your details under its own privacy policy. We don’t sell your details, we don’t pass them to providers you didn’t check, and we don’t add you to a newsletter. CISSP Master may receive a referral fee from a provider you choose.</p>

  <h2>What do we collect when you contact us?</h2>
  <p>The <a href="/contact/">contact form</a> asks for your name, email address and message. We use them only to reply to you.</p>

  <h2>How long do we keep it, and how is it protected?</h2>
  <p>Forms are sent over an encrypted HTTPS connection. Copies of requests and messages are kept in a private folder on our server that isn’t reachable from the web, and in the site owner’s email. We keep them only as long as we need them to pass your request on and deal with any follow-up, then delete them.</p>

  <h2>What are your choices?</h2>
  <p>You can ask us what we hold about you, ask us to correct it, or ask us to delete it, through the <a href="/contact/">contact form</a> with the topic set to privacy request. If a provider has already contacted you and you don’t want to hear from them, tell that provider directly as well, since they keep their own records.</p>
  <p>The <a href="/cissp-practice-test/">practice test</a> saves your recent scores and missed questions in your own browser’s local storage so you can track progress. That data never leaves your device, and you can clear it from the test at any time.</p>
  <p>Depending on where you live, laws such as the EU General Data Protection Regulation (GDPR) or the California Consumer Privacy Act may give you further rights, and we’ll honor them.</p>

  <h2>Is the site meant for children?</h2>
  <p>No. CISSP Master is written for working security professionals, and the forms aren’t meant for anyone under 16.</p>

  <h2>Will this policy change?</h2>
  <p>If we change how we handle personal details, we’ll update this page and the date at the top.</p>
</article>`;
}

export function contactBody() {
  const topics = ['General question', 'Correction to the course', 'Privacy request'];
  return `
<article class="article">
  <span class="pill">Contact</span>
  <h1>Contact CISSP Master</h1>
  <p class="lead">Spotted a mistake in a lesson, have a question about the site, or want to see or delete details you sent us? Send a message and we’ll reply by email.</p>
<form class="request-form" action="/contact.php" method="post">
  <div class="row">
    <label>Name<input type="text" name="name" autocomplete="name" required maxlength="120"></label>
    <label>Email<input type="email" name="email" autocomplete="email" required maxlength="160"></label>
  </div>
  <label>Topic<select name="topic" required><option value="">Choose one</option>${topics.map((t) => `<option>${t}</option>`).join('')}</select></label>
  <label>Message<textarea name="message" rows="6" required maxlength="4000"></textarea></label>
  <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn" type="submit">Send message</button>
  <p class="fine">We use your name and email only to reply. See the <a href="/privacy/">privacy policy</a>.</p>
</form>
  <p>If you’re reporting a mistake, tell us the domain and the section or question number so we can fix it quickly. For exam rules such as fees and booking, ISC2 is the official source at <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">isc2.org</a>.</p>
</article>`;
}
