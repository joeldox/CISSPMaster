// Practice question hub. Built from the domain lesson files so counts and samples never drift.
// Readable copy rules: curly apostrophes, no dashes as clause punctuation, no semicolons.
import { existsSync } from 'node:fs';
import { DOMAINS } from '../site.mjs';

const here = new URL('../content/', import.meta.url);
const rows = [];
for (const d of DOMAINS) {
  const f = new URL(`domain-${d.n}.mjs`, here);
  if (!existsSync(f)) continue;
  const c = (await import(f.href)).default;
  const practice = c.tabs.find((t) => t.id === 'practice').html;
  const qs = practice.match(/<div class="question">[\s\S]*?<\/details>\s*<\/div>/g) || [];
  const sample = (qs[0] || '').replace(/<strong>\d+\.<\/strong>/, `<strong>Domain ${d.n}.</strong>`);
  rows.push({ d, count: qs.length, sample });
}
const total = rows.reduce((n, r) => n + r.count, 0);
const link = (d, text) => `<a href="/${d.slug}/#practice">${text}</a>`;

export default {
  slug: 'cissp-practice-questions',
  metaTitle: `Free CISSP Practice Questions With Answers (${total})`,
  description: `${total} free CISSP practice questions with explained answers, 15 for each of the eight ISC2 domains. Try a sample from every domain, no signup needed.`,
  h1: 'Free CISSP practice questions with explanations',
  pill: 'Practice questions',
  lead: `<p class="lead">CISSP Master has ${total} free CISSP practice questions, ${rows[0]?.count || 15} for each of the eight domains of the ISC2 exam, and every answer explains why the right option wins and why the tempting one doesn’t. There’s no signup and no score tracking. Try one question from each domain below, then work through the full set on each domain page.</p>`,
  body: `
<p class="callout">Want to be scored? The <a href="/cissp-practice-test/">free CISSP practice test</a> runs these questions as an interactive quiz, in study mode or timed exam mode, and gives you a score for every domain.</p>

<h2>Where are the CISSP practice questions for each domain?</h2>
<p>Each domain page has a Practice Questions tab. The table links straight to it, and the weight column shows how much of the exam each domain covers through April 14, 2027, so you can see where extra practice pays off.</p>
<table>
<thead><tr><th>Domain</th><th>Exam weight</th><th>Questions</th></tr></thead>
<tbody>
${rows.map((r) => `<tr><td>${link(r.d, `Domain ${r.d.n}: ${r.d.name}`)}</td><td>${r.d.weight}%</td><td>${r.count}</td></tr>`).join('\n')}
</tbody>
</table>
<p>Domain 1 carries the most weight, and its questions also teach the manager mindset the rest of the exam expects, so it’s the best place to start. If you’re testing on or after April 15, 2027, the weights change under the new ISC2 outline. The <a href="/cissp-2027-exam-outline-changes/">2027 outline guide</a> has the new figures.</p>

<h2>Can you try a CISSP question from every domain?</h2>
<p>Here’s the first question from each domain’s practice set. Answer it before you open the explanation, and note which domains feel shaky. That’s a quick way to decide where to start studying.</p>
${rows.map((r) => r.sample).join('\n')}
<p>Got most of these right? Move on to the full sets. Missed several? Read the Key Concepts tab for those domains first, then come back to the questions.</p>

<h2>How should you use CISSP practice questions?</h2>
<p>Use them to learn first and to score yourself second. The explanation is where the learning happens, especially on questions you got right by guessing.</p>
<ol>
<li>Read the whole question and underline the qualifier, such as FIRST, BEST, MOST or LEAST. It usually decides the answer.</li>
<li>Pick your answer before you look at the explanation, even if you’re unsure.</li>
<li>Read the explanation for every question, right or wrong, and check that your reasoning matched.</li>
<li>Write down the concept behind each miss, not the answer letter. You’re training judgment, and the real exam won’t repeat the question.</li>
<li>Come back to the domains you missed after a few days and try the set again.</li>
</ol>
<p>The most common mistake is choosing the most technical answer. CISSP questions are written from a security manager’s point of view, so the right answer often deals with risk, policy or people before it touches a firewall. Our guide on <a href="/how-to-think-like-a-manager-cissp/">how to think like a manager for the CISSP</a> walks through that habit with worked examples.</p>

<h2>Are these the same as real CISSP exam questions?</h2>
<p>No. They’re written for this course in the style of the exam. Real CISSP questions are confidential, and candidates agree not to share them, so anyone selling “real exam questions” is either lying or asking you to break the ISC2 candidate agreement. Avoid them.</p>
<p>The real exam also mixes in advanced item types beyond standard multiple choice, and it uses computerized adaptive testing (CAT), so the difficulty moves with your answers. You’ll see 100 to 150 items in three hours. The <a href="/cissp-exam-cost-and-requirements/">exam cost and requirements guide</a> covers the full format, and ISC2 publishes the official details on its <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">CISSP certification page</a>.</p>

<h2>How many practice questions should you do before the CISSP?</h2>
<p>There’s no magic number. What matters is that your results are steady across all eight domains and that you can explain why each wrong option is wrong. Someone who works through every question here and reviews every explanation is better prepared than someone who clicks through thousands of questions without reading why.</p>
<p>A sensible approach is to finish this set, then add a separate question bank for volume once your weak domains are clear. Keep practicing in mixed sets during the last two weeks, because the real exam jumps between domains. The <a href="/cissp-study-plan/">12 week CISSP study plan</a> shows where practice fits week by week.</p>

<h2>What should you do after a bad practice score?</h2>
<p>Look at which domain the misses came from before you do anything else. A low score spread evenly across domains usually means a reading habit problem, such as skipping qualifiers or answering like an engineer. Misses bunched in one domain mean a content gap, and the fix is that domain’s lesson. For terms you keep mixing up, the <a href="/cissp-glossary/">CISSP glossary</a> gives a quick plain language definition with a link to the full lesson.</p>`,
  faq: [
    { q: 'Are these CISSP practice questions free?', a: `Yes. All ${total} questions and explanations are free to read with no signup or login. They’re part of the free CISSP Master course.` },
    { q: 'How many questions are on the real CISSP exam?', a: 'The CISSP exam uses computerized adaptive testing with 100 to 150 items in three hours. You need a scaled score of 700 out of 1000 to pass.' },
    { q: 'Are these real CISSP exam questions?', a: 'No. They’re written for this course in the style of the exam. Real exam questions are confidential under the ISC2 candidate agreement, so avoid anyone who claims to sell them.' },
    { q: 'Which CISSP domain should I practice first?', a: 'Start with Domain 1, Security and Risk Management. It’s the heaviest domain through April 2027, and its questions teach the manager mindset the rest of the exam assumes.' },
    { q: 'Do the practice questions match the 2027 CISSP outline?', a: 'They follow the current outline effective April 15, 2024, which ISC2 uses through April 14, 2027. The new outline keeps the same eight domains and mostly adds named technologies, and we’ll update the questions before the switch.' },
  ],
  related: ['how-to-think-like-a-manager-cissp', 'cissp-study-plan', 'how-hard-is-the-cissp-exam'],
};
