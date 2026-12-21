// Writes the parts of the site that search engines and AI crawlers need to
// see without running JavaScript. No dependencies.
// Run: node scripts/build-static.js   (GitHub Actions runs it on every push)
//
// 1. writing/index.html: renders the tiles from tiles.js into each
//    <ul class="cards"> between <!-- tiles:start --> and <!-- tiles:end -->,
//    with the same renderer the browser uses (js/site.js, window.renderTile).
// 2. essays/*.html: writes Article structured data (JSON-LD) between
//    <!-- ld:start --> and <!-- ld:end --> in <head> (added if missing), and the
//    reading aids: progress line, "In this essay" contents list, share row.
// 3. sitemap.xml: every page, with the essay dates as lastmod.
// 4. index.html: the lead essay and the "New" line (see section 4 below).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const BASE = "https://gretchenpfeil.com/";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);

// Load tiles.js and js/site.js the way the browser does, with a stub document.
const doc = { getElementById: () => null, querySelectorAll: () => [] };
const sandbox = { window: {}, document: doc };
vm.runInNewContext(read("tiles.js"), sandbox);
vm.runInNewContext(read("js/site.js"), sandbox);
const site = sandbox.window.SITE || { tiles: [] };
const tile = sandbox.window.renderTile;

// 1. Writing page tiles
function pick(attrs, name) { const m = attrs.match(new RegExp(name + '="([^"]*)"')); return m ? m[1] : null; }
let w = read("writing/index.html");
let count = 0;
w = w.replace(/(<ul class="cards[^"]*"([^>]*)>)<!-- tiles:start -->[\s\S]*?<!-- tiles:end -->/g, (all, open, attrs) => {
  const section = pick(attrs, "data-section");
  const ks = pick(attrs, "data-kickers");
  const kickers = ks ? ks.split("|") : null;
  let items = site.tiles.filter((t) => !t.hidden && (!section || (t.section || "") === section) && (!kickers || kickers.includes(t.kicker || "")));
  if (pick(attrs, "data-sort") === "newest") items = items.slice().sort((a, b) => (b.added || "").localeCompare(a.added || ""));
  count += items.length;
  return open + "<!-- tiles:start -->" + items.map(tile).join("") + "<!-- tiles:end -->";
});
write("writing/index.html", w);

// 2. Article JSON-LD on essay pages
const ents = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
const text = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/gi, (e) => ents[e] || e).replace(/\s+/g, " ").trim();
// Reading aids on every essay, rewritten on each build (all between markers):
//   <!-- progress:start/end -->  the reading-progress line, right after <body>
//   <!-- toc:start/end -->       "In this essay": a list of the h2 sections (3 or more), after the date
//   <!-- share:start/end -->     "Share this essay", before the corrections/works cited (or the back link)
// Section headings get an id from their text if they have none. Styles in css/quiet.css; js/share.js adds
// the phone share sheet and Copy link.
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slugify = (s) => text(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’'“”"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function readingAids(h, rel, url) {
  const strip = (re) => { h = h.replace(re, ""); };
  strip(/<!-- progress:start -->[\s\S]*?<!-- progress:end -->\n?/);
  strip(/[ \t]*<!-- toc:start -->[\s\S]*?<!-- toc:end -->\n?/);
  strip(/[ \t]*<!-- share:start -->[\s\S]*?<!-- share:end -->\n?/);
  const slug = rel.split("/").pop().replace(/\.html$/, "");
  const title = text((h.match(/<h1[^>]*class="essay__title"[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "");

  // 1. progress line
  h = h.replace(/(<body[^>]*>)\n?/, "$1\n<!-- progress:start --><div class=\"read-progress\" aria-hidden=\"true\"></div><!-- progress:end -->\n");

  // 2. section ids and the contents list (headings in the essay body only, not in the refs)
  const refsAt = h.search(/<p class="essay__refs"|<p class="essay__back"/);
  const body = refsAt > 0 ? h.slice(0, refsAt) : h;
  const rest = refsAt > 0 ? h.slice(refsAt) : "";
  const used = new Set();
  const heads = [];
  const body2 = body.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (all, attrs, inner) => {
    attrs = attrs || "";
    let id = (attrs.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) {
      id = slugify(inner) || "section";
      let n = 2; while (used.has(id)) id = id.replace(/-\d+$/, "") + "-" + n++;
      attrs += ' id="' + id + '"';
    }
    used.add(id);
    heads.push({ id, label: inner.trim() });
    return "<h2" + attrs + ">" + inner + "</h2>";
  });
  h = body2 + rest;
  if (heads.length >= 3) {
    const what = /class="essay__kicker"[^>]*>\s*Research brief/i.test(h) ? "brief" : "essay";
    const toc = '  <!-- toc:start --><nav class="essay__toc" aria-label="In this ' + what + '"><p class="essay__toc-label">In this ' + what + '</p><ol>' +
      heads.map((x) => '<li><a href="#' + x.id + '">' + x.label + "</a></li>").join("") + "</ol></nav><!-- toc:end -->\n";
    h = h.replace(/(<p class="essay__date">[\s\S]*?<\/p>\n)/, "$1" + toc);
  }

  // 3. share row
  const tag = (where) => url + "?ref=share-" + where;
  const enc = encodeURIComponent;
  const link = (where, label, href, verb) =>
    '<li><a href="' + escAttr(href) + '" data-goatcounter-click="share-' + where + "-" + slug + '" data-goatcounter-title="' + escAttr(verb + ": " + title) + '">' + label + "</a></li>";
  const share = '  <!-- share:start --><div class="essay__share" data-url="' + escAttr(url) + '" data-title="' + escAttr(title) + '">' +
    '<p class="essay__share-label">Share this ' + (/class="essay__kicker"[^>]*>\s*Research brief/i.test(h) ? "brief" : "essay") + '</p><ul>' +
    '<li class="essay__share-native" hidden><button type="button" data-share="native">Share…</button></li>' +
    link("linkedin", "LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url=" + enc(tag("linkedin")), "Share on LinkedIn") +
    link("x", "X", "https://x.com/intent/post?url=" + enc(tag("x")) + "&text=" + enc(title), "Share on X") +
    link("bluesky", "Bluesky", "https://bsky.app/intent/compose?text=" + enc(title + " " + tag("bluesky")), "Share on Bluesky") +
    link("email", "Email", "mailto:?subject=" + enc(title) + "&body=" + enc(tag("email")), "Share by email") +
    '<li><button type="button" data-share="copy">Copy link</button></li>' +
    "</ul></div><!-- share:end -->\n";
  const at = h.search(/[ \t]*<p class="essay__refs"|[ \t]*<p class="essay__back"/);
  if (at > 0) h = h.slice(0, at) + share + h.slice(at);

  // 4. share script, loaded with the same cache tag as track.js
  if (!/js\/read\.js/.test(h)) h = h.replace(/(<script src="\.\.\/js\/track\.js(\?v=[^"]*)?"><\/script>)/, '<script src="../js/read.js$2"></script>\n$1');
  if (!/js\/share\.js/.test(h)) h = h.replace(/(<script src="\.\.\/js\/track\.js(\?v=[^"]*)?"><\/script>)/, '<script src="../js/share.js$2"></script>\n$1');
  return { h, heads: heads.length };
}
let aided = 0;
const essays = fs.readdirSync(path.join(ROOT, "essays")).filter((f) => f.endsWith(".html")).sort();
const pages = [];
for (const f of essays) {
  const rel = "essays/" + f;
  let h = read(rel);
  { const r = readingAids(h, rel, BASE + rel); h = r.h; if (r.heads >= 3) aided++; }
  const get = (re) => (h.match(re) || [])[1] || "";
  const url = BASE + rel;
  const date = get(/<time datetime="([^"]+)"/i);
  const brief = /class="essay__kicker"[^>]*>\s*Research brief/i.test(h);
  const ld = {
    "@context": "https://schema.org",
    "@type": brief ? "Report" : "Article",
    "@id": url + "#article",
    headline: text(get(/<h1[^>]*class="essay__title"[^>]*>([\s\S]*?)<\/h1>/i)),
    alternativeHeadline: text(get(/<p class="essay__dek">([\s\S]*?)<\/p>/i)) || undefined,
    description: text(get(/<meta name="description" content="([^"]*)"/i)) || undefined,
    image: get(/<meta property="og:image" content="([^"]+)"/i) || undefined,
    datePublished: date || undefined,
    dateModified: date || undefined,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    author: { "@type": "Person", "@id": BASE + "#person", name: "Gretchen Pfeil", url: BASE },
    publisher: { "@id": BASE + "#person" },
    isPartOf: { "@type": "WebSite", "@id": BASE + "#website", name: "Gretchen Pfeil", url: BASE },
  };
  const block = "<!-- ld:start --><script type=\"application/ld+json\">" + JSON.stringify(ld) + "</script><!-- ld:end -->";
  if (/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/.test(h)) h = h.replace(/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/, block);
  else h = h.replace("</head>", block + "\n</head>");
  write(rel, h);
  if (!/<meta name="robots" content="noindex">/i.test(h)) pages.push({ url, date }); // unlisted pages stay out of the sitemap
}

// 4. Landing page: the lead essay (newest; js/home.js swaps in the most-read unread
//    one in the browser) and the "New" line, so both are in the HTML for crawlers and
//    for visitors without JavaScript. The New line starts with any tile marked
//    pinned: "<label>" in tiles.js (always shown, with that label), then the three
//    newest pieces of any kind that have a page.
{
  vm.runInNewContext(read("js/home.js"), sandbox);
  const H = sandbox.window.HOME;
  let idx = read("index.html");
  const es = H.essays(site.tiles);
  if (es.length) idx = idx.replace(/<!-- lead:start -->[\s\S]*?<!-- lead:end -->/, "<!-- lead:start -->" + H.lead(es[0], "Latest essay") + "<!-- lead:end -->");
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const href = (t) => t.url || ((String((t.text || []).join(" ")).match(/href="([^"]+)"/) || [])[1]) || "";
  const date = (t) => { const p = (t.added || "").split("-"); return p.length === 3 ? MON[+p[1] - 1] + " " + (+p[2]) : ""; };
  const kind = (t) => t.section === "notes" ? "Note" : (t.kicker || "Essay");
  const pinned = site.tiles.filter((t) => !t.hidden && t.pinned && t.title && href(t));
  const seen = new Set(pinned.map(href));
  const fresh = site.tiles.filter((t) => !t.hidden && !t.pinned && t.added && t.url && t.title && (t.section === "notes" || t.section === "writing"))
    .sort((a, b) => b.added.localeCompare(a.added))
    .filter((t) => (seen.has(t.url) ? false : seen.add(t.url)))
    .slice(0, 3);
  const li = (t, meta, cls) => '<li' + (cls ? ' class="' + cls + '"' : "") + '><a href="' + href(t) + '">' + t.title + '</a> <span class="new__meta">' + meta + "</span></li>";
  const items = pinned.map((t) => li(t, typeof t.pinned === "string" ? t.pinned : kind(t), "new__pinned"))
    .concat(fresh.map((t) => li(t, kind(t) + " · " + date(t))));
  idx = idx.replace(/<!-- new:start -->[\s\S]*?<!-- new:end -->/, "<!-- new:start -->" + items.join("") + "<!-- new:end -->");
  write("index.html", idx);
}

// 3. sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const newest = pages.map((p) => p.date).filter(Boolean).sort().pop() || today;
const urls = [
  { url: BASE, date: newest },
  { url: BASE + "writing/", date: newest },
  { url: BASE + "about/", date: today },
  { url: BASE + "skills/condition-research-workbook/", date: "2026-12-08" },
  { url: BASE + "2026/", date: "2026-12-17" },
  { url: BASE + "2026/method/", date: "2026-12-17" },
  ...pages,
];
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => "  <url><loc>" + u.url + "</loc>" + (u.date ? "<lastmod>" + u.date + "</lastmod>" : "") + "</url>").join("\n") +
  "\n</urlset>\n";
write("sitemap.xml", xml);

console.log(`build-static: ${count} writing tiles, ${pages.length} essay pages with JSON-LD and share row (${aided} with contents list), ${urls.length} sitemap URLs`);
