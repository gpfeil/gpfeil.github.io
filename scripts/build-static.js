// Writes the parts of the site that search engines and AI crawlers need to
// see without running JavaScript. No dependencies.
// Run: node scripts/build-static.js   (GitHub Actions runs it on every push)
//
// 1. writing/index.html: renders the tiles from tiles.js into each
//    <ul class="cards"> between <!-- tiles:start --> and <!-- tiles:end -->,
//    with the same renderer the browser uses (js/site.js, window.renderTile).
// 2. essays/*.html: writes Article structured data (JSON-LD) between
//    <!-- ld:start --> and <!-- ld:end --> in <head> (added if missing).
// 3. sitemap.xml: every page, with the essay dates as lastmod.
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
const essays = fs.readdirSync(path.join(ROOT, "essays")).filter((f) => f.endsWith(".html")).sort();
const pages = [];
for (const f of essays) {
  const rel = "essays/" + f;
  let h = read(rel);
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
    author: { "@type": "Person", "@id": BASE + "#person", name: "Gretchen Pfeil", url: BASE },
    publisher: { "@id": BASE + "#person" },
    isPartOf: { "@type": "WebSite", "@id": BASE + "#website", name: "Gretchen Pfeil", url: BASE },
  };
  const block = "<!-- ld:start --><script type=\"application/ld+json\">" + JSON.stringify(ld) + "</script><!-- ld:end -->";
  if (/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/.test(h)) h = h.replace(/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/, block);
  else h = h.replace("</head>", block + "\n</head>");
  write(rel, h);
  pages.push({ url, date });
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

console.log(`build-static: ${count} writing tiles, ${pages.length} essay pages with JSON-LD, ${urls.length} sitemap URLs`);
