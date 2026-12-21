// Remembers, in this browser only, which essays this visitor has read (past
// halfway down the page), so the landing page can lead with one they haven't.
// Stored in localStorage "read-essays" as a list of paths; never sent anywhere.
(function () {
  var path = location.pathname, done = false;
  function mark() {
    if (done) return;
    var seen = (window.scrollY || 0) + window.innerHeight;
    if (seen < document.documentElement.scrollHeight * 0.5) return;
    done = true;
    try {
      var list = JSON.parse(localStorage.getItem("read-essays") || "[]");
      if (list.indexOf(path) < 0) { list.push(path); localStorage.setItem("read-essays", JSON.stringify(list.slice(-200))); }
    } catch (e) {}
    window.removeEventListener("scroll", onScroll);
  }
  var timer = null;
  function onScroll() { if (!timer) timer = setTimeout(function () { timer = null; mark(); }, 300); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", mark);
})();
