// Click tracking for GoatCounter, on every page. Counts as events:
//   out-<host>          a link to another site
//   email               a mailto: link
//   file-<name>         a PDF or other file opened from the site
//   home-<section>-<label>  a link clicked on the landing page (which door, button or nav item)
// Links that already carry data-goatcounter-click are left to GoatCounter itself.
(function () {
  var home = location.pathname === "/" || /\/index\.html$/.test(location.pathname) && !/\/(writing|essays)\//.test(location.pathname);
  function slug(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "link";
  }
  function eventFor(a) {
    var href = a.getAttribute("href") || "";
    if (/^mailto:/i.test(href)) return "email";
    var url;
    try { url = new URL(href, location.href); } catch (e) { return null; }
    if (/\.(pdf|docx?|pptx?|xlsx?|zip)$/i.test(url.pathname)) return "file-" + slug(url.pathname.split("/").pop());
    if (url.host && url.host !== location.host) return "out-" + url.host.replace(/^www\./, "");
    if (home) {
      var sec = a.closest("[id]");
      return "home-" + slug(sec ? sec.id : "page") + "-" + slug(a.textContent) + (window.AB_HOME ? "--" + window.AB_HOME : "");
    }
    return null;
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a || a.hasAttribute("data-goatcounter-click")) return;
    var name = eventFor(a);
    if (!name || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({
      path: name,
      title: (a.textContent || "").trim().slice(0, 200) || a.getAttribute("href"),
      event: true
    });
  }, true);
})();
