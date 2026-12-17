// Renders every mind map to a PNG in assets/mindmaps/ and writes manifest.json with their sizes.
// Needs Playwright (not a site dependency). Run after `node src/build.mjs`, then build again so pages pick up the images:
//   node src/build.mjs && node src/render-mindmaps.mjs && node src/build.mjs
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  let p = join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const slugs = [];
for (let n = 1; n <= 8; n++) {
  const f = join(ROOT, 'src', 'mindmaps', `domain-${n}.mjs`);
  if (existsSync(f)) for (const m of (await import(f)).default) slugs.push(m.slug);
}

const outDir = join(ROOT, 'assets', 'mindmaps');
mkdirSync(outDir, { recursive: true });
const manifest = {};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
for (const slug of slugs) {
  await page.goto(`${base}/cissp-mind-maps/${slug}/`);
  await page.evaluate(() => document.fonts.ready);
  const svg = page.locator('.mindmap-svg');
  const box = await svg.boundingBox();
  // Render the SVG at its natural size, detached from the page layout and sticky header.
  const markup = await svg.evaluate((el) => el.outerHTML);
  const w = Math.round(Number(markup.match(/width="(\d+)"/)[1]));
  const h = Math.round(Number(markup.match(/height="(\d+(?:\.\d+)?)"/)[1]));
  const shot = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await shot.goto(`${base}/404.html`); // same origin, so the site font loads
  await shot.setContent(`<html><head><link rel="stylesheet" href="${base}/assets/site.css"></head><body style="margin:0">${markup.replace('class="mindmap-svg"', 'style="display:block"')}</body></html>`);
  await shot.evaluate(() => document.fonts.ready);
  await shot.waitForTimeout(150);
  await shot.screenshot({ path: join(outDir, `${slug}.png`), clip: { x: 0, y: 0, width: w, height: h } });
  await shot.close();
  manifest[slug] = { w, h };
  console.log(slug, w, h, box ? '' : '(not visible)');
}
// Shrink the PNGs (flat colors, so a 128 color palette is visually lossless). Skipped if Pillow is missing.
try {
  execFileSync('python3', ['-I', '-c', `
import sys,glob
from PIL import Image
for f in glob.glob(sys.argv[1] + '/*.png'):
    im = Image.open(f).convert('RGB')
    im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(f, optimize=True)
`, outDir], { stdio: 'inherit' });
} catch { console.log('PNG compression skipped (needs python3 with Pillow)'); }
writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
await browser.close();
server.close();
