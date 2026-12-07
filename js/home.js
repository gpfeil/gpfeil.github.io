// Fills the landing page's "Writing" door with the three newest essays from
// tiles.js, so it stays current. The HTML already lists three as a fallback.
(function () {
  var tiles = (window.SITE && window.SITE.tiles) || [];
  var list = document.getElementById("latest");
  if (!list) return;
  var essays = tiles.filter(function (t) {
    return !t.hidden && t.url && /^essays\//.test(t.url) && t.kicker === "Essay" && t.added;
  }).sort(function (a, b) { return b.added.localeCompare(a.added); }).slice(0, 3);
  if (!essays.length) return;
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  list.innerHTML = essays.map(function (t) {
    var d = new Date(t.added + "T12:00:00");
    var label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return '<li><a href="' + esc(t.url) + '">' + t.title + '</a> <time datetime="' + esc(t.added) + '">' + esc(label) + '</time></li>';
  }).join("");
})();

// "Right now": the newest note from tiles.js, and the three most-read pieces
// this month from GoatCounter's public counter (Settings: "Allow adding
// visitor counts on your website" must be on; if it is off, the box stays hidden).
(function () {
  var tiles = (window.SITE && window.SITE.tiles) || [];
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return d.textContent || ""; }

  // Newest note
  var notes = tiles.filter(function (t) { return !t.hidden && t.section === "notes" && t.added; })
    .sort(function (a, b) { return b.added.localeCompare(a.added); });
  var box = document.getElementById("newest-note");
  if (box && notes.length) {
    var n = notes[0];
    var body = (n.text && n.text[0]) || (n.quote && [].concat(n.quote.text).join(" ")) || n.verse || "";
    body = strip(body); if (body.length > 220) body = body.slice(0, 217).replace(/\s+\S*$/, "") + "…";
    var title = n.title ? strip(n.title) : "";
    box.querySelector(".right-now__label").textContent = "Newest note · " +
      new Date(n.added + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
    box.querySelector(".right-now__note").innerHTML =
      (title ? '<p class="right-now__title">' + (n.url ? '<a href="' + esc(n.url) + '">' + esc(title) + '</a>' : esc(title)) + '</p>' : '') +
      (body ? '<p>' + esc(body) + '</p>' : '');
    box.hidden = false;
  }

  // Most read this month
  var list = document.getElementById("most-read");
  var pieces = tiles.filter(function (t) { return !t.hidden && t.url && /^essays\//.test(t.url); });
  if (!list || !pieces.length || !window.fetch) return;
  Promise.all(pieces.map(function (t) {
    var path = "/" + t.url;
    return fetch("https://gpfeil.goatcounter.com/counter/" + encodeURIComponent(path) + ".json?start=month")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return { t: t, n: j ? parseInt(String(j.count).replace(/[^0-9]/g, ""), 10) || 0 : 0 }; })
      .catch(function () { return { t: t, n: 0 }; });
  })).then(function (rows) {
    rows = rows.filter(function (r) { return r.n > 0; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    if (!rows.length) return;
    var top = rows[0].n;
    list.querySelector("ol").innerHTML = rows.map(function (r) {
      var w = Math.max(12, Math.round(100 * r.n / top));
      return '<li><a href="' + esc(r.t.url) + '">' + r.t.title + '</a><span class="right-now__bar" style="width:' + w + '%" aria-hidden="true"></span></li>';
    }).join("");
    list.hidden = false;
  });
})();
