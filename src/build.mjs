// Builds the static site into the repo root, which Cloudways serves as public_html.
// Run: node src/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, DOMAINS } from './site.mjs';
import { layout, esc } from './layout.mjs';
import { homeBody, homeFaq, faqHtml, faqSchema, requestBody } from './pages.mjs';
import domain1 from './content/domain-1.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (rel, html) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const content = { 1: domain1 };
const pages = [];

// Home
pages.push('/');
out('index.html', layout({
  title: 'Free CISSP Master Class: Online CISSP Course (2026)',
  description: 'A free CISSP master class covering all 8 ISC2 exam domains with plain language lessons, practice questions and cheat sheets. No signup needed.',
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
  <p class="updated">Last updated ${SITE.updatedLabel}. Based on the ISC2 CISSP exam outline effective April 15, 2024.</p>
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
pages.push('/request-training/');
out('request-training/index.html', layout({
  title: 'Compare CISSP Training Options | CISSP Master',
  description: 'Tell us how and when you want to study for the CISSP and choose which training providers, from live online classes to bootcamps, can contact you.',
  path: '/request-training/',
  sidebar: false,
  body: requestBody(),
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

> A free, independent CISSP master class. Plain language lessons, practice questions and cheat sheets for all eight domains of the ISC2 CISSP exam outline effective April 15, 2024. Not affiliated with ISC2.

## Course
${DOMAINS.filter((d) => d.ready).map((d) => `- [Domain ${d.n}: ${d.name}](${SITE.url}/${d.slug}/): ${d.weight}% of the CISSP exam`).join('\n')}

## Other
- [Compare CISSP training options](${SITE.url}/request-training/)
`);

console.log(`Built ${pages.length} pages.`);
