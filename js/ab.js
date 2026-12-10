// A/B test of the landing page look (Dec 2026).
//   A = the current "Blend, quiet" look.
//   B = the FT-leaning look on a Porcelain tint (css/home-b.css).
// Each visitor is assigned A or B at random, once, and keeps it (localStorage).
// Preview either one with ?ab=a or ?ab=b (that also sets this browser's variant).
// Recorded in GoatCounter as events:
//   ab-home-a / ab-home-b                one per landing-page view, by variant
//   home-<section>-<label>--a / --b      landing-page clicks, by variant (js/track.js)
//   ext-email-work--a / --b, ext-case-studies--a / --b   the two pre-tagged links
// To end the test: remove the ab.js and home-b.css lines from index.html.
(function () {
  var KEY = "ab-home-2026-12";
  var root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var forced = (location.search.match(/[?&]ab=([ab])\b/i) || [])[1];
  var v = forced ? forced.toLowerCase() : get();
  if (v !== "a" && v !== "b") v = Math.random() < 0.5 ? "a" : "b";
  set(v);
  root.setAttribute("data-ab", v);
  window.AB_HOME = v;

  // Tag the links GoatCounter counts by itself with the variant.
  document.addEventListener("DOMContentLoaded", function () {
    var links = document.querySelectorAll("[data-goatcounter-click]");
    for (var i = 0; i < links.length; i++) {
      var name = links[i].getAttribute("data-goatcounter-click");
      if (!/--[ab]$/.test(name)) links[i].setAttribute("data-goatcounter-click", name + "--" + v);
    }
  });

  // One exposure event per view, once GoatCounter has loaded.
  var tries = 0;
  (function send() {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "ab-home-" + v, title: "Landing page variant " + v.toUpperCase(), event: true });
    } else if (tries++ < 40) {
      setTimeout(send, 250);
    }
  })();
})();
