# gpfeil.github.io

Personal site. Layout modeled on robert-chiniquy.github.io.

## Files

- `tiles.js`: all the content (header links and tiles). This is the only file you edit to add, change, reorder or hide tiles.
- `images/`: pictures used by tiles.
- `index.html`, `css/site.css`, `js/`: page, styles, and scripts. You shouldn't need to touch these.

## Adding a tile

Ask Claude ("add a tile about X, with this link/image"), or copy a block in `tiles.js` and edit it. The field list is at the top of that file.

## Keys

- `d`: dark mode

## Publishing on GitHub Pages

1. Create a repo named `gpfeil.github.io` (or use an existing one).
2. Upload everything in this folder to the repo's root.
3. Settings → Pages → Build and deployment → Source: **GitHub Actions** (the workflow in `.github/workflows/pages.yml` publishes the site and rebuilds `llms.txt`).
4. The site appears at https://gretchenpfeil.com (custom domain, set in Settings → Pages; DNS at WordPress.com) within a minute or two. https://gpfeil.github.io redirects there.

## Browser caching

`index.html` loads each script and stylesheet with a `?v=` date tag. Change that tag whenever `tiles.js`, `css/` or `js/` changes, so visitors get the new version right away.

## llms.txt and AGENTS.md

- `llms.txt` is a plain-language map of the site for language models. It's generated from `tiles.js` and `essays/` by `scripts/build-llms.js`; don't edit it by hand.
- The workflow in `.github/workflows/pages.yml` rebuilds it and publishes the site on every push. **One-time setup:** Settings → Pages → Build and deployment → Source: **GitHub Actions** (instead of "Deploy from a branch").
- `AGENTS.md` tells AI agents (Claude and others) how to work in this repo.

## License

Writing: © Gretchen Pfeil, CC BY-NC-ND 4.0 (see `LICENSE-CONTENT.md`). Code and Claude skills: MIT (see `LICENSE`). Images carry their own credits.
