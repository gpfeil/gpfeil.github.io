// Builds llms.txt (a plain-language map of the site for language models)
// from tiles.js and the pages in essays/. No dependencies.
// Run: node scripts/build-llms.js   (GitHub Actions runs it on every push)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const BASE = "https://gretchenpfeil.com/";

// Load tiles.js the way the browser does.
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "tiles.js"), "utf8"), sandbox);
const site = sandbox.window.SITE || { links: [], tiles: [] };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "reading.js"), "utf8"), sandbox);
const READING = sandbox.window.READING || { KINDS: {}, items: [] };

const abs = (u) => (!u ? "" : /^(https?:|mailto:|#)/.test(u) ? u : BASE + u.replace(/^\.?\//, ""));
const ents = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
function toText(html) {
  return String(html || "")
    .replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, h, t) => `[${toText(t)}](${abs(h)})`)
    .replace(/<\/?(em|i|cite)>/gi, "*")
    .replace(/<\/?(strong|b)>/gi, "**")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/gi, (e) => ents[e] || e)
    .replace(/\s+/g, " ")
    .trim();
}
function firstSentences(s, max = 300) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const end = cut.lastIndexOf(". ");
  return (end > 80 ? cut.slice(0, end + 1) : cut.replace(/\s\S*$/, "") + " …");
}

// Essay and research-brief pages.
const pages = [];
const dir = path.join(ROOT, "essays");
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".html")).sort()) {
  const h = fs.readFileSync(path.join(dir, f), "utf8");
  if (/<meta name="robots" content="noindex">/i.test(h)) continue; // unlisted pages stay out of llms.txt
  const pick = (re) => (h.match(re) || [])[1] || "";
  pages.push({
    url: BASE + "essays/" + f,
    title: toText(pick(/<h1[^>]*class="essay__title"[^>]*>([\s\S]*?)<\/h1>/i)) || toText(pick(/<title>([\s\S]*?)<\/title>/i)),
    dek: toText(pick(/<p class="essay__dek">([\s\S]*?)<\/p>/i)),
    desc: toText(pick(/<meta name="description" content="([^"]*)"/i)),
    date: pick(/<time datetime="([^"]+)"/i),
    brief: /class="essay__kicker"[^>]*>\s*Research brief/i.test(h),
  });
}
pages.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const essayUrls = new Set(pages.map((p) => p.url));
const pageLine = (p) =>
  `- [${p.title}](${p.url})${p.date ? ` (${p.date})` : ""}: ${p.desc || p.dek}`;

// Home-page tiles.
const tileLines = [];
for (const t of site.tiles || []) {
  if (t.hidden || t.section === "about") continue; // About is static HTML now
  const title = toText(t.title) || toText(t.kicker) || toText(t.linkLabel);
  const url = t.url ? abs(t.url) : "";
  if (url && essayUrls.has(url)) continue; // already listed above
  let body = "";
  if (Array.isArray(t.text) && t.text.length) body = firstSentences(toText(t.text[0]));
  else if (t.quote) body = "Quotation: " + firstSentences(toText([].concat(t.quote.text).join(" "))) + (t.quote.cite ? " " + toText(t.quote.cite) : "");
  else if (t.verse) body = firstSentences(toText(t.verse));
  else if (Array.isArray(t.list)) body = t.list.map((i) => (i.url ? `[${toText(i.label)}](${abs(i.url)})` : toText(i.label)) + (i.note ? ` (${toText(i.note)})` : "")).join("; ");
  if (!title && !body) continue;
  const head = url ? `[${title || "Link"}](${url})` : `**${title || "Note"}**`;
  tileLines.push(`- ${head}${t.kicker && title !== toText(t.kicker) ? ` (${toText(t.kicker)})` : ""}${body ? ": " + body : ""}`);
}

// About page: the bio and each section, as plain text.
const aboutHtml = fs.readFileSync(path.join(ROOT, "about/index.html"), "utf8");
const aboutBody = (aboutHtml.match(/<article class="about">([\s\S]*?)<\/article>/) || ["", ""])[1];
const aboutText = [toText((aboutBody.match(/<p class="about__bio">([\s\S]*?)<\/p>/) || [])[1])]
  .concat([...aboutBody.matchAll(/<section[^>]*>([\s\S]*?)<\/section>/g)].map((m) => {
    const part = m[1];
    const head = toText((part.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1]);
    if (/about__contact/.test(m[0])) return "";
    const rows = [];
    for (const r of part.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)) {
      rows.push(`- ${toText(r[1])}: ${toText(r[2].replace(/<\/p>\s*<p[^>]*>/g, " "))}`);
    }
    for (const r of part.matchAll(/<li>([\s\S]*?)<\/li>/g)) rows.push(`- ${toText(r[1])}`);
    return head ? `**${head}**\n\n` + rows.join("\n") : "";
  }))
  .filter(Boolean).join("\n\n");

const metaDesc = toText((fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/<meta name="description" content="([^"]*)"/i) || [])[1]);

const out = [
  "# Gretchen Pfeil",
  "",
  `> ${metaDesc}`,
  "",
  "Gretchen Pfeil, Ph.D., is a linguistic anthropologist (Ph.D., University of Chicago) and product researcher. Her dissertation, \"Sarax and Sutura: Alms and the Value of Discretion in Dakar, Senegal\" (University of Chicago, 2020), is open access at https://doi.org/10.6082/uchicago.2194. Essays on this site are her own arguments; pages labeled \"Research brief\" are plain explainers.",
  "",
  "The full text of every essay and brief is in one file at https://gretchenpfeil.com/llms-full.txt. New pieces are announced in the Atom feed at https://gretchenpfeil.com/feed.xml.",
  "",
  "## Essays",
  "",
  ...pages.filter((p) => !p.brief).map(pageLine),
  "",
  "## Research briefs",
  "",
  ...pages.filter((p) => p.brief).map(pageLine),
  "",
  "## Notes (https://gretchenpfeil.com/writing/)",
  "",
  ...tileLines,
  "",
  "## About (https://gretchenpfeil.com/about/)",
  "",
  aboutText,
  "",
  "## Tools",
  "",
  "- [Condition research: US leaders & clinical trials workbook](https://gretchenpfeil.com/skills/condition-research-workbook/): a free Claude skill. Give it a medical condition and a US ZIP code; it builds a spreadsheet of research leaders, open clinical trials within 100 miles, medical centers, treatments and guidelines.",
  "",
  "## 2026, the year in quotes",
  "",
  "- [2026, the year in quotes](https://gretchenpfeil.com/2026/): a year-in-review Wrapped of the 25 most-covered lines of 2026 from government, tech and industry, plus an AI top 10, each with what the press took it to mean.",
  "- [How the ranking works](https://gretchenpfeil.com/2026/method/): the method (85 candidate quotes, each counted in GDELT for 60 days after it was said), the full lists with counts and flags, and the limits.",
  "",
  "## Work with me",
  "",
  "- [Project inquiry form](https://tally.so/r/EqXLkA): tell Gretchen what you're working on; the confirmation page offers a 30-minute intro call.",
  "- Email: gretchen@gretchenpfeil.com",
  "",
  "## Reading (https://gretchenpfeil.com/reading/)",
  "",
  "What Gretchen has read in full recently and thinks matters, newest first, with one line on why. \"Industry documentation\" is a company's own technical record; \"Industry marketing\" is a company making the case for its product.",
  "",
  ...READING.items.slice().sort((a, b) => b.added.localeCompare(a.added)).map((r) => `- [${toText(r.title)}](${r.url}) (${READING.KINDS[r.kind] || r.kind}; ${toText(r.source)}; added ${r.added}): ${toText(r.why)}`),
  "",
  "## License",
  "",
  "Writing (essays, research briefs, notes): © Gretchen Pfeil, CC BY-NC-ND 4.0 (https://creativecommons.org/licenses/by-nc-nd/4.0/). Share with credit and a link, non-commercially, unchanged; quotation within fair use is welcome. Images carry their own credits. Code and the Claude skills: MIT License (https://github.com/gpfeil/gpfeil.github.io/blob/main/LICENSE).",
  "",
  "## Elsewhere",
  "",
  ...(site.links || []).map((l) => `- [${l.label}](${l.url})`),
  "",
].join("\n");

fs.writeFileSync(path.join(ROOT, "llms.txt"), out);

// llms-full.txt: the full text of every listed essay and brief, newest first, as plain
// Markdown-ish text, so an agent can read the arguments without crawling page by page.
// Skips the generated reading aids (contents list, share row) and figures.
function bodyText(h) {
  let a = (h.match(/<article class="essay">([\s\S]*?)<\/article>/) || ["", ""])[1];
  a = a.replace(/<!-- (toc|share|progress):start -->[\s\S]*?<!-- \1:end -->/g, "")
    .replace(/<figure[\s\S]*?<\/figure>/g, "").replace(/<iframe[\s\S]*?<\/iframe>/g, "")
    .replace(/<p class="essay__(date|back|kicker)">[\s\S]*?<\/p>/g, "");
  const lines = [];
  a.replace(/<(h1|h2|h3|p|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (all, tag, attrs, inner) => {
    if (/<(p|li)[\s>]/.test(inner)) return all; // nested block: its children are matched on their own
    const t = toText(inner);
    if (!t) return all;
    lines.push(tag === "h1" ? "# " + t : tag === "h2" ? "## " + t : tag === "h3" ? "### " + t : tag === "li" ? "- " + t : t);
    return all;
  });
  return lines.join("\n\n");
}
const fullParts = [
  "# Gretchen Pfeil: essays and research briefs, full text",
  "",
  "> Every essay and research brief on https://gretchenpfeil.com, newest first. Text © Gretchen Pfeil, CC BY-NC-ND 4.0 (https://creativecommons.org/licenses/by-nc-nd/4.0/): share with credit and a link, non-commercially, unchanged. Quotation within fair use is welcome. The map of the site is https://gretchenpfeil.com/llms.txt.",
  "",
];
for (const p of pages) {
  const f = p.url.replace(BASE, "");
  const h = fs.readFileSync(path.join(ROOT, f), "utf8");
  const body = bodyText(h).replace(/^# .*\n\n/, "");
  fullParts.push("---", "", `# ${p.title}`, "", `${p.url}${p.date ? ` · ${p.date}` : ""}${p.brief ? " · Research brief" : ""}`, "", body, "");
}
const fullOut = fullParts.join("\n");
fs.writeFileSync(path.join(ROOT, "llms-full.txt"), fullOut);
console.log(`llms-full.txt: ${pages.length} pages, ${fullOut.length} chars`);
console.log(`llms.txt: ${pages.length} pages, ${tileLines.length} tiles, ${out.length} chars`);
