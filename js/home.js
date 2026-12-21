// Landing page. Two parts, both built from tiles.js (window.SITE):
//
// 1. The lead essay. scripts/build-static.js writes the newest essay into the
//    page (between <!-- lead:start --> and <!-- lead:end -->) so it works with no
//    JavaScript. In the browser this script swaps in the essay most read this
//    month that this visitor hasn't read yet:
//      - counts come from GoatCounter's public counter (Settings: "Allow adding
//        visitor counts on your website" must be on; if it is off, the newest
//        essay stays), cached in this browser for six hours;
//      - essays this visitor has read are remembered in this browser only
//        (localStorage "read-essays", written by js/read.js on essay pages).
// 2. The "New" line (three newest pieces of any kind) is written by
//    build-static.js only; nothing to do here.
//
// window.HOME.lead() is shared with build-static.js so both draw the same HTML.
(function () {
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // The opening of an essay in her words: the first paragraph of its tile,
  // italics kept, other markup dropped, cut at a sentence after ~320 characters.
  function hook(t) {
    var h = String((t.text && t.text[0]) || "")
      .replace(/<(\/?)(em|i|cite)>/gi, "\u0001$1$2\u0002")
      .replace(/<[^>]+>/g, "")
      .replace(/\u0001/g, "<").replace(/\u0002/g, ">");
    if (h.replace(/<[^>]+>/g, "").length > 320) {
      var parts = h.match(/[^.!?…]+[.!?…]+["”’)]*\s*/g) || [h], out = "";
      for (var i = 0; i < parts.length; i++) {
        if (out && (out + parts[i]).replace(/<[^>]+>/g, "").length > 320) break;
        out += parts[i];
      }
      h = out.trim();
    }
    return h;
  }
  function lead(t, label) {
    var pos = t.imagePosition ? ' style="object-position:' + esc(t.imagePosition) + '"' : "";
    return '<a class="lead__img" href="' + esc(t.url) + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + esc(t.image) + '" alt="' + esc(t.imageAlt || "") + '"' + pos + '></a>' +
      '<div class="lead__text"><p class="k">' + esc(label) + '</p>' +
      '<h2><a href="' + esc(t.url) + '">' + t.title + '</a></h2>' +
      '<p class="lead__hook">' + hook(t) + '</p>' +
      '<a class="more" href="' + esc(t.url) + '">Read the essay →</a></div>';
  }
  function essays(tiles) {
    return tiles.filter(function (t) {
      return !t.hidden && t.kicker === "Essay" && t.image && t.url && /^essays\//.test(t.url) && t.added;
    }).sort(function (a, b) { return b.added.localeCompare(a.added); });
  }
  window.HOME = { lead: lead, hook: hook, essays: essays };

  var box = typeof document !== "undefined" && document.getElementById && document.getElementById("lead");
  if (!box || !window.fetch) return;
  var list = essays((window.SITE && window.SITE.tiles) || []);
  if (!list.length) return;

  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var read = get("read-essays") || [];
  var unread = list.filter(function (t) { return read.indexOf("/" + t.url) < 0; });
  if (!unread.length) return; // read them all: leave the newest

  function show(t, label) {
    box.innerHTML = lead(t, label);
    box.setAttribute("data-lead", t.url);
  }
  // Until counts arrive, the newest unread essay (often the one already shown).
  if (unread[0] !== list[0]) show(unread[0], "New to you");

  function pick(counts) {
    var ranked = unread.filter(function (t) { return counts[t.url] > 0; })
      .sort(function (a, b) { return counts[b.url] - counts[a.url]; });
    if (ranked.length) show(ranked[0], "Most read this month");
  }
  var cache = get("home-counts");
  if (cache && cache.t && Date.now() - cache.t < 6 * 3600 * 1000 && cache.counts) return pick(cache.counts);
  Promise.all(list.map(function (t) {
    return fetch("https://gpfeil.goatcounter.com/counter/" + encodeURIComponent("/" + t.url) + ".json?start=month")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return [t.url, j ? parseInt(String(j.count).replace(/[^0-9]/g, ""), 10) || 0 : 0]; })
      .catch(function () { return [t.url, 0]; });
  })).then(function (rows) {
    var counts = {};
    rows.forEach(function (r) { counts[r[0]] = r[1]; });
    set("home-counts", { t: Date.now(), counts: counts });
    pick(counts);
  });
})();
