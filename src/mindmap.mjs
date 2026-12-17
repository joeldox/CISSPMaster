// Mind map rendering: turns a map's data (center, branches, items) into an inline SVG,
// plus the page body that goes around it. Pages are built by build.mjs.
import { esc } from './layout.mjs';

const PALETTE = ['#2563eb', '#7c3aed', '#0891b2', '#db2777', '#ea580c', '#16a34a', '#4f46e5', '#0d9488'];

// Greedy word wrap by character count. Good enough for a known font at a fixed size.
function wrap(text, max) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if (!line) line = w;
    else if ((line + ' ' + w).length <= max) line += ' ' + w;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

export function mindmapSvg(map) {
  const W = 1280;
  const cx = W / 2;
  const CENTER_W = 200;
  const BR_W = 178, BR_GAP = 46;          // branch box width, gap from center box
  const LEAF_W = 250, LEAF_GAP = 40;      // leaf box width, gap from branch box
  const LH = 17;                          // line height for leaf text
  const BLOCK_GAP = 26, LEAF_SPACING = 10;

  const branches = map.branches.map((b, i) => {
    const color = PALETTE[i % PALETTE.length];
    const labelLines = wrap(b.label, 18);
    const brH = labelLines.length * 18 + 22;
    const leaves = b.items.map((t) => {
      const lines = wrap(t, 32);
      return { lines, h: lines.length * LH + 16 };
    });
    const leavesH = leaves.reduce((n, l) => n + l.h, 0) + LEAF_SPACING * (leaves.length - 1);
    return { ...b, color, labelLines, brH, leaves, blockH: Math.max(brH, leavesH), leavesH };
  });

  // Split into right and left sides so the leaf totals are as even as possible, keeping order.
  const total = branches.reduce((n, b) => n + b.blockH, 0);
  let acc = 0, k = 0, best = Infinity;
  for (let i = 1; i < branches.length; i++) {
    acc += branches[i - 1].blockH;
    const diff = Math.abs(total - 2 * acc);
    if (diff < best) { best = diff; k = i; }
  }
  if (branches.length === 1) k = 1;
  const sides = [branches.slice(0, k), branches.slice(k)];
  const sideH = sides.map((s) => s.reduce((n, b) => n + b.blockH, 0) + BLOCK_GAP * Math.max(0, s.length - 1));
  const H = Math.max(...sideH, 260) + 80;
  const cy = H / 2;

  const centerLines = wrap(map.center, 16);
  const centerH = centerLines.length * 24 + 34;

  let out = '';
  const path = (x1, y1, x2, y2, color, wdt) => {
    const mx = (x1 + x2) / 2;
    return `<path d="M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${wdt}" stroke-opacity="0.55"/>`;
  };

  sides.forEach((side, s) => {
    const dir = s === 0 ? 1 : -1;
    let y = cy - sideH[s] / 2;
    for (const b of side) {
      const by = y + b.blockH / 2; // branch center y
      const bx = dir === 1 ? cx + CENTER_W / 2 + BR_GAP : cx - CENTER_W / 2 - BR_GAP - BR_W;
      const fromX = cx + dir * (CENTER_W / 2);
      out += path(fromX, cy, dir === 1 ? bx : bx + BR_W, by, b.color, 3);
      // leaves
      let ly = by - b.leavesH / 2;
      const lx = dir === 1 ? bx + BR_W + LEAF_GAP : bx - LEAF_GAP - LEAF_W;
      for (const leaf of b.leaves) {
        const lcy = ly + leaf.h / 2;
        out += path(dir === 1 ? bx + BR_W : bx, by, dir === 1 ? lx : lx + LEAF_W, lcy, b.color, 2);
        out += `<rect x="${lx}" y="${ly}" width="${LEAF_W}" height="${leaf.h}" rx="9" fill="#fff" stroke="${b.color}" stroke-opacity="0.45"/>`;
        out += `<rect x="${dir === 1 ? lx : lx + LEAF_W - 4}" y="${ly + 6}" width="4" height="${leaf.h - 12}" rx="2" fill="${b.color}"/>`;
        out += `<text x="${lx + (dir === 1 ? 14 : 12)}" y="${ly + 8 + LH - 4}" font-size="13" fill="#2b3245">${leaf.lines.map((l, i) => `<tspan x="${lx + (dir === 1 ? 14 : 12)}" dy="${i ? LH : 0}">${esc(l)}</tspan>`).join('')}</text>`;
        ly += leaf.h + LEAF_SPACING;
      }
      // branch box on top of its connectors
      out += `<rect x="${bx}" y="${by - b.brH / 2}" width="${BR_W}" height="${b.brH}" rx="12" fill="${b.color}"/>`;
      out += `<text x="${bx + BR_W / 2}" y="${by - b.brH / 2 + 11 + 14}" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">${b.labelLines.map((l, i) => `<tspan x="${bx + BR_W / 2}" dy="${i ? 18 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
      y += b.blockH + BLOCK_GAP;
    }
  });

  const center = `<rect x="${cx - CENTER_W / 2}" y="${cy - centerH / 2}" width="${CENTER_W}" height="${centerH}" rx="18" fill="url(#mmg)"/>`
    + `<text x="${cx}" y="${cy - centerH / 2 + 17 + 19}" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">${centerLines.map((l, i) => `<tspan x="${cx}" dy="${i ? 24 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
  const id = `mm-${map.slug}`;
  return `<svg class="mindmap-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}-t" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, system-ui, sans-serif">`
    + `<title id="${id}-t">${esc(map.h1)}</title>`
    + `<defs><linearGradient id="mmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`
    + `<rect width="${W}" height="${H}" fill="#f8f9fc"/>`
    + out + center
    + `<text x="${W - 16}" y="${H - 14}" font-size="12" fill="#5f6b85" text-anchor="end">cisspmaster.com</text>`
    + `</svg>`;
}

// Page body for one mind map. `d` is the domain from DOMAINS, `siblings` the other maps in that domain.
export function mindmapBody(map, d, siblings, png) {
  const sib = siblings.filter((m) => m.slug !== map.slug);
  return `
<article class="article mindmap-page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / <a href="/cissp-mind-maps/">Mind maps</a> / Domain ${d.n}</nav>
  <span class="pill">Domain ${d.n} mind map</span>
  <h1>${esc(map.h1)}</h1>
  <p class="lead">${esc(map.lead)}</p>
  <figure class="mindmap">
    <div class="mindmap-scroll">${mindmapSvg(map)}</div>
    <figcaption>On a phone, scroll sideways to see the whole map.${png ? ` <a href="${png.url}" download>Download the ${esc(map.center.toLowerCase())} mind map (PNG)</a>.` : ''}</figcaption>
  </figure>
  <script>document.querySelectorAll('.mindmap-scroll').forEach((el) => { el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; });</script>

  <h2>What’s on the ${esc(map.center.toLowerCase())} mind map?</h2>
  <p>The map has ${map.branches.length} branches. Here’s what each one means for the exam, in the same order as the diagram.</p>
  ${map.branches.map((b) => `<h3>${esc(b.label)}</h3>\n  <p>${esc(b.explain)}</p>\n  <ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`).join('\n  ')}

  <h2>Which exam traps does this mind map help you avoid?</h2>
  <ul>${map.traps.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  <p>For the full explanation with worked examples and practice questions, read the <a href="/${d.slug}/#${map.lesson}">Domain ${d.n} lesson on ${esc(d.name)}</a>. You can look up any term on this map in the <a href="/cissp-glossary/">CISSP glossary</a>.</p>

  <section class="faq">
    <h2>Frequently asked questions</h2>
    ${map.faq.map((f) => `<h3>${esc(f.q)}</h3>\n    <p>${esc(f.a)}</p>`).join('\n    ')}
  </section>

  ${sib.length ? `<section class="related"><h2>More Domain ${d.n} mind maps</h2><div class="cards">${sib.map((m) => `<a class="card" href="/cissp-mind-maps/${m.slug}/"><span class="card-title">${esc(m.center)}</span><span class="card-go"><span>Open the map</span></span></a>`).join('')}</div></section>` : ''}
  <p><a href="/cissp-mind-maps/">See all CISSP mind maps</a></p>
</article>`;
}

export const hubFaq = [
  { q: 'Are these CISSP mind maps free?', a: 'Yes. Every map is free to view and download as an image, with no signup. Each one links to the full lesson that explains it.' },
  { q: 'How should I use CISSP mind maps?', a: 'Use them after you read a lesson, not instead of it. Try to redraw a map from memory, then compare it with the original to find the gaps.' },
  { q: 'Do the mind maps follow the current CISSP outline?', a: 'They follow the ISC2 outline effective April 15, 2024, which applies to exams through April 14, 2027. Topics the April 2027 outline adds are taught at the end of each domain lesson.' },
  { q: 'Can I print the CISSP mind maps?', a: 'Yes. Each map has a download link for a full size PNG image that prints well on a single page turned sideways.' },
];

export function mindmapHubBody(DOMAINS, MAPS, pngs) {
  const total = MAPS.length;
  const groups = DOMAINS.map((d) => {
    const maps = MAPS.filter((m) => m.d.n === d.n);
    if (!maps.length) return '';
    return `<h2 id="domain-${d.n}">Domain ${d.n}: ${esc(d.name)}</h2>
  <p>${maps.length} map${maps.length > 1 ? 's' : ''} for the domain that carries ${d.weight}% of the exam through April 14, 2027. The full explanations are in the <a href="/${d.slug}/">Domain ${d.n} lesson</a>.</p>
  <div class="cards mm-cards">${maps.map((m) => `<a class="card" href="/cissp-mind-maps/${m.slug}/">${pngs[m.slug] ? `<img src="/assets/mindmaps/${m.slug}.png" alt="${esc(m.h1)}" width="${pngs[m.slug].w}" height="${pngs[m.slug].h}" loading="lazy">` : ''}<span class="card-title">${esc(m.center)}</span><span class="card-go"><span>Open the map</span></span></a>`).join('')}</div>`;
  }).join('\n  ');
  return `
<article class="article">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">CISSP Master Class</a> / Mind maps</nav>
  <span class="pill">Mind maps</span>
  <h1>CISSP mind maps for all 8 domains</h1>
  <p class="lead">These ${total} free CISSP mind maps show each major exam topic on a single page, from risk management and cryptography to incident response and secure coding. Every map links to the lesson that explains it, and you can download each one as an image to print or review on your phone.</p>
  <nav class="toc" aria-label="Domains"><p class="toc-title">Jump to a domain</p><ol>${DOMAINS.filter((d) => MAPS.some((m) => m.d.n === d.n)).map((d) => `<li><a href="#domain-${d.n}">Domain ${d.n}: ${esc(d.name)}</a></li>`).join('')}</ol></nav>

  <h2>How do you use CISSP mind maps to study?</h2>
  <p>A mind map shows how the pieces of a topic fit together, which is exactly what CISSP scenario questions test. Use them in three passes.</p>
  <ol>
    <li>Read the domain lesson first, then open the matching map to see the whole topic at once.</li>
    <li>A few days later, try to redraw the map from memory on paper. The branches you can’t fill in are your weak spots.</li>
    <li>In the last week before the exam, flip through every map in one sitting as a fast review. It takes about an hour.</li>
  </ol>
  <p>Mind maps are a review tool, not a substitute for the lessons. Pair them with the <a href="/cissp-practice-questions/">free CISSP practice questions</a> so you practice applying what the maps summarize, and look up any unfamiliar term in the <a href="/cissp-glossary/">CISSP glossary</a>.</p>

  ${groups}

  <section class="faq">
    <h2>Frequently asked questions</h2>
    ${hubFaq.map((f) => `<h3>${esc(f.q)}</h3>\n    <p>${esc(f.a)}</p>`).join('\n    ')}
  </section>
</article>`;
}
