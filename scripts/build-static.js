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
// 5. feed.xml, JSON-LD on the other pages, the /2026/ lists as HTML, feed links.
// 6. reading/index.html from reading.js.
// 7. staring/index.html and the front-page thumbnails from staring.js.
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
vm.runInNewContext(read("reading.js"), sandbox);
const READING = sandbox.window.READING || { KINDS: {}, KEY: {}, items: [] };
const readingItems = READING.items.slice().sort((a, b) => b.added.localeCompare(a.added));
vm.runInNewContext(read("staring.js"), sandbox);
const STARING = sandbox.window.STARING || { items: [] };
const staringItems = STARING.items.slice().sort((a, b) => b.added.localeCompare(a.added));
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
  // Plain form (Dec 21 2026): one sentence of links, separated by semicolons (titles
  // have commas). A pinned piece already linked elsewhere on the page is skipped.
  const outside = idx.replace(/<!-- new:start -->[\s\S]*?<!-- new:end -->/, "");
  const a = (t) => '<a href="' + href(t) + '">' + t.title + "</a>";
  const list = pinned.filter((t) => !outside.includes('href="' + href(t) + '"')).concat(fresh).map(a);
  const items = [list.length > 1 ? list.slice(0, -1).join("; ") + "; and " + list[list.length - 1] + "." : (list[0] || "") + "."];
  idx = idx.replace(/<!-- new:start -->[\s\S]*?<!-- new:end -->/, "<!-- new:start -->" + items.join("") + "<!-- new:end -->");
  write("index.html", idx);
}

// 5. Search and agent visibility (Dec 20 2026):
//    a. feed.xml: an Atom feed of essays, briefs, notes and other pieces with a page,
//       newest first, for feed readers, aggregators and agents.
//    b. JSON-LD between <!-- ld:start --> and <!-- ld:end --> on the About, Writing,
//       skill and 2026 pages (essays get theirs in section 2).
//    c. /2026/: the full lists written into the page as plain HTML between
//       <!-- static:start --> and <!-- static:end -->, so search engines and agents
//       that don't run JavaScript can read them; 2026/wrapped.js removes the block
//       when it draws the cards.
//    d. A <link rel="alternate"> to the feed in the <head> of every main page.
{
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const PERSON = { "@id": BASE + "#person", "@type": "Person", name: "Gretchen Pfeil", url: BASE };
  const meta = (h, re) => text((h.match(re) || [])[1] || "");
  const putLd = (rel, obj) => {
    let h = read(rel);
    const block = "<!-- ld:start --><script type=\"application/ld+json\">" + JSON.stringify(obj) + "</script><!-- ld:end -->";
    if (/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/.test(h)) h = h.replace(/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/, block);
    else h = h.replace("</head>", block + "\n</head>");
    write(rel, h);
  };
  const pageInfo = (rel) => {
    const h = read(rel);
    return { h, title: meta(h, /<title>([\s\S]*?)<\/title>/i), desc: meta(h, /<meta name="description" content="([^"]*)"/i), url: meta(h, /<link rel="canonical" href="([^"]+)"/i) };
  };
  const hrefOf = (t) => t.url || ((String((t.text || []).join(" ")).match(/href="([^"]+)"/) || [])[1]) || "";
  const internal = (u) => u && !/^(https?:|mailto:)/.test(u);
  const items = site.tiles.filter((t) => !t.hidden && t.added && t.title && (t.section === "writing" || t.section === "notes") && internal(hrefOf(t)))
    .sort((a, b) => b.added.localeCompare(a.added));
  const seenFeed = new Set();
  const feedItems = items.filter((t) => { const u = hrefOf(t); if (seenFeed.has(u)) return false; seenFeed.add(u); return true; });

  // a. Atom feed
  const absU = (u) => BASE + u.replace(/^\.?\//, "");
  const entry = (t) => {
    const u = absU(hrefOf(t));
    const kindT = t.section === "notes" ? "Note" : (t.kicker || "Essay");
    const sum = text((t.text && t.text[0]) || (t.quote && [].concat(t.quote.text).join(" ")) || "");
    return "  <entry>\n    <title>" + esc(text(t.title)) + "</title>\n    <link href=\"" + esc(u) + "\"/>\n    <id>" + esc(u) + "</id>\n" +
      "    <updated>" + t.added + "T12:00:00Z</updated>\n    <published>" + t.added + "T12:00:00Z</published>\n" +
      "    <category term=\"" + esc(kindT) + "\"/>\n" + (sum ? "    <summary>" + esc(sum) + "</summary>\n" : "") + "  </entry>";
  };
  // Reading-list entries link out to the piece itself; the id points at the entry on /reading/.
  const readingSlug = (r) => r.added + "-" + text(r.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const readingEntry = (r) => "  <entry>\n    <title>Reading: " + esc(text(r.title)) + "</title>\n    <link href=\"" + esc(r.url) + "\"/>\n" +
    "    <id>" + BASE + "reading/#" + readingSlug(r) + "</id>\n    <updated>" + r.added + "T12:00:00Z</updated>\n    <published>" + r.added + "T12:00:00Z</published>\n" +
    "    <category term=\"Reading\"/>\n    <category term=\"" + esc(READING.KINDS[r.kind] || r.kind) + "\"/>\n" +
    "    <summary>" + esc(text(r.source) + ". " + text(r.why)) + "</summary>\n  </entry>";
  const newestDate = (feedItems[0] && feedItems[0].added) || new Date().toISOString().slice(0, 10);
  write("feed.xml", '<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n' +
    "  <title>Gretchen Pfeil</title>\n  <subtitle>Essays, research briefs and notes. I study how groups live with the models made of them.</subtitle>\n" +
    '  <link href="' + BASE + '"/>\n  <link rel="self" href="' + BASE + 'feed.xml"/>\n  <id>' + BASE + "</id>\n  <updated>" + newestDate + "T12:00:00Z</updated>\n" +
    "  <author><name>Gretchen Pfeil</name><uri>" + BASE + "</uri></author>\n  <rights>Text © Gretchen Pfeil, CC BY-NC-ND 4.0</rights>\n" +
    feedItems.map((t) => ({ d: t.added, x: entry(t) }))
      .concat(readingItems.map((r) => ({ d: r.added, x: readingEntry(r) })))
      .sort((a, b) => b.d.localeCompare(a.d)).slice(0, 50).map((e) => e.x).join("\n") + "\n</feed>\n");

  // b. JSON-LD on the other pages
  let p = pageInfo("about/index.html");
  putLd("about/index.html", { "@context": "https://schema.org", "@type": "ProfilePage", url: p.url, name: p.title, description: p.desc || undefined, mainEntity: PERSON, inLanguage: "en" });
  p = pageInfo("writing/index.html");
  putLd("writing/index.html", { "@context": "https://schema.org", "@type": "CollectionPage", url: p.url, name: p.title, description: p.desc || undefined, author: PERSON, inLanguage: "en",
    mainEntity: { "@type": "ItemList", itemListElement: feedItems.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: absU(hrefOf(t)), name: text(t.title) })) } });
  p = pageInfo("skills/condition-research-workbook/index.html");
  putLd("skills/condition-research-workbook/index.html", { "@context": "https://schema.org", "@type": "SoftwareSourceCode", url: p.url,
    name: text((p.h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || p.title), description: p.desc || undefined, author: PERSON,
    license: "https://opensource.org/licenses/MIT", codeRepository: "https://github.com/gpfeil/gpfeil.github.io",
    downloadUrl: (p.h.match(/href="(https:\/\/github\.com\/[^"]+\.zip)"/) || [])[1], programmingLanguage: "Markdown (Claude skill)", inLanguage: "en" });
  for (const rel of ["2026/index.html", "2026/method/index.html"]) {
    p = pageInfo(rel);
    putLd(rel, { "@context": "https://schema.org", "@type": "Article", url: p.url, headline: p.title, description: p.desc || undefined, author: PERSON, publisher: { "@id": BASE + "#person" },
      datePublished: "2026-12-17", license: "https://creativecommons.org/licenses/by-nc-nd/4.0/", inLanguage: "en",
      isPartOf: { "@type": "WebSite", "@id": BASE + "#website", name: "Gretchen Pfeil", url: BASE } });
  }

  // c. /2026/ lists as plain HTML
  const wsb = { window: {} };
  vm.runInNewContext(read("2026/data.js"), wsb);
  const W = wsb.window.WRAPPED;
  if (W && W.quotes) {
    const fmt = (d) => { const p = d.split("-"); return ["January","February","March","April","May","June","July","August","September","October","November","December"][+p[1] - 1] + " " + (+p[2]) + ", " + p[0]; };
    const li = (q) => "<li id=\"q" + q.n + "\"><blockquote><p>“" + esc(q.quote) + "”</p></blockquote><p>" + esc(q.speaker) + (q.role ? ", " + esc(q.role) : "") +
      ", " + fmt(q.date) + ". " + (q.count ? q.count.toLocaleString("en-US") + " articles in 60 days. " : "") + "What the press heard: " + esc(q.heard) + "</p></li>";
    const top = W.quotes.filter((q) => q.rank).sort((a, b) => a.rank - b.rank);
    const ai = W.quotes.filter((q) => q.ai).sort((a, b) => a.ai - b.ai);
    const html = '<!-- static:start --><section class="static-list" id="static-list" aria-label="The lists">' +
      "<p>2026, the year in quotes: the sentences, spoken by people in government, tech and industry, that the press could not stop repeating. Ranked by how many news articles repeated the exact words in the 60 days after each was said (GDELT). <a href=\"method/\">How the ranking works</a>.</p>" +
      "<h2>The top 25</h2><ol>" + top.map(li).join("") + "</ol><h2>The AI top 10</h2><ol>" + ai.map(li).join("") + "</ol>" +
      "<p>By Gretchen Pfeil, made with the help of Claude. <a href=\"https://gretchenpfeil.com/\">gretchenpfeil.com</a></p></section><!-- static:end -->";
    let h = read("2026/index.html");
    if (/<!-- static:start -->[\s\S]*?<!-- static:end -->/.test(h)) h = h.replace(/<!-- static:start -->[\s\S]*?<!-- static:end -->/, html);
    else h = h.replace('<div class="desk-nav">', html + '\n<div class="desk-nav">');
    write("2026/index.html", h);
  }

  // d. feed link in every main page's <head>
  const FEED = '<link rel="alternate" type="application/atom+xml" title="Gretchen Pfeil: essays and notes" href="https://gretchenpfeil.com/feed.xml">';
  const mainPages = ["index.html", "writing/index.html", "about/index.html", "reading/index.html", "staring/index.html", "skills/condition-research-workbook/index.html", "2026/index.html", "2026/method/index.html"]
    .concat(essays.map((f) => "essays/" + f));
  for (const rel of mainPages) {
    let h = read(rel);
    if (!h.includes('type="application/atom+xml"')) { h = h.replace(/(<link rel="canonical"[^>]*>)/, "$1\n" + FEED); write(rel, h); }
  }
}

// 6. reading/index.html: the reading list from reading.js, between
//    <!-- reading:start --> and <!-- reading:end -->, plus its JSON-LD. Plain HTML, no script.
{
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const bad = readingItems.filter((r) => !READING.KINDS[r.kind]);
  if (bad.length) throw new Error("reading.js: unknown kind for " + bad.map((r) => r.title).join(", ") + ". Use one of: " + Object.keys(READING.KINDS).join(", "));
  const slug = (r) => r.added + "-" + text(r.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const li = (r) => { const p = r.added.split("-");
    return '<li id="' + slug(r) + '"><p class="reading__date"><time datetime="' + r.added + '">' + MON[+p[1] - 1] + " " + (+p[2]) + "</time>" +
      '<span class="reading__kind">' + esc(READING.KINDS[r.kind]) + "</span></p><div>" +
      '<h2><a href="' + esc(r.url) + '">' + r.title + "</a></h2>" +
      '<p class="reading__src">' + r.source + "</p>" +
      '<p class="reading__why">' + r.why + "</p></div></li>"; };
  const used = new Set(readingItems.map((r) => r.kind));
  const keyRows = Object.keys(READING.KEY || {}); // always both industry tags: the contrast is the point
  const keyHtml = keyRows.length ? '<dl class="reading__key">' + keyRows.map((k) => "<dt>" + esc(READING.KINDS[k]) + "</dt><dd>" + READING.KEY[k] + "</dd>").join("") + "</dl>" : "";
  const html = "<!-- reading:start --><ol>" + readingItems.map(li).join("") + "</ol>" + keyHtml + "<!-- reading:end -->";
  let h = read("reading/index.html");
  h = h.replace(/<!-- reading:start -->[\s\S]*?<!-- reading:end -->/, html);
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "reading/", name: "Reading · Gretchen Pfeil",
    description: "What Gretchen Pfeil has read in full recently and thinks matters, with one line on why.", author: { "@id": BASE + "#person" }, inLanguage: "en",
    mainEntity: { "@type": "ItemList", itemListElement: readingItems.map((r, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: text(r.title), url: r.url, description: text(r.why) } })) } };
  const block = "<!-- ld:start --><script type=\"application/ld+json\">" + JSON.stringify(ld) + "</script><!-- ld:end -->";
  if (/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/.test(h)) h = h.replace(/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/, block);
  else h = h.replace("</head>", block + "\n</head>");
  write("reading/index.html", h);
}

// 7. Staring (Dec 21 2026): staring/index.html from staring.js, between
//    <!-- staring:start --> and <!-- staring:end -->, plus its JSON-LD, and the three
//    newest as small thumbnails on the front page (<!-- staring-strip:start/end -->).
{
  const missing = staringItems.filter((s) => !s.video && (!s.image || !fs.existsSync(path.join(ROOT, s.image))));
  if (missing.length) throw new Error("staring.js: image file not found for " + missing.map((s) => s.image || s.added).join(", "));
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const when = (d) => { const p = d.split("-"); return MON[+p[1] - 1] + " " + (+p[2]) + ", " + p[0]; };
  const vid = (s) => String(s.video).replace(/[^A-Za-z0-9_-]/g, "");
  const thumb = (s) => s.image || "https://i.ytimg.com/vi/" + vid(s) + "/hqdefault.jpg";
  const slug = (s) => s.added + "-" + (s.video ? "video-" + vid(s) : path.basename(s.image).replace(/\.[a-z0-9]+$/i, ""));
  const img = (s, lazy) => '<img src="' + thumb(s) + '" alt="' + escAttr(s.alt || "") + '"' + (s.position ? ' style="object-position:' + escAttr(s.position) + '"' : "") + (lazy ? ' loading="lazy"' : "") + ">";
  const fig = (s, i) => {
    const pic = s.video
      ? '<div class="staring__video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid(s) + '" title="' + escAttr(s.alt || s.caption || "Video") + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
      : (s.url ? '<a href="' + escAttr(s.url) + '">' + img(s, i > 3) + "</a>" : img(s, i > 3));
    const capText = s.video && s.url && s.caption ? '<a href="' + escAttr(s.url) + '">' + s.caption + "</a>" : s.caption;
    const cap = [capText, s.credit ? '<span class="staring__credit">' + s.credit + "</span>" : ""].filter(Boolean).join(" ");
    return '<figure id="' + slug(s) + '">' + pic + (cap ? "<figcaption>" + cap + "</figcaption>" : "") + "</figure>";
  };
  let h = read("staring/index.html");
  h = h.replace(/<!-- staring:start -->[\s\S]*?<!-- staring:end -->/, '<!-- staring:start --><div class="staring__grid">' + staringItems.map(fig).join("") + "</div><!-- staring:end -->");
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", url: BASE + "staring/", name: "Staring · Gretchen Pfeil",
    description: "Pictures Gretchen Pfeil has been looking at: art, pretty things and her own photos.", author: { "@id": BASE + "#person" }, inLanguage: "en",
    mainEntity: { "@type": "ItemList", itemListElement: staringItems.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: s.video ? { "@type": "VideoObject", name: text(s.caption || s.alt || ""), uploadDate: s.added, embedUrl: "https://www.youtube-nocookie.com/embed/" + vid(s), thumbnailUrl: thumb(s), url: s.url || undefined, description: text(s.alt || "") } : { "@type": "ImageObject", contentUrl: BASE + s.image, caption: text(s.caption || s.alt || ""), ...(s.mine ? { creator: { "@id": BASE + "#person" } } : {}) } })) } };
  h = h.replace(/<!-- ld:start -->[\s\S]*?<!-- ld:end -->/, "<!-- ld:start --><script type=\"application/ld+json\">" + JSON.stringify(ld) + "</script><!-- ld:end -->");
  write("staring/index.html", h);
  let idx = read("index.html");
  const strip = staringItems.slice(0, 3).map((s) => '<a href="staring/#' + slug(s) + '"' + (s.video ? ' class="is-video"' : "") + ">" + img(s, true) + "</a>").join("");
  idx = idx.replace(/<!-- staring-strip:start -->[\s\S]*?<!-- staring-strip:end -->/, "<!-- staring-strip:start -->" + strip + "<!-- staring-strip:end -->");
  write("index.html", idx);
}

// 3. sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const newest = pages.map((p) => p.date).filter(Boolean).sort().pop() || today;
const urls = [
  { url: BASE, date: newest },
  { url: BASE + "writing/", date: newest },
  { url: BASE + "about/", date: today },
  { url: BASE + "reading/", date: (readingItems[0] && readingItems[0].added) || today },
  { url: BASE + "staring/", date: (staringItems[0] && staringItems[0].added) || today },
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
