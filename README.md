# Animesh Shrestha

Personal academic site for [Animesh Shrestha](https://www.animeshshrestha.com). React 18, Vite 5, plain CSS and self-hosted STIX Two Text and Math. The site generates static HTML for each page and hydrates interactive components in the browser. Native links give each page an independent entry point. There is no database, tracking script or browser request to FRED.

## Local development

Use a recent Node release with npm. The tests were run on Node 26.13.0. Node 22.12+ supports the module features used here.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. On this Mac, if the shell cannot find npm, run the following first.

```sh
export PATH="$HOME/.local/node/bin:$PATH"
```

For the production build and preview, run these commands from the project root.

```sh
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

With preview running, use another terminal for `npm run qa`. It uses Playwright with installed Google Chrome. To use a different Chromium binary set `CHROME_PATH` to its absolute path. Set `PREVIEW_URL` to override the default http://127.0.0.1:4173. Screenshots and a list of external URLs go to the ignored `review/after/` folder. The script checks document structure, direct links, redirects, native history, keyboard, touch, themes, static reading and axe-core results. It does not visit the external URLs. Check those separately without logging into any service.

## Editing

- **Research** — Add a record to `studies` in `src/content.js`. Use a permanent slug, role, context, optional mentor, question, method, contribution and public material links. Add a matching section component in `src/pages/Study.jsx` and register it in `sections`. The first three records appear on the homepage. The route, command menu, metadata and sitemap are generated automatically. Add a mapping to `legacy` if moving an old fragment.
- **Writing** — Keep `writing` newest first. Add a title, venue, verified date label in `when`, summary, link in `href` and format in `kind`. Use `presentations` for talks. Keep the existing memo entry with venue `Research memo` for the chart links.
- **Local articles** — For a reviewed note, create `src/writing/my-slug.md` and set the corresponding entry’s href to `/writing/my-slug`. Use lowercase letters, numerals and hyphens. The page supplies the title. Start sections with `##`. Use Markdown footnotes, fenced code, tables and a references section. Inline MathML and HTML figure/figcaption elements are supported. Include alt text, width and height for images. Markdown is trusted local HTML, so never pass external submissions to the renderer. Only listed notes are bundled. Restart Vite after editing the index. Keep unpublished materials outside the repository.
- **Biography** — Edit `src/pages/Home.jsx`, `src/pages/About.jsx` and the shared records in `src/content.js`. The old content inventory in `archive/content-2026.js` is excluded from the site. Verify any details before restoring them.
- **CV** — Replace `public/assets/Animesh_CV.pdf` with a public-safe copy at that same path. Both the direct PDF and `/cv` will work. The portrait and poster keep their original paths.
- **Design** — Shared tokens and print rules live in `src/index.css`. The system theme determines first paint, with light as fallback. The toggle saves an explicit choice locally. Ctrl or Command plus K opens the command menu. The original social image, favicon and `npm run og` generator remain available. The social image uses the historical chart. The generator requires the Playwright browser installed by `npx playwright install chromium` or an existing CDP_URL.

## Economic data

Run `npm run refresh` to download [GS10](https://fred.stlouisfed.org/series/GS10), [TB3MS](https://fred.stlouisfed.org/series/TB3MS) and [USREC](https://fred.stlouisfed.org/series/USREC). For an offline refresh, pass a directory of those three official CSV files with `npm run refresh -- /path/to/csvs`. The script takes the last common observation, checks continuity, validates the plot range and writes `src/data/display.json` and `public/trace.svg`. Inspect the diff, run the tests and rebuild. Review historical revisions before changing the snapshot assertions. Never overwrite `src/data/yieldSpread.js`, which reproduces the original January 1962 to October 2025 figure.

The DiD model is in `src/data/did.js`. The ten-period example uses independent normal group-mean errors, equal period weights and a constant effect. The estimated untreated post path is the comparison outcome plus the mean pre-policy gap. Its average difference from treated outcomes is exactly the DiD estimate. A differential slope introduces five times that slope in bias because the two window midpoints are five periods apart for any permitted intervention date. No staggered-treatment estimator runs in the simulator.

## Build and search

`src/routes.js` defines the page map. Vite compiles the client and a temporary server bundle. `scripts/render.mjs` writes HTML, the sitemap and robots.txt to `dist/`. The shared page metadata include canonical www URLs, Open Graph, Twitter cards, Person data and WebPage or Article schema. Vercel clean URLs map nested paths to HTML. The legacy /blogs redirect and /cv rewrite are retained. The build commands do not deploy.

After a separately approved release, verify the www property in Google Search Console if needed, submit `https://www.animeshshrestha.com/sitemap.xml`, inspect the homepage and sample nested pages, and check the selected canonicals. Verify the apex redirect, PDFs and 404 on the actual host. No domain configuration or Search Console changes were made.

See [DESIGN.md](DESIGN.md) for the baseline, checks and open factual questions.
