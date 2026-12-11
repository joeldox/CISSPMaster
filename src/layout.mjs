// Shared page shell: head, header, footer, schema.
import { SITE, DOMAINS } from './site.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function layout({ title, description, path, body, schema = [], sidebar = true, current = '' }) {
  const url = SITE.url + path;
  const robots = SITE.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large';
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');

  const nav = DOMAINS.map((d) => {
    const active = d.slug === current ? ' aria-current="page" class="active"' : '';
    const link = d.ready
      ? `<a href="/${d.slug}/"${active}><span class="num">${d.n}</span>${esc(d.short)}</a>`
      : `<span class="soon"><span class="num">${d.n}</span>${esc(d.short)}<em>soon</em></span>`;
    return `<li>${link}</li>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${ld}
</head>
<body>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/"><i class="logo-mark" aria-hidden="true"></i><b>CISSP<span>MASTER</span></b></a>
    <nav class="top-nav" aria-label="Main">
      <a href="/#domains">Course</a>
      <a href="/#exam">The exam</a>
      <a href="/#faq">FAQ</a>
      <a class="btn" href="/request-training/">Live training</a>
    </nav>
  </div>
</header>
${sidebar ? `<div class="wrap with-sidebar">
<aside class="sidebar" aria-label="Course domains">
  <p class="sidebar-title">Free CISSP Master Class</p>
  <ol class="domain-nav">${nav}</ol>
</aside>
<main id="main">${body}</main>
</div>` : `<main id="main">${body}</main>`}
<footer class="site-footer">
  <div class="wrap">
    <p><strong>CISSP Master</strong> is a free, independent CISSP study course. Updated ${SITE.updatedLabel}.</p>
    <p class="fine">CISSP is a registered certification mark of ISC2, Inc. CISSP Master is not affiliated with, endorsed by, or sponsored by ISC2 or any training provider. Exam details on this site come from ISC2’s published exam outline. Always confirm current exam rules at <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">isc2.org</a>.</p>
  </div>
</footer>
<script src="/assets/tabs.js" defer></script>
</body>
</html>
`;
}

export { esc };
