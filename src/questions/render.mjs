// Shared HTML for bank questions (domain Practice tabs and the practice question hub).
// The interactive test renders the same fields in the browser (assets/practice-test.js).
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const L = ['A', 'B', 'C', 'D'];
const DIR = dirname(fileURLToPath(import.meta.url));

export async function loadBanks(DOMAINS) {
  const banks = {};
  for (const d of DOMAINS) {
    const f = join(DIR, `domain-${d.n}.mjs`);
    if (existsSync(f)) banks[d.n] = (await import(f)).default;
  }
  return banks;
}

// One question as static HTML. `num` is the label shown before the stem, `lessonHref` the link for "Read the lesson".
export function questionHtml(q, num, lessonHref) {
  const stem = q.stem.replace(/^<p>/, `<p><strong>${num}.</strong> <span class="q-level q-${q.level}">${q.level === 'hard' ? 'Hard' : 'Medium'}</span> `);
  return `<div class="question">
${stem}
<ol type="A">${q.options.map((o) => `<li>${o}</li>`).join('')}</ol>
<details><summary>Show answer and explanation</summary>
<div class="q-answer">
<p><strong>Answer: ${L[q.answer]}.</strong> ${q.why}</p>
<p class="q-sub">Why the other options are wrong</p>
<ul class="q-wrong">${q.wrong.map((w, k) => (w ? `<li><strong>${L[k]}.</strong> ${w}</li>` : '')).join('')}</ul>
<p class="q-sub">Why this is on the exam</p>
<p>${q.tests}</p>
<p class="q-more">Topic: ${q.topic}. <a href="${lessonHref}">Read the lesson section</a>.</p>
</div>
</details>
</div>`;
}
