# Working on this site (instructions for AI agents)

Gretchen Pfeil's personal site, published at https://gretchenpfeil.com from this repo (gpfeil/gpfeil.github.io; https://gpfeil.github.io redirects there). Plain static HTML, CSS and JS: no framework, no build step except `scripts/build-llms.js`.

## Where things live
- `index.html`: the landing page (hero, three doors, selected work). Plain HTML: edit it directly. Styles in `css/home.css`; `js/home.js` fills the Writing door with the three newest essays from `tiles.js`.
- `writing/index.html`: essays and research briefs on the left, a Notes feed on the right (newest first). `about/index.html`: background tiles. Both use `<base href="/">`, so tile paths in `tiles.js` stay root-relative, and `js/site.js` fills each `<ul class="cards">` by its `data-section` (`writing`, `notes`, `about`), optional `data-kickers`, and `data-sort="newest"`.
- `tiles.js`: all tile content (header links and tiles); each tile's `section` says which page shows it. A new note: add a tile with `section: "notes"` and an `added` date and it appears at the top of the feed. Field list at the top of the file. Edit content here, not in `writing/index.html`.
- `essays/*.html`: essay and research-brief pages. Copy an existing page as the template.
- `css/site.css`, `js/`: styles and scripts. `images/`: all pictures.
- `llms.txt`: generated. Never edit by hand; run `node scripts/build-llms.js`. GitHub Actions also rebuilds it on every push (`.github/workflows/pages.yml`).
- `Claude outputs/` is gitignored scratch space.

## Rules
- **Cache-busting:** pages load CSS/JS with a `?v=YYYY-MM-DD[letter]` tag. When `tiles.js`, `css/` or `js/` changes, bump the tag in `index.html`, `writing/index.html`, `about/index.html` and every `essays/*.html` (all must match).
- **Two kinds of long pages.** *Essays* are written in Gretchen's own voice and have no kicker. *Research briefs* are plain explainers and carry `<p class="essay__kicker">Research brief</p>`. Never label a page as written "in her voice."
- **New pages** need: `<title>`, meta description, `og:` and `twitter:` tags with a 1200×628 og image when one exists, the GoatCounter script, a tile in `tiles.js` (`added` date), links between companion pages, and an `← All writing` back link to `../writing/`.
- **Analytics:** GoatCounter runs on every page (`<script data-goatcounter="https://gpfeil.goatcounter.com/count" async src="//gc.zgo.at/count.js">`). `js/track.js` (loaded just before the GoatCounter script on every page, including new ones) counts clicks on outbound links (`out-<host>`), email links (`email`), files such as PDFs (`file-<name>`) and every link on the landing page (`home-<section>-<label>`). A link that needs a specific event name can still take `data-goatcounter-click="ext-<name>"` and a `data-goatcounter-title`; track.js leaves those to GoatCounter.
- **Dissertation:** cite as Pfeil, Gretchen Elisabeth. 2020. "Sarax and Sutura: Alms and the Value of Discretion in Dakar, Senegal." PhD diss., University of Chicago (in text: Pfeil 2020). Link to https://doi.org/10.6082/uchicago.2194, not the Google Doc. Sutura is optional in essays; when it is mentioned, cite the dissertation.
- **Images:** public domain or licensed only, with an accurate caption that names the source and rights. Don't hotlink, and don't reproduce copyrighted work without permission (link instead).
- **Structured data:** `index.html` has a schema.org JSON-LD block (Person + Thesis). Keep its `sameAs` links in step with the header links in `tiles.js`.
- **Publishing:** Gretchen commits and pushes in GitHub Desktop. Don't push for her unless asked; tell her what changed and that it needs Commit + Push.
