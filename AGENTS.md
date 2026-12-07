# Working on this site (instructions for AI agents)

Gretchen Pfeil's personal site, published at https://gretchenpfeil.com from this repo (gpfeil/gpfeil.github.io; https://gpfeil.github.io redirects there). Plain static HTML, CSS and JS: no framework, no build step except `scripts/build-llms.js`.

## Where things live
- `tiles.js`: all home-page content (header links and tiles). Field list at the top of the file. Edit content here, not in `index.html`.
- `essays/*.html`: essay and research-brief pages. Copy an existing page as the template.
- `css/site.css`, `js/`: styles and scripts. `images/`: all pictures.
- `llms.txt`: generated. Never edit by hand; run `node scripts/build-llms.js`. GitHub Actions also rebuilds it on every push (`.github/workflows/pages.yml`).
- `Claude outputs/` is gitignored scratch space.

## Rules
- **Cache-busting:** pages load CSS/JS with a `?v=YYYY-MM-DD[letter]` tag. When `tiles.js`, `css/` or `js/` changes, bump the tag in `index.html` and every `essays/*.html` (all must match).
- **Two kinds of long pages.** *Essays* are written in Gretchen's own voice and have no kicker. *Research briefs* are plain explainers and carry `<p class="essay__kicker">Research brief</p>`. Never label a page as written "in her voice."
- **New pages** need: `<title>`, meta description, `og:` and `twitter:` tags with a 1200×628 og image when one exists, the GoatCounter script, a tile in `tiles.js` (`added` date), and links between companion pages.
- **Analytics:** GoatCounter runs on every page (`<script data-goatcounter="https://gpfeil.goatcounter.com/count" async src="//gc.zgo.at/count.js">`). Give important outbound links `data-goatcounter-click="ext-<name>"` and a `data-goatcounter-title`.
- **Dissertation:** cite as Pfeil, Gretchen Elisabeth. 2020. "Sarax and Sutura: Alms and the Value of Discretion in Dakar, Senegal." PhD diss., University of Chicago (in text: Pfeil 2020). Link to https://doi.org/10.6082/uchicago.2194, not the Google Doc. Sutura is optional in essays; when it is mentioned, cite the dissertation.
- **Images:** public domain or licensed only, with an accurate caption that names the source and rights. Don't hotlink, and don't reproduce copyrighted work without permission (link instead).
- **Structured data:** `index.html` has a schema.org JSON-LD block (Person + Thesis). Keep its `sameAs` links in step with the header links in `tiles.js`.
- **Publishing:** Gretchen commits and pushes in GitHub Desktop. Don't push for her unless asked; tell her what changed and that it needs Commit + Push.
