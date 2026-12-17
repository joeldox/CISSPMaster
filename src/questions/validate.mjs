// Validates the practice question bank: node src/questions/validate.mjs [domainNumber]
// Checks structure, counts, answer balance, difficulty mix, copy rules and lesson anchors.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMAINS } from '../site.mjs';

export const TARGETS = { 1: 40, 2: 25, 3: 33, 4: 32, 5: 33, 6: 30, 7: 32, 8: 25 };
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const only = Number(process.argv[2]) || 0;
const BANNED = /\b(delve|crucial|comprehensive|robust|leverage|landscape|navigate|seamless|streamline|elevate|harness|underscore|intricate|meticulous|cutting-edge|deep dive|boasts|unlock your)\b/i;
const EXCLUDED = /\b(Infosec Institute|SANS|GIAC|Pluralsight|edX|Coursera|TechExams|Professor Messer|TryHackMe|EC-Council|Destination Certification)\b/;
let problems = 0;
const fail = (m) => { problems++; console.log('  ' + m); };

for (const d of DOMAINS) {
  if (only && d.n !== only) continue;
  const f = join(ROOT, 'src', 'questions', `domain-${d.n}.mjs`);
  if (!existsSync(f)) { console.log(`Domain ${d.n}: no bank yet`); continue; }
  const bank = (await import(f + `?t=${Date.now()}`)).default;
  console.log(`Domain ${d.n}: ${bank.length} questions (target ${TARGETS[d.n]})`);
  if (bank.length !== TARGETS[d.n]) fail(`count ${bank.length}, expected ${TARGETS[d.n]}`);
  const page = join(ROOT, d.slug, 'index.html');
  const ids = existsSync(page) ? new Set([...readFileSync(page, 'utf8').matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1])) : null;
  const seen = new Set();
  const pos = [0, 0, 0, 0];
  const lv = { medium: 0, hard: 0 };
  bank.forEach((q, i) => {
    const tag = `#${i + 1} ${q.id || ''}`;
    for (const k of ['id', 'topic', 'level', 'stem', 'options', 'answer', 'why', 'wrong', 'tests', 'lesson']) if (q[k] === undefined || q[k] === '') fail(`${tag}: missing ${k}`);
    if (!new RegExp(`^d${d.n}-\\d{3}$`).test(q.id || '')) fail(`${tag}: id must look like d${d.n}-001`);
    if (seen.has(q.id)) fail(`${tag}: duplicate id`); seen.add(q.id);
    if (!Array.isArray(q.options) || q.options.length !== 4) fail(`${tag}: needs exactly 4 options`);
    if (!(q.answer >= 0 && q.answer <= 3)) fail(`${tag}: answer must be 0 to 3`); else pos[q.answer]++;
    if (!Array.isArray(q.wrong) || q.wrong.length !== 4) fail(`${tag}: wrong must have 4 entries`);
    else q.wrong.forEach((w, k) => { if (k === q.answer ? w !== null : !w) fail(`${tag}: wrong[${k}] ${k === q.answer ? 'must be null (correct option)' : 'needs an explanation'}`); });
    if (!['medium', 'hard'].includes(q.level)) fail(`${tag}: level must be medium or hard`); else lv[q.level]++;
    if (ids && q.lesson && !ids.has(q.lesson)) fail(`${tag}: lesson anchor "${q.lesson}" not found on the domain page`);
    const text = [q.stem, ...(q.options || []), q.why, ...(q.wrong || []).filter(Boolean), q.tests, q.topic, q.debate || ''].join(' ');
    const plain = text.replace(/<[^>]+>/g, ' ');
    if (/[—–…→]/.test(plain)) fail(`${tag}: dash, ellipsis or arrow in text`);
    if (/;/.test(plain.replace(/&[a-z#0-9]+;/gi, ''))) fail(`${tag}: semicolon in text`);
    if (/[A-Za-z]'[A-Za-z]/.test(plain)) fail(`${tag}: straight apostrophe, use ’`);
    if (BANNED.test(plain)) fail(`${tag}: banned word "${plain.match(BANNED)[0]}"`);
    if (EXCLUDED.test(plain)) fail(`${tag}: excluded name`);
    if (/all of the above|none of the above/i.test(text)) fail(`${tag}: no all/none of the above`);
    const lens = (q.options || []).map((o) => o.replace(/<[^>]+>/g, '').length);
    if (lens.length === 4 && lens[q.answer] === Math.max(...lens) && lens[q.answer] > 1.6 * Math.min(...lens.filter((_, k) => k !== q.answer).concat(999))) {/* long-answer giveaway check handled in balance report */}
  });
  const longest = bank.filter((q) => { const l = q.options.map((o) => o.replace(/<[^>]+>/g, '').length); return l[q.answer] === Math.max(...l); }).length;
  console.log(`  answers A/B/C/D: ${pos.join('/')}, levels hard/medium: ${lv.hard}/${lv.medium}, correct option is the longest in ${longest}/${bank.length}`);
  const n = bank.length;
  if (n && Math.max(...pos) - Math.min(...pos) > Math.ceil(n * 0.12)) fail(`answer positions unbalanced (${pos.join('/')})`);
  if (n && lv.hard / n < 0.6) fail(`only ${lv.hard}/${n} hard, need at least 60%`);
  if (n && longest / n > 0.4) fail(`correct option is the longest too often (${longest}/${n}), vary option lengths`);
}
console.log(problems ? `${problems} problem(s)` : 'Question bank OK');
process.exitCode = problems ? 1 : 0;
