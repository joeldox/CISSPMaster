# CISSPMaster

Static site for cisspmaster.com, deployed to Cloudways via Git (branch `main`, path `public_html/`).

- Source lives in `src/` (content in `src/content/`, settings in `src/site.mjs`).
- Build with `node src/build.mjs`. It writes the HTML pages, `sitemap.xml`, `robots.txt` and `llms.txt` into the repo root, which is what Cloudways serves. Commit the built files.
- `SITE.noindex` in `src/site.mjs` stays `true` until launch.
