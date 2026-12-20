# Working on this site (instructions for AI agents)

Gretchen Pfeil's personal site, published at https://gretchenpfeil.com from this repo (gpfeil/gpfeil.github.io; https://gpfeil.github.io redirects there). Plain static HTML, CSS and JS: no framework, no build step except `scripts/build-llms.js`.

## Where things live
- `index.html`: the landing page (hero, three doors, selected work). Plain HTML: edit it directly. Styles in `css/home.css`; `js/home.js` fills the Writing door with the three newest essays from `tiles.js`.
- `writing/index.html`: essays and research briefs on the left, a Notes feed on the right (newest first). `about/index.html`: a single-column static page (Work, Research, Teaching, Honors, Publications, Contact); edit it directly. The old `section: "about"` tiles in `tiles.js` are retired. Both pages use `<base href="/">`, so tile paths in `tiles.js` stay root-relative. `js/site.js` fills each `<ul class="cards">` on the Writing page by its `data-section` (`writing`, `notes`), optional `data-kickers`, and `data-sort="newest"`.
- `skills/<name>/index.html`: one static page per shared Claude skill (built from the About page shell). The download button points to a GitHub Release asset (download counts via `gh release view <tag> --json assets`) and carries `data-goatcounter-click`; `downloads/` keeps a copy of each skill zip. New skill pages also go in the sitemap list in `scripts/build-static.js` and the Tools section of `scripts/build-llms.js`.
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
- **Licenses** (Dec 2026): writing is © Gretchen Pfeil, CC BY-NC-ND 4.0 (`LICENSE-CONTENT.md`); code and the Claude skills are MIT (`LICENSE`). Every page's footer ends with the `home-footer__license` line; copy it into new pages. Essay JSON-LD carries `license` (written by `scripts/build-static.js`), and `llms.txt` has a License section.
- **Images:** public domain or licensed only, with an accurate caption that names the source and rights. Don't hotlink, and don't reproduce copyrighted work without permission (link instead).
- **Structured data:** `index.html` has a schema.org JSON-LD block (Person + Thesis). Keep its `sameAs` links in step with the header links in `tiles.js`.
- **Publishing:** Gretchen commits and pushes in GitHub Desktop. Don't push for her unless asked; tell her what changed and that it needs Commit + Push.

## Look ("Blend, quiet", December 2026)
- `css/quiet.css` is the shared layer on every page: paper page in a black frame, Source Serif 4 for text, IBM Plex Mono for labels, ink hairlines, no rounding, black-and-white images. It loads after `css/site.css`; `css/home.css` adds the landing page only. Every page has the same `header.home-nav` and `footer.home-footer`, and `<body class="quiet">`.
- **Reading aids on essays** (Dec 2026), all written by `scripts/build-static.js` between markers, so never edit them by hand: a reading-progress line after `<body>` (`<!-- progress:start/end -->`); an "In this essay" contents list after the date when the essay has 3 or more `<h2>` sections (`<!-- toc:start/end -->`; it sits at the top on phones and narrow screens and in the left margin, kept in view, from 78rem wide; headings get an `id` from their text); and a "Share this essay" row before the corrections/works cited or the back link (`<!-- share:start/end -->`). Research briefs say "brief" instead of "essay". Styles at the end of `css/quiet.css`. The share row's LinkedIn, X, Bluesky and Email links are plain links counted by GoatCounter as `share-<where>-<essay>`; `js/share.js` (loaded before `track.js` on essay pages) adds the phone share sheet (counted only when completed) and Copy link. Every shared address ends in `?ref=share-<where>`, which GoatCounter records as the referrer. On phones the black frame is a thin 3px edge so the text gets more width.
- Default share image: `images/og-default.jpg` (1200x630). Essays with their own image keep it.

## Built on every push (GitHub Actions)
- `node scripts/build-llms.js` rebuilds `llms.txt` (essays, notes, the About page as text, the inquiry form).
- `node scripts/build-static.js` writes the Writing page tiles into the HTML (between `<!-- tiles:start -->` and `<!-- tiles:end -->`, using `window.renderTile` from `js/site.js`), Article/Report JSON-LD into each essay (between `<!-- ld:start -->` and `<!-- ld:end -->`), and `sitemap.xml`. Run both locally before committing so the repo matches the live site.
- `robots.txt` allows every crawler, AI crawlers included, and points to the sitemap.
- "Work with me" goes to the Tally form https://tally.so/r/EqXLkA, whose thank-you page links the Calendly intro call.
