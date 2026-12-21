// Tells IndexNow (Bing, Yandex and others; Google does not use it) which pages
// changed in a push, so new and edited essays get re-crawled within hours.
// Run by GitHub Actions after each deploy:
//   node scripts/indexnow.js <changed file> <changed file> ...
// With no arguments it submits every URL in sitemap.xml.
// The key file at the site root (f4f9f352835bc83ef94059f77fd2f3ee.txt) proves the site is ours.
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const HOST = "gretchenpfeil.com";
const BASE = "https://" + HOST + "/";
const KEY = "f4f9f352835bc83ef94059f77fd2f3ee";

const files = process.argv.slice(2);
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const all = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = new Set();
if (!files.length) all.forEach((u) => urls.add(u));
for (const f of files) {
  if (/^essays\/.+\.html$/.test(f)) urls.add(BASE + f);
  else if (/(^|\/)index\.html$/.test(f) && !/^(archive|Claude outputs)\//.test(f)) urls.add(BASE + f.replace(/index\.html$/, ""));
  else if (f === "tiles.js" || /^scripts\//.test(f)) { urls.add(BASE); urls.add(BASE + "writing/"); }
  else if (/^2026\/(data|wrapped)\./.test(f)) urls.add(BASE + "2026/");
  if (f === "feed.xml" || f === "llms.txt" || f === "llms-full.txt") urls.add(BASE + f);
}
const list = [...urls].filter((u) => all.includes(u) || /\.(xml|txt)$/.test(u));
if (!list.length) { console.log("indexnow: nothing to submit"); process.exit(0); }
fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: BASE + KEY + ".txt", urlList: list }),
}).then((r) => {
  console.log("indexnow: " + r.status + " for " + list.length + " URL(s)");
  list.forEach((u) => console.log("  " + u));
}).catch((e) => { console.log("indexnow: failed, " + e.message); });
