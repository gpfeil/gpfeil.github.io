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
    var label = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    return '<li><a href="' + esc(t.url) + '">' + t.title + '</a> <time datetime="' + esc(t.added) + '">' + esc(label) + '</time></li>';
  }).join("");
})();
