// Shared page shell: head, header, footer, schema.
import { SITE, DOMAINS, GUIDES } from './site.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function layout({ title, description, path, body, schema = [], sidebar = true, current = '', noindex = false, type = 'website', image: customImage = null }) {
  const url = SITE.url + path;
  const robots = SITE.noindex || noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large';
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  const image = customImage ? SITE.url + customImage.url : SITE.url + '/assets/og-image.png';

  const nav = DOMAINS.map((d) => {
    const active = d.slug === current ? ' aria-current="page" class="active"' : '';
    const link = d.ready
      ? `<a href="/${d.slug}/"${active}><span class="num">${d.n}</span>${esc(d.short)}</a>`
      : `<span class="soon"><span class="num">${d.n}</span>${esc(d.short)}<em>soon</em></span>`;
    return `<li>${link}</li>`;
  }).join('');

  const footerDomains = DOMAINS.filter((d) => d.ready).map((d) => `<li><a href="/${d.slug}/">Domain ${d.n}: ${esc(d.name)}</a></li>`).join('');
  const footerGuides = GUIDES.map((g) => `<li><a href="/${g.slug}/">${esc(g.title)}</a></li>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96">
<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#2563eb">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="${customImage ? customImage.w : 1200}">
<meta property="og:image:height" content="${customImage ? customImage.h : 630}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${SITE.updated}">
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/"><i class="logo-mark" aria-hidden="true"></i><b>CISSP<span>MASTER</span></b></a>
    <nav class="top-nav" aria-label="Main">
      <a href="/#domains">Course</a>
      <a href="/cissp-practice-questions/">Practice</a>
      <a href="/cissp-mind-maps/">Mind maps</a>
      <a href="/cissp-study-plan/">Study plan</a>
      <a href="/cissp-exam-cost-and-requirements/">Exam &amp; cost</a>
      <a href="/about/">About</a>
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
    <div class="footer-cols">
      <div class="footer-brand">
        <a class="logo" href="/"><i class="logo-mark" aria-hidden="true"></i><b>CISSP<span>MASTER</span></b></a>
        <p>A free, independent CISSP masterclass. Every lesson, practice question and cheat sheet is free to read. Updated ${SITE.updatedLabel}.</p>
      </div>
      <div><p class="footer-title">The course</p><ul>${footerDomains}</ul></div>
      <div><p class="footer-title">Guides</p><ul>${footerGuides}<li><a href="/about/">About CISSP Master</a></li><li><a href="/request-training/">Compare training options</a></li><li><a href="/cissp-practice-test/">CISSP practice test</a></li><li><a href="/cissp-mind-maps/">CISSP mind maps</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy policy</a></li></ul></div>
    </div>
    <p class="fine">CISSP is a registered certification mark of ISC2, Inc. CISSP Master is not affiliated with, endorsed by, or sponsored by ISC2. Exam details on this site come from ISC2’s published information. Always confirm current exam rules at <a href="https://www.isc2.org/certifications/cissp" target="_blank" rel="noopener">isc2.org</a>.</p>
  </div>
</footer>
<script src="/assets/tabs.js?v=${SITE.updated}" defer></script>
</body>
</html>
`;
}

export { esc };
