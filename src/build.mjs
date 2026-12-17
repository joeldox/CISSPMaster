// Builds the static site into the repo root, which Cloudways serves as public_html.
// Run: node src/build.mjs
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, DOMAINS, GUIDES, SOURCES, OUTLINE } from './site.mjs';
import { layout, esc } from './layout.mjs';
import { mindmapBody, mindmapHubBody, hubFaq } from './mindmap.mjs';
import { extractQuestions, practiceTestBody, testFaq } from './practice-test.mjs';
import { loadBanks, questionHtml } from './questions/render.mjs';
import { readFileSync } from 'node:fs';
import { homeBody, homeFaq, faqHtml, faqSchema, requestBody, aboutBody, notFoundBody, privacyBody, contactBody } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (rel, html) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const SRC = dirname(fileURLToPath(import.meta.url));
const NEXT = (await import(join(SRC, 'content', 'outline-2027.mjs'))).default;

// Load every domain lesson that exists. A domain is "ready" when its content file is present.
const content = {};
for (const d of DOMAINS) {
  const f = join(SRC, 'content', `domain-${d.n}.mjs`);
  if (existsSync(f)) content[d.n] = (await import(f)).default;
  d.ready = Boolean(content[d.n]);
}
// Mind maps (src/mindmaps/domain-N.mjs). PNG copies come from src/render-mindmaps.mjs.
const MAPS = [];
for (const d of DOMAINS) {
  const f = join(SRC, 'mindmaps', `domain-${d.n}.mjs`);
  if (existsSync(f)) for (const m of (await import(f)).default) MAPS.push({ ...m, d });
}
const pngManifest = existsSync(join(SRC, '..', 'assets', 'mindmaps', 'manifest.json'))
  ? JSON.parse(readFileSync(join(SRC, '..', 'assets', 'mindmaps', 'manifest.json'), 'utf8')) : {};
// Practice question bank (src/questions/domain-N.mjs). When a domain has one, its Practice tab is built from it.
const BANKS = await loadBanks(DOMAINS);
// Load supporting articles listed in GUIDES.
const articles = [];
for (const g of GUIDES) {
  const f = join(SRC, 'articles', `${g.slug}.mjs`);
  if (existsSync(f)) articles.push((await import(f)).default);
}
const readyGuides = GUIDES.filter((g) => articles.some((a) => a.slug === g.slug));
GUIDES.splice(0, GUIDES.length, ...readyGuides);

const pages = [];

// Home
pages.push('/');
out('index.html', layout({
  title: 'Free CISSP Masterclass: Online CISSP Master Class 2026',
  description: 'A free CISSP masterclass covering all 8 ISC2 exam domains with plain language lessons, 250 practice questions and cheat sheets. No signup or videos.',
  path: '/',
  sidebar: false,
  body: homeBody(),
  schema: [
    {
      '@context': 'https://schema.org', '@type': 'Course',
      name: 'Free CISSP Master Class',
      description: 'A free online CISSP course covering the eight domains of the ISC2 CISSP exam outline.',
      url: SITE.url + '/',
      isAccessibleForFree: true,
      provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT60H' },
    },
    faqSchema(homeFaq),
  ],
}));

// Domain pages
for (const d of DOMAINS.filter((x) => x.ready)) {
  const c = content[d.n];
  const path = `/${d.slug}/`;
  pages.push(path);
  const i = DOMAINS.indexOf(d);
  const prev = DOMAINS[i - 1];
  const next = DOMAINS[i + 1];

  // Key Concepts: add ids to each H2, a jump-to-topic list at the top and primary sources at the end.
  const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  for (const t of c.tabs.filter((x) => x.id === 'concepts')) {
    if (NEXT[d.n]) t.html += `\n<h2>What changes in Domain ${d.n} for the April 2027 outline?</h2>\n${NEXT[d.n]}\n<p>Source: <a href="${OUTLINE.news}" target="_blank" rel="noopener">ISC2’s 2027 CISSP exam outline announcement</a>. If you test before April 15, 2027, this section is background reading. See our <a href="/cissp-2027-exam-outline-changes/">2027 outline guide</a> for the full comparison.</p>`;
    const dm = MAPS.filter((m) => m.d.n === d.n);
    const mapsLine = dm.length ? `<p class="mm-line">Prefer to see it visually? Domain ${d.n} mind maps: ${dm.map((m) => `<a href="/cissp-mind-maps/${m.slug}/">${esc(m.center)}</a>`).join(', ')}.</p>` : '';
    const toc = [];
    const used = new Set();
    let html = t.html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
      let id = slugify(inner); while (used.has(id)) id += '-2'; used.add(id);
      toc.push(`<li><a href="#${id}">${inner}</a></li>`);
      return `<h2 id="${id}">${inner}</h2>`;
    });
    const src = (SOURCES[d.n] || []).map(([title, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${esc(title)}</a></li>`).join('');
    t.html = `${mapsLine}<nav class="toc" aria-label="Topics in this lesson"><p class="toc-title">Jump to a topic</p><ol>${toc.join('')}</ol></nav>${html}`
      + (src ? `<h2 id="sources">Sources and further reading</h2><p>The primary documents behind this lesson, for when you want the original wording.</p><ul class="sources">${src}</ul><p>Stuck on a term? The <a href="/cissp-glossary/">CISSP glossary</a> defines the key acronyms from all eight domains, and the <a href="/cissp-practice-questions/">practice question hub</a> has a sample from every domain.</p>` : '');
  }

  for (const t of c.tabs.filter((x) => x.id === 'practice')) {
    const bank = BANKS[d.n];
    if (bank) {
      t.html = `<h2>Domain ${d.n} practice questions</h2>
<p>These 15 questions are written for this course at exam difficulty. Answer each one before you open the explanation. Every explanation covers why the best answer wins, why each other option loses and why ISC2 asks this kind of question.</p>
${bank.slice(0, 15).map((q, i) => questionHtml(q, i + 1, `#${q.lesson}`)).join('\n')}`;
    }
    const n = bank ? bank.length : (t.html.match(/class="question"/g) || []).length;
    t.html = t.html.replace(/(<h2>[^<]*<\/h2>)/, `$1\n<p class="callout">Want a running score? Practice all ${n} Domain ${d.n} questions in the <a href="/cissp-practice-test/?domain=${d.n}">interactive practice test</a>, or mix all eight domains in the <a href="/cissp-practice-test/">full CISSP practice test</a>.</p>`);
  }
  const tabList = c.tabs.map((t, k) =>
    `<button role="tab" id="tab-${t.id}" aria-controls="${t.id}" aria-selected="${k === 0}">${esc(t.label)}</button>`).join('');
  const panels = c.tabs.map((t) =>
    `<section role="tabpanel" id="${t.id}" aria-labelledby="tab-${t.id}" class="panel">${t.html}</section>`).join('\n');

  const pager = `<nav class="pager" aria-label="Domains">
    ${prev ? `<a href="/${prev.slug}/">Domain ${prev.n}: ${esc(prev.name)}</a>` : '<span></span>'}
    ${next ? (next.ready ? `<a class="next" href="/${next.slug}/">Domain ${next.n}: ${esc(next.name)}</a>` : `<span class="next soon">Domain ${next.n}: ${esc(next.name)} (coming soon)</span>`) : '<span></span>'}
  </nav>`;

  const body = `
<article class="lesson">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / Domain ${d.n}</nav>
  <span class="pill">Domain ${d.n} · ${d.weight}% of the exam</span>
  <h1>${esc(c.h1)}</h1>
  ${c.intro}
  <div class="tabs">
    <div role="tablist" aria-label="Domain ${d.n} sections">${tabList}</div>
    ${panels}
  </div>
  <section class="cta-band small">
    <h2>Want an instructor for Domain ${d.n}?</h2>
    <p>Tell us how and when you want to learn and choose which CISSP training providers can reach out.</p>
    <a class="btn" href="/request-training/">Compare training options</a>
  </section>
  <section class="faq">
    <h2>Domain ${d.n} FAQ</h2>
    ${faqHtml(c.faq)}
  </section>
  <p class="updated">Last updated ${SITE.updatedLabel}. Based on the ISC2 CISSP exam outline effective April 15, 2024, in use through April 14, 2027. Under the <a href="${OUTLINE.news}" target="_blank" rel="noopener">new outline starting April 15, 2027</a>, ${d.name2027 ? `this domain is renamed ${esc(d.name2027)} and` : 'this domain'} weighs ${d.w2027}%. ${c.tabs[3].html.match(/class="question"/g)?.length || 0} practice questions on this page.</p>
  ${pager}
</article>`;

  out(`${d.slug}/index.html`, layout({
    title: c.metaTitle,
    description: c.description,
    path,
    current: d.slug,
    body,
    schema: [
      {
        '@context': 'https://schema.org', '@type': 'LearningResource',
        name: c.h1, description: c.description, url: SITE.url + path,
        isAccessibleForFree: true, learningResourceType: 'Course module',
        educationalLevel: 'Professional', inLanguage: 'en',
        dateModified: SITE.updated,
        isPartOf: { '@type': 'Course', name: 'Free CISSP Master Class', url: SITE.url + '/' },
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CISSP Master Class', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: `Domain ${d.n}`, item: SITE.url + path },
        ],
      },
      faqSchema(c.faq),
    ],
  }));
}

// Request training

out('request-training/index.html', layout({
  title: 'Compare CISSP Training Options | CISSP Master',
  description: 'Tell us how and when you want to study for the CISSP and choose which training providers, from live online classes to bootcamps, can contact you.',
  path: '/request-training/',
  sidebar: false,
  noindex: true,
  body: requestBody(),
}));

// Link the first plain-text mention of each ready domain in an article body (outside links and headings).
function linkDomains(html) {
  const parts = html.split(/(<a\b[\s\S]*?<\/a>|<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>|<[^>]+>)/);
  const done = new Set(html.match(/href="\/domain-(\d)-/g)?.map((m) => m.match(/\d/)[0]) || []);
  return parts.map((part, i) => {
    if (i % 2 === 1) return part; // tags, links, headings
    return part.replace(/\bDomain ([1-8])\b/g, (m, n) => {
      const d = DOMAINS[n - 1];
      if (done.has(n) || !d.ready) return m;
      done.add(n);
      return `<a href="/${d.slug}/">${m}</a>`;
    });
  }).join('');
}

// Articles
const byslug = Object.fromEntries(articles.map((a) => [a.slug, a]));
for (const a of articles) {
  const path = `/${a.slug}/`;
  pages.push(path);
  const related = (a.related || []).filter((r) => byslug[r]).map((r) => {
    const g = GUIDES.find((x) => x.slug === r);
    return `<a class="card" href="/${r}/"><span class="card-title">${esc(g ? g.title : byslug[r].h1)}</span>${g ? `<span class="card-weight">${esc(g.blurb)}</span>` : ''}<span class="card-go"><span>Read the guide</span></span></a>`;
  }).join('');
  const body = `
<article class="article">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / ${esc(a.pill)}</nav>
  <span class="pill">${esc(a.pill)}</span>
  <h1>${esc(a.h1)}</h1>
  ${a.lead}
  ${linkDomains(a.body)}
  <section class="cta-band small">
    <h2>Start the free CISSP masterclass</h2>
    <p>Eight domains of written lessons, practice questions with explanations and a cheat sheet for each. No signup.</p>
    <a class="btn" href="/${DOMAINS[0].slug}/">Start with Domain 1</a>
  </section>
  <section class="faq">
    <h2>Frequently asked questions</h2>
    ${faqHtml(a.faq)}
  </section>
  ${related ? `<section class="related"><h2>Related guides</h2><div class="cards">${related}</div></section>` : ''}
  <p class="updated">Last updated ${SITE.updatedLabel}.</p>
</article>`;
  out(`${a.slug}/index.html`, layout({
    title: a.metaTitle, description: a.description, path, sidebar: false, type: 'article', body,
    schema: [
      {
        '@context': 'https://schema.org', '@type': 'Article',
        headline: a.h1, description: a.description, url: SITE.url + path,
        image: SITE.url + '/assets/og-image.png',
        dateModified: SITE.updated, datePublished: SITE.updated, inLanguage: 'en',
        author: { '@type': 'Organization', name: SITE.name, url: SITE.url + '/about/' },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: SITE.url + '/apple-touch-icon.png' } },
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CISSP Master Class', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: a.pill, item: SITE.url + path },
        ],
      },
      faqSchema(a.faq),
      ...glossarySchema(a, path),
    ],
  }));
}

// A DefinedTermSet for pages that hold a <dl class="glossary">.
function glossarySchema(a, path) {
  if (!a.body.includes('class="glossary"')) return [];
  const strip = (h) => h.replace(/<a\b[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const terms = [...a.body.matchAll(/<dt id="([^"]+)">([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map(([, id, t, d]) => ({
    '@type': 'DefinedTerm', name: strip(t), description: strip(d), url: `${SITE.url}${path}#${id}`,
  }));
  return [{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: a.h1, url: SITE.url + path, hasDefinedTerm: terms }];
}

for (const m of MAPS) {
  const path = `/cissp-mind-maps/${m.slug}/`;
  pages.push(path);
  const png = pngManifest[m.slug] ? { url: `/assets/mindmaps/${m.slug}.png`, w: pngManifest[m.slug].w, h: pngManifest[m.slug].h } : null;
  out(`cissp-mind-maps/${m.slug}/index.html`, layout({
    title: m.metaTitle, description: m.description, path, sidebar: false, type: 'article', image: png,
    body: mindmapBody(m, m.d, MAPS.filter((x) => x.d.n === m.d.n), png),
    schema: [
      {
        '@context': 'https://schema.org', '@type': 'Article', headline: m.h1, description: m.description, url: SITE.url + path,
        image: png ? SITE.url + png.url : SITE.url + '/assets/og-image.png',
        dateModified: SITE.updated, datePublished: SITE.updated, inLanguage: 'en',
        author: { '@type': 'Organization', name: SITE.name, url: SITE.url + '/about/' },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: SITE.url + '/apple-touch-icon.png' } },
        about: { '@type': 'Thing', name: `CISSP Domain ${m.d.n}: ${m.d.name}` },
      },
      ...(png ? [{ '@context': 'https://schema.org', '@type': 'ImageObject', contentUrl: SITE.url + png.url, name: m.h1, description: m.description, width: png.w, height: png.h }] : []),
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CISSP Master Class', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'CISSP mind maps', item: SITE.url + '/cissp-mind-maps/' },
          { '@type': 'ListItem', position: 3, name: m.center, item: SITE.url + path },
        ],
      },
      faqSchema(m.faq),
    ],
  }));
}

if (MAPS.length) {
  pages.push('/cissp-mind-maps/');
  out('cissp-mind-maps/index.html', layout({
    title: `Free CISSP Mind Maps for All 8 Domains (${MAPS.length} Maps)`,
    description: `${MAPS.length} free CISSP mind maps covering all eight ISC2 domains, from risk management to secure coding. View each topic on one page or download it to print.`,
    path: '/cissp-mind-maps/', sidebar: false, type: 'website',
    body: mindmapHubBody(DOMAINS, MAPS, pngManifest),
    schema: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'CISSP mind maps', url: SITE.url + '/cissp-mind-maps/',
        mainEntity: { '@type': 'ItemList', itemListElement: MAPS.map((m, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/cissp-mind-maps/${m.slug}/`, name: m.h1 })) } },
      faqSchema(hubFaq),
    ],
  }));
}

// Practice test (interactive, questions pulled from the domain practice tabs)
{
  const qs = DOMAINS.some((d) => BANKS[d.n])
    ? DOMAINS.flatMap((d) => (BANKS[d.n] || []).map((q) => ({ ...q, d: d.n })))
    : extractQuestions(content, DOMAINS);
  pages.push('/cissp-practice-test/');
  out('cissp-practice-test/index.html', layout({
    title: 'Free CISSP Practice Test: Score Yourself by Domain',
    description: `Free CISSP practice test with ${qs.length} questions, explanations and a score for each of the eight domains. Study mode or timed exam mode, no signup.`,
    path: '/cissp-practice-test/', sidebar: false, type: 'website',
    body: practiceTestBody(qs, DOMAINS).replace('<script src="/assets/practice-test.js" defer></script>', `<section class="faq narrow-faq"><h2>Frequently asked questions</h2>${faqHtml(testFaq)}</section><script src="/assets/practice-test.js?v=${SITE.updated}" defer></script>`),
    schema: [
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Free CISSP practice test', url: SITE.url + '/cissp-practice-test/',
        applicationCategory: 'EducationalApplication', operatingSystem: 'Any (runs in a web browser)', isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: `An interactive CISSP practice test with ${qs.length} questions across all eight ISC2 domains, with explanations and per-domain scoring.`,
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CISSP Master Class', item: SITE.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Practice test', item: SITE.url + '/cissp-practice-test/' } ] },
      faqSchema(testFaq),
    ],
  }));
}

// About
pages.push('/about/');
out('about/index.html', layout({
  title: 'About CISSP Master: A Free, Independent CISSP Course',
  description: 'Who CISSP Master is for, how the free CISSP masterclass is written and kept current, how the site is funded, and its independence from ISC2.',
  path: '/about/', sidebar: false, body: aboutBody(),
  schema: [{ '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: SITE.url + '/apple-touch-icon.png', description: 'A free, independent CISSP masterclass.' }],
}));

// Privacy and contact
pages.push('/privacy/');
out('privacy/index.html', layout({
  title: 'Privacy Policy | CISSP Master Free CISSP Course',
  description: 'What CISSP Master collects, why, and who sees it. Reading the free course needs nothing, and training requests go only to the providers you choose.',
  path: '/privacy/', sidebar: false, body: privacyBody(),
}));
pages.push('/contact/');
out('contact/index.html', layout({
  title: 'Contact CISSP Master | Free CISSP Masterclass',
  description: 'Send CISSP Master a question, report a mistake in a CISSP lesson or practice question, or ask to see or delete personal details you sent us.',
  path: '/contact/', sidebar: false, body: contactBody(),
}));

// 404
out('404.html', layout({
  title: 'Page not found | CISSP Master', description: 'This page doesn’t exist. Go to the free CISSP masterclass.',
  path: '/404.html', sidebar: false, noindex: true, body: notFoundBody(),
}));

// sitemap, robots, llms.txt
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${SITE.updated}</lastmod></url>`).join('\n')}
</urlset>
`);

out('robots.txt', SITE.noindex
  ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\nDisallow: /src/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

out('llms.txt', `# ${SITE.name}

> A free, independent CISSP master class. Plain language lessons, practice questions and cheat sheets for all eight domains of the ISC2 CISSP exam outline effective April 15, 2024, which ISC2 uses through April 14, 2027. A new outline with updated domain weights takes effect April 15, 2027. Not affiliated with ISC2.

## Course
${DOMAINS.filter((d) => d.ready).map((d) => `- [Domain ${d.n}: ${d.name}](${SITE.url}/${d.slug}/): ${d.weight}% of the CISSP exam (${d.w2027}% from April 15, 2027)`).join('\n')}

## Guides
${articles.map((a) => `- [${a.h1}](${SITE.url}/${a.slug}/): ${a.description}`).join('\n')}

## Tools
- [Free CISSP practice test](${SITE.url}/cissp-practice-test/): interactive quiz with per-domain scoring, study mode and timed exam mode

## Mind maps
- [CISSP mind maps for all 8 domains](${SITE.url}/cissp-mind-maps/)
${MAPS.map((m) => `- [${m.h1}](${SITE.url}/cissp-mind-maps/${m.slug}/): Domain ${m.d.n}`).join('\n')}

## About
- [About CISSP Master](${SITE.url}/about/)
`);

console.log(`Built ${pages.length} pages.`);
