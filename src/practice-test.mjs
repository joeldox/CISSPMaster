// Free CISSP practice test page. Questions are pulled from each domain's Practice Questions tab at build time
// and embedded as JSON. The quiz itself runs in the browser (assets/practice-test.js). Nothing is sent anywhere.
// Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
import { esc } from './layout.mjs';

export function extractQuestions(content, DOMAINS) {
  const qs = [];
  for (const d of DOMAINS) {
    const c = content[d.n];
    if (!c) continue;
    const html = c.tabs.find((t) => t.id === 'practice').html;
    (html.match(/<div class="question">[\s\S]*?<\/details>\s*<\/div>/g) || []).forEach((q, i) => {
      const opts = [...q.match(/<ol type="A">([\s\S]*?)<\/ol>/)[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
      const stem = q.slice(q.indexOf('>') + 1, q.indexOf('<ol type="A">')).replace(/<strong>\d+\.<\/strong>\s*/, '').trim();
      const det = q.match(/<details><summary>[^<]*<\/summary>([\s\S]*?)<\/details>/)[1].trim();
      const m = det.match(/^<p>([A-D])\.\s*/);
      if (!m || opts.length !== 4) throw new Error(`Practice test: could not parse Domain ${d.n} question ${i + 1}`);
      qs.push({ id: `${d.n}-${i + 1}`, d: d.n, stem, opts, a: 'ABCD'.indexOf(m[1]), ex: det.replace(/^<p>[A-D]\.\s*/, '<p>') });
    });
  }
  return qs;
}

export const testFaq = [
  { q: 'Is this CISSP practice test free?', a: 'Yes. Every question, explanation and score is free, with no signup. Your results are saved only in your own browser.' },
  { q: 'How many questions are on the CISSP practice test?', a: 'You choose. The quick test has 25 questions weighted like the real exam, a domain test has 15, and the full test uses all 120 questions in the course.' },
  { q: 'Does a high practice score mean I’ll pass the CISSP?', a: 'Not on its own. Practice scores help you find weak domains, but the real exam is adaptive, uses questions you haven’t seen and is scored from 100 to 1000 with 700 to pass.' },
  { q: 'What is exam mode?', a: 'Exam mode works like the real CISSP. You can’t go back to change an answer, you don’t see whether you were right until the end, and a clock shows your pace against the three hour limit.' },
  { q: 'Are these real CISSP exam questions?', a: 'No. They’re written for this course in the style of the exam. Real CISSP questions are confidential under the ISC2 candidate agreement.' },
];

export function practiceTestBody(questions, DOMAINS) {
  const total = questions.length;
  const domains = DOMAINS.map((d) => ({ n: d.n, name: d.name, weight: d.weight, slug: d.slug }));
  const data = JSON.stringify({ questions, domains }).replace(/</g, '\\u003c');
  return `
<article class="article practice-test-page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / Practice test</nav>
  <span class="pill">Free practice test</span>
  <h1>Free CISSP practice test</h1>
  <p class="lead">Take a free CISSP practice test right in your browser. Pick a 25 question mixed test weighted like the real exam, a single domain, or all ${total} questions, then get a score for every domain with an explanation for each answer. There’s no signup, and your results never leave your device.</p>

  <section class="pt" id="practice-test" aria-live="polite">
    <noscript><p class="pt-note">The interactive test needs JavaScript. You can still work through every question with answers on the <a href="/cissp-practice-questions/">practice questions page</a>.</p></noscript>
    <div class="pt-loading">Loading the practice test.</div>
  </section>
  <script type="application/json" id="pt-data">${data}</script>

  <h2>How does this CISSP practice test work?</h2>
  <p>Choose a length and a mode, answer each question, and the test scores you by domain at the end. There are two modes.</p>
  <ul>
    <li>Study mode shows whether you were right after every question, with the full explanation, so you learn as you go.</li>
    <li>Exam mode behaves like the real CISSP. You can’t go back, you see no feedback until the end, and a clock tracks your pace against three hours for up to 150 questions, about 72 seconds each.</li>
  </ul>
  <p>The 25 question quick test draws questions from each domain in proportion to its exam weight, so Domain 1 gets the most. Questions come from the same fact checked set used in the <a href="/cissp-practice-questions/">CISSP practice questions</a> hub, and each one links back to the lesson that teaches it.</p>

  <h2>How is the CISSP practice test scored?</h2>
  <p>You get a percentage for the whole test and a separate score for each domain you answered. Domains under 70% are flagged with links to the lesson and the matching <a href="/cissp-mind-maps/">mind maps</a>. Your last ten results are saved in your browser so you can track progress, and you can retake only the questions you missed.</p>

  <h2>What practice test score means you’re ready for the CISSP?</h2>
  <p>There’s no official cut-off for practice tests, and any number someone quotes is a rule of thumb, not an ISC2 figure. Better signs are steady results across all eight domains, no domain far behind the others, and being able to explain why each wrong option is wrong. Someone who scores well on questions they’ve seen before may simply remember them, so mix in new questions from other sources before you book.</p>
  <p>The real exam is computerized adaptive testing with 100 to 150 items in three hours, and you need 700 out of 1000. Our guide on <a href="/how-hard-is-the-cissp-exam/">how hard the CISSP exam is</a> explains how the adaptive format works.</p>

  <h2>How is this different from the real CISSP exam?</h2>
  <p>The real exam adapts its difficulty to your answers, includes advanced item types as well as multiple choice, and uses questions you’ve never seen. This test uses a fixed set of ${total} questions with four options each. Use it to find gaps and to practice reading questions the way ISC2 writes them, especially words like FIRST, BEST and MOST. For that skill, read <a href="/how-to-think-like-a-manager-cissp/">how to think like a manager on the CISSP</a>.</p>

  <h2>How should you use your practice test results?</h2>
  <ol>
    <li>Take a quick 25 question test in study mode to get a baseline across all eight domains.</li>
    <li>For each weak domain, read the lesson, then review its mind maps.</li>
    <li>A few days later, retake only the questions you missed.</li>
    <li>Closer to exam day, switch to exam mode and take the full test in one sitting to practice pacing.</li>
  </ol>
  <p>For a week by week schedule that builds these steps in, follow the <a href="/cissp-study-plan/">CISSP study plan</a>.</p>
</article>
<script src="/assets/practice-test.js" defer></script>`;
}

export function practiceTestDomainsLinks(DOMAINS) {
  return DOMAINS.map((d) => `<a href="/cissp-practice-test/?domain=${d.n}">Domain ${d.n}</a>`).join(', ');
}
export { esc };
