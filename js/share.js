// "Share this essay" row (written into each essay by scripts/build-static.js).
// LinkedIn, X, Bluesky and Email are plain links that GoatCounter counts itself
// (data-goatcounter-click="share-<where>-<essay>"). This script adds the two
// buttons a plain link can't do:
//   Share…     the phone's own share sheet; shown only where the browser has one,
//              counted only when the share is completed (share-native-<essay>)
//   Copy link  copies the address (share-copy-<essay>)
// Every shared address ends in ?ref=share-<where>, which GoatCounter records as
// the referrer, so visits that arrive through a share show up as well.
(function () {
  var box = document.querySelector(".essay__share");
  if (!box) return;
  var url = box.getAttribute("data-url");
  var title = box.getAttribute("data-title");
  var slug = url.split("/").pop().replace(/\.html$/, "");
  function count(where) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "share-" + where + "-" + slug, title: "Share (" + where + "): " + title, event: true });
    }
  }
  var native = box.querySelector(".essay__share-native");
  if (navigator.share && native) native.hidden = false;
  box.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("button[data-share]");
    if (!b) return;
    if (b.getAttribute("data-share") === "native") {
      navigator.share({ title: title, url: url + "?ref=share-native" }).then(function () { count("native"); }, function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url + "?ref=share-copy").then(function () {
        count("copy");
        b.textContent = "Link copied";
        setTimeout(function () { b.textContent = "Copy link"; }, 2000);
      });
    }
  });
})();
