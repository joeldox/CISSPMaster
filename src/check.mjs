// Site checks: run after build. node src/check.mjs
// Broken internal links, title/description lengths, one H1 per page, forbidden punctuation and words in readable text.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'src', 'node_modules', 'assets']);
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    if (SKIP.has(n)) continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith('.html')) files.push(p);
  }
})(ROOT);

const BANNED = /\b(delve|landscape|leverag(e|es|ing)|robust|crucial|comprehensive|seamless(ly)?|streamline|elevate|harness|underscores?|intricate|meticulous|ever-evolving|cutting-edge|deep dive|boasts|at its core|game changer|paramount|pivotal|realm|tapestry|multifaceted|utilize|unlock your)\b/i;
const EXCLUDED = /(Infosec Institute|SANS|GIAC|Pluralsight|edX|Coursera|TechExams|Professor Messer|TryHackMe|EC-Council|Destination Certification)/;
let problems = 0;
const report = (f, msg) => { problems++; console.log(`${f.replace(ROOT + '/', '')}: ${msg}`); };

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const rel = f.replace(ROOT + '/', '');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  if (!rel.startsWith('404') && rel !== 'request-training/index.html') {
    const tl = decode(title).length, dl = decode(desc).length;
    if (tl < 40 || tl > 62) report(f, `title length ${tl}: ${decode(title)}`);
    if (dl < 120 || dl > 162) report(f, `description length ${dl}`);
  }
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) report(f, `${h1s} H1 tags`);

  // readable text only
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const [re, name] of [[/—/, 'em dash'], [/–/, 'en dash'], [/;/, 'semicolon'], [/…/, 'ellipsis'], [/→/, 'arrow'], [/[A-Za-z]'[A-Za-z]/, 'straight apostrophe']]) {
    const m = text.match(new RegExp(`.{0,40}${re.source}.{0,40}`));
    if (m && !(name === 'semicolon' && /&\w+;|&#\d+;/.test(m[0]))) report(f, `${name}: "${m[0].trim()}"`);
  }
  const b = text.match(BANNED); if (b) report(f, `banned word "${b[0]}"`);
  const x = text.match(EXCLUDED); if (x) report(f, `excluded name "${x[0]}"`);

  // internal links
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = href.endsWith('/') ? join(ROOT, href, 'index.html') : join(ROOT, href);
    if (!existsSync(target)) report(f, `broken link ${href}`);
  }
}
console.log(problems ? `\n${problems} problem(s) in ${files.length} pages.` : `All ${files.length} pages pass.`);
process.exitCode = problems ? 1 : 0;
