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
      qs.push({ id: `d${d.n}-${String(i + 1).padStart(3, '0')}`, d: d.n, topic: '', level: 'medium', stem, options: opts, answer: 'ABCD'.indexOf(m[1]), why: det.replace(/^<p>[A-D]\.\s*/, '').replace(/<\/?p>/g, ''), wrong: [null, null, null, null], tests: '', lesson: 'practice' });
    });
  }
  return qs;
}

export const testFaq = [
  { q: 'Is this CISSP practice test free?', a: 'Yes. Every question and explanation is free, with no signup. The test only remembers which questions you’ve seen, and only in your own browser.' },
  { q: 'How many questions are in the CISSP practice test?', a: 'The pool has questions across all eight domains, weighted like the exam, so Domain 1 has the most. You answer as many as you like and stop whenever you want to see your score.' },
  { q: 'How hard are the practice questions?', a: 'They’re written at exam difficulty. Most are scenarios where several options sound right and only one is the BEST answer for the situation, which is how the real CISSP is written.' },
  { q: 'Does a high practice score mean I’ll pass the CISSP?', a: 'Not on its own. Practice scores show your weak domains, but the real exam is adaptive, uses questions you haven’t seen and is scored from 100 to 1000 with 700 to pass.' },
  { q: 'Does the real CISSP exam have unscored questions?', a: 'Yes. ISC2 says every CISSP exam includes 25 unscored pretest items that it is evaluating for future exams. They look like any other question, so answer every item carefully.' },
  { q: 'Are these real CISSP exam questions?', a: 'No. They’re written for this course in the style of the exam. Real CISSP questions are confidential under the ISC2 candidate agreement.' },
];

export function practiceTestBody(questions, DOMAINS) {
  const total = questions.length;
  const domains = DOMAINS.map((d) => ({ n: d.n, name: d.name, weight: d.weight, slug: d.slug }));
  const data = JSON.stringify({ questions, domains }).replace(/</g, '\\u003c');
  const per = DOMAINS.map((d) => `<li>Domain ${d.n}, ${esc(d.name)}: ${questions.filter((q) => q.d === d.n).length} questions</li>`).join('');
  return `
<article class="article practice-test-page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / Practice test</nav>
  <span class="pill">Free practice test</span>
  <h1>Free CISSP practice test</h1>
  <p class="lead">This free CISSP practice test draws from a pool of ${total} exam level questions across all eight domains. You see a running score as you go, you can stop at any point for a score by domain, and every answer explains why the best option wins, why the others lose and why ISC2 asks that kind of question. No signup needed.</p>

  <section class="pt" id="practice-test" aria-live="polite">
    <noscript><p class="pt-note">The interactive test needs JavaScript. You can still work through sample questions with full explanations on each domain’s Practice Questions tab, starting with <a href="/${DOMAINS[0].slug}/#practice">Domain 1</a>.</p></noscript>
    <div class="pt-loading">Loading the practice test.</div>
  </section>
  <script type="application/json" id="pt-data">${data}</script>

  <h2>How does this CISSP practice test work?</h2>
  <p>Press start and questions arrive one at a time in random order, mixed across the domains. Pick an answer, check it, and read the explanation before you move on. Your score so far stays at the top of the screen. When you’ve had enough, end the test to see your result for each domain and review every question you missed. Questions you haven’t seen before come first the next time you visit.</p>
  <p>The pool is weighted like the real exam, so the heavier domains have more questions.</p>
  <ul class="pt-pool">${per}</ul>

  <h2>Why are the questions written this way?</h2>
  <p>The CISSP doesn’t test whether you can recite a definition. It tests whether you can apply a concept to a situation and pick the BEST response when several options are reasonable. That’s why most questions here are short scenarios with a role, a constraint and a qualifier such as FIRST, MOST or PRIMARY, and why the wrong options are things a capable engineer might really do.</p>
  <p>Each explanation has three parts. The first says why the best answer wins. The second says why each other option loses, because understanding the near misses is how you stop falling for them. The third, “Why this is on the exam,” names the skill the question is testing, such as recognizing who owns a risk decision, telling apart two look-alike terms or choosing the first step in a process. Those skills repeat across hundreds of real exam questions, even when the facts change.</p>

  <h2>How hard is this CISSP practice test?</h2>
  <p>It’s meant to feel like the exam, not like a quiz. Questions are marked medium or hard, and most are hard. Expect to miss some even on topics you know well, because the trap is usually in the reading, not the fact. If you find yourself getting a domain wrong because two answers both look right, read <a href="/how-to-think-like-a-manager-cissp/">how to think like a manager on the CISSP</a>, which explains the priority order ISC2 uses.</p>

  <h2>Why do some CISSP questions have two answers that look right?</h2>
  <p>Because that’s how the exam is built. Many CISSP questions offer two or three reasonable actions and ask for the BEST one, and experienced professionals sometimes disagree about which that is. The exam rewards ISC2’s reasoning: people’s safety first, then legal and ethical duty, then governance and process, then the technical fix.</p>
  <p>There’s a second reason. ISC2 says every CISSP exam includes 25 pretest items that are unscored while ISC2 evaluates them for future exams, and you can’t tell which ones they are (<a href="https://www.isc2.org/certifications/computerized-adaptive-testing" target="_blank" rel="noopener">ISC2 adaptive testing FAQ</a>). Some of those questions are still being refined, so a question that feels like it has two right answers may not even count. Answer it as well as you can and move on, because the next one might.</p>
  <p>Where a question in this test has a genuinely arguable alternative, the explanation says so under “Could another answer be argued?” and explains why the keyed answer is still the better choice for the exam.</p>

  <h2>What practice score means you’re ready for the CISSP?</h2>
  <p>There’s no official cut-off for practice tests, and any number someone quotes is a rule of thumb, not an ISC2 figure. Better signs are steady results across all eight domains, no domain far behind the others, and being able to explain why each wrong option is wrong before you open the explanation. The real exam is computerized adaptive testing with 100 to 150 items in three hours, and you need 700 out of 1000. Our guide on <a href="/how-hard-is-the-cissp-exam/">how hard the CISSP exam is</a> explains how the adaptive format works.</p>

  <h2>How should you use your practice test results?</h2>
  <ol>
    <li>Answer at least 25 questions to get a first read on every domain.</li>
    <li>For each domain under 70%, read the lesson, then review its <a href="/cissp-mind-maps/">mind maps</a>.</li>
    <li>Come back a few days later. Fresh questions are served first, so you’re testing understanding, not memory.</li>
    <li>Keep a note of the “Why this is on the exam” skills you miss most. Those patterns matter more than any single fact.</li>
  </ol>
  <p>For a week by week schedule that builds these steps in, follow the <a href="/cissp-study-plan/">CISSP study plan</a>.</p>
</article>
<script src="/assets/practice-test.js" defer></script>`;
}

export function practiceTestDomainsLinks(DOMAINS) {
  return DOMAINS.map((d) => `<a href="/cissp-practice-test/?domain=${d.n}">Domain ${d.n}</a>`).join(', ');
}
export { esc };
