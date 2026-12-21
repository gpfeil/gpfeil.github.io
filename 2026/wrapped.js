// 2026, the year in quotes: one card per screen. Scroll or swipe up for the next card;
// on a quote card, swipe sideways (or tap "What the press heard") for the press reading.
// Counting goes to GoatCounter as events:
//   wrapped-pick-<n>    someone picked quote n as their card
//   wrapped-share-<n>   someone shared, downloaded, or copied the link to quote n
//   wrapped-arrive-<n>  someone opened a shared link (/2026#n)
//   wrapped-to-home     a click from any card to gretchenpfeil.com (also tagged ?ref=wrapped2026)
(function () {
  "use strict";
  // The lists as plain HTML (written by scripts/build-static.js for search engines,
  // agents and visitors without JavaScript) give way to the cards.
  var plain = document.getElementById("static-list");
  if (plain) plain.parentNode.removeChild(plain);
  var W = window.WRAPPED, Q = {};
  W.quotes.forEach(function (q) { Q[q.n] = q; });
  var HOME = "https://gretchenpfeil.com/?ref=wrapped2026";
  var COLORS = { pink: "#FF4FA3", lime: "#C6F432", blue: "#2B4BFF", orange: "#FF6A2B", ink: "#121018", cream: "#FFF4E0" };
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BEHAVIOR = reduce ? "auto" : "smooth";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function day(iso) { var p = iso.split("-"); return MONTHS[+p[1] - 1] + " " + (+p[2]); }
  function label(q, ctx) {
    if (ctx === "ai" || !q.rank) return "AI #" + q.ai + (q.rank ? " · #" + q.rank + " overall" : " of 10");
    return "#" + q.rank + " of 25" + (q.ai ? " · AI #" + q.ai : "");
  }
  function short(q, max) {
    var t = q.quote.replace(/^…\s*/, "").replace(/\s*…$/, "");
    return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
  }
  function count(name, title) {
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: name, title: title || name, event: true });
  }

  var homeLink = '<a class="home-link" href="' + HOME + '" data-goatcounter-click="wrapped-to-home" data-goatcounter-title="From the 2026 Wrapped">gretchenpfeil.com' +
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></a>';
  var arrow = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></svg>';
  var down = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15"/><path d="M6 13l6 6 6-6"/></svg>';
  function nextBtn(text, alt) { return '<button class="btn' + (alt ? " btn--alt" : "") + '" data-act="next">' + (text || "Next") + " " + down + "</button>"; }

  // ---------- Card markup ----------
  function quoteSize(t) { var l = t.length; return l < 30 ? 52 : l < 55 ? 44 : l < 80 ? 38 : 33; }
  // A quote card holds two panels side by side: the quote, and what the press heard.
  function quoteCard(q, inOverlay, ctx) {
    var accent = q.color === "pink" ? "lime" : q.color === "blue" ? "pink" : q.color === "lime" ? "blue" : "cream";
    var meta = '<div class="meta"><p class="eyebrow">' + label(q, ctx) + " · " + day(q.date) + '</p><span class="pill">' + fmt(q.count) + " articles</span></div>";
    return '<section class="card quote bg-' + q.color + '" data-n="' + q.n + '" aria-label="Quote ' + label(q, ctx) + '">' +
      '<div class="slides">' +
      '<div class="panel front" aria-label="The quote">' +
      '<p class="mark" aria-hidden="true" style="color:' + COLORS[accent] + '">\u201c</p>' + meta +
      '<div class="said-block"><blockquote style="font-size:' + quoteSize(q.quote) + 'px">\u201c' + esc(q.quote) + '\u201d</blockquote>' +
      '<p class="who">' + esc(q.speaker) + '</p><p class="role">' + esc(q.role) + "</p></div>" +
      '<div class="btns"><button class="btn" data-act="flip">What the press heard ' + arrow + "</button>" +
      '<button class="btn btn--ghost" data-act="mine" data-n="' + q.n + '">Make this my card</button></div></div>' +
      '<div class="panel back" aria-label="What the press heard">' + meta +
      '<h2 class="display">What the press heard</h2>' +
      '<div class="chips">' + q.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<p class="heard">' + esc(q.heard) + "</p>" +
      '<p class="said">' + esc(q.speaker) + ", " + day(q.date) + ': \u201c' + esc(q.quote) + '\u201d</p>' +
      '<p class="count">' + fmt(q.count) + " articles in 60 days</p>" +
      (q.flag ? '<p class="flag">' + esc(q.flag) + "</p>" : "") +
      '<div class="btns"><button class="btn btn--ghost" data-act="mine" data-n="' + q.n + '">Make this my card</button>' +
      '<div class="btns btns--row"><button class="btn btn--ghost" data-act="unflip">\u2190 The quote</button>' +
      (inOverlay ? "" : nextBtn("Next")) + "</div></div></div>" +
      '</div><div class="dots" aria-hidden="true"><i class="on"></i><i></i></div></section>';
  }
  function statCard(s) {
    var extra = "";
    if (s.key === "who") {
      extra = '<div class="bars" aria-hidden="true">' +
        [["Trump", 11, "ink"], ["Pope Leo", 2, "blue"], ["Hegseth", 2, "blue"], ["10 others", 1, "pink"]].map(function (b) {
          return '<div class="bar"><span>' + b[0] + '</span><i style="width:' + (b[1] * 19) + 'px;background:' + COLORS[b[2]] + '"></i><b>' + (b[0] === "10 others" ? "1 each" : b[1]) + "</b></div>";
        }).join("") + "</div>";
    }
    return '<section class="card stat bg-' + s.color + '">' +
      '<div class="blob" style="width:300px;height:300px;border-radius:50%;border:36px solid ' + COLORS[s.color === "pink" ? "lime" : "pink"] + ';bottom:-190px;right:-190px"></div>' +
      '<p class="eyebrow">' + esc(s.label) + '</p><p class="display big' + (s.big.length > 9 ? " long" : "") + '">' + esc(s.big) + "</p>" +
      '<p class="body" style="margin-top:18px">' + esc(s.line) + "</p>" + extra +
      '<p class="small" style="margin-top:auto">' + esc(s.small) + "</p></section>";
  }
  function row(n, rankText) {
    var q = Q[n];
    return '<li><button class="row" data-open="' + n + '"><span class="r">' + rankText + '</span><span class="q"><span class="qt">\u201c' + esc(short(q, 64)) +
      '\u201d</span><span class="s">' + esc(q.speaker) + " · " + day(q.date) + '</span></span><span class="c">' + fmt(q.count) + "</span></button></li>";
  }
  function threadCard(t) {
    return '<section class="card thread bg-' + t.color + '"><p class="eyebrow">A thread</p>' +
      '<h2 class="display" style="font-size:38px;line-height:.98;margin-top:10px">' + esc(t.title) + '</h2><p class="small" style="margin-top:8px">' + esc(t.line) + "</p>" +
      '<ol class="list">' + t.cards.map(function (n) { return row(n, Q[n].rank ? "#" + Q[n].rank : "AI" + Q[n].ai); }).join("") + "</ol>" +
      '<div class="btns">' + nextBtn("Next", t.color === "ink") + "</div></section>";
  }
  function restCard(from, to, first) {
    var items = []; for (var n = from; n <= to; n++) items.push(row(n, "#" + n));
    return '<section class="card bg-cream"><p class="eyebrow">The rest of the top 25</p>' +
      '<h2 class="display" style="font-size:44px;line-height:.95;margin-top:8px">#' + from + " to #" + to + "</h2>" +
      (first ? '<p class="small" style="margin-top:6px">Tap any line for what the press heard. Numbers are articles in 60 days.</p>' : "") +
      '<ol class="list">' + items.join("") + "</ol>" +
      '<div class="btns">' + nextBtn("Next") + "</div></section>";
  }
  function aiIntroCard() {
    return '<section class="card bg-blue"><div class="blob" style="width:300px;height:300px;border-radius:50%;background:#C6F432;top:-110px;right:-120px"></div>' +
      '<div class="blob" style="width:140px;height:140px;background:#FF4FA3;bottom:170px;left:-40px;transform:rotate(-14deg);border-radius:20px"></div>' +
      '<p class="eyebrow">Part two</p><h2 class="display" style="font-size:58px;line-height:.92;margin-top:auto">Meanwhile, in AI\u2026</h2>' +
      '<p class="body" style="margin-top:16px">The ten most-covered things said about AI this year, whoever said them. Two of them already made the top 25.</p>' +
      '<div class="btns">' + nextBtn("Start with AI #1", true) + "</div></section>";
  }
  function openerCard() {
    return '<section class="card opener bg-pink">' +
      '<div class="blob" style="width:340px;height:340px;border-radius:50%;background:#C6F432;top:-90px;right:-120px"></div>' +
      '<div class="blob" style="width:260px;height:260px;border-radius:42% 58% 60% 40%/45% 40% 60% 55%;background:#2B4BFF;bottom:120px;left:-110px"></div>' +
      '<div class="blob" style="width:120px;height:120px;background:#FF6A2B;bottom:260px;right:30px;transform:rotate(18deg);border-radius:18px"></div>' +
      '<p class="eyebrow">A Gretchen Pfeil special</p>' +
      '<div style="margin-top:auto"><p class="display year">2026</p><h1 class="display">The year in quotes</h1>' +
      '<p class="body" style="margin-top:18px;max-width:320px">The 25 most-covered lines of the year from government, tech and industry, plus an AI top 10. Here is what was said, and what the press heard.</p></div>' +
      '<div class="btns">' + nextBtn("Scroll to start") + "</div></section>";
  }
  function closingStatCard() {
    var c = W.closing;
    return '<section class="card stat bg-ink"><div class="blob" style="width:260px;height:260px;border-radius:50%;background:#2B4BFF;top:-90px;right:-110px"></div>' +
      '<p class="eyebrow">One last number</p><h2 class="display" style="font-size:44px;line-height:.95;margin-top:12px">' + esc(c.big) + "</h2>" +
      '<p class="display big" style="color:#C6F432">' + esc(c.nums) + '</p><p class="body" style="margin-top:16px">' + esc(c.line) + "</p>" +
      '<p class="small" style="margin-top:auto">' + esc(c.small) + "</p></section>";
  }
  function closerCard() {
    return '<section class="card bg-orange"><div class="blob" style="width:240px;height:240px;border-radius:50%;background:#FF4FA3;top:-80px;right:-80px"></div>' +
      '<p class="eyebrow">That was 2026</p><h2 class="display" style="font-size:54px;line-height:.95;margin-top:auto">That was 2026, as the press heard it.</h2>' +
      '<p class="body" style="margin-top:16px">Pick the line that stuck with you and make it your card.</p>' +
      '<div class="btns">' + nextBtn("Pick your line") +
      '<a class="btn btn--ghost" href="method/">How the ranking works</a>' +
      '<button class="btn btn--ghost" data-act="restart">Back to the top</button></div></section>';
  }
  function pickCard() {
    var cols = ["pink", "lime", "orange", "sky", "cream"];
    var tiles = W.quotes.map(function (q, i) {
      return '<button class="tile" aria-pressed="false" data-pick="' + q.n + '" style="background:' + (cols[i % 5] === "sky" ? "#6F86FF" : COLORS[cols[i % 5]]) + '">' +
        '<span class="r">' + (q.rank ? "#" + q.rank : "AI #" + q.ai) + " · " + esc(q.speaker) + '</span><span class="q">\u201c' + esc(short(q, 56)) + '\u201d</span></button>';
    }).join("");
    return '<section class="card bg-ink pick"><p class="eyebrow">Pick your line</p>' +
      '<h2 class="display" style="font-size:34px;line-height:.98;margin-top:8px">Which one stuck with you?</h2>' +
      '<div class="grid" role="group" aria-label="The 30 quotes">' + tiles + "</div>" +
      '<div class="btns" style="padding-top:12px"><button class="btn btn--alt" data-act="make" disabled>Make my card</button></div></section>';
  }
  function shareCard() {
    return '<section class="card bg-cream share" hidden><p class="eyebrow">Your card</p>' +
      '<div class="preview"><img alt="" id="share-img"></div>' +
      '<p class="your-link">Your link: <a id="share-link" href="#"></a></p><p class="status" role="status" id="share-status"></p>' +
      '<div class="btns"><button class="btn" data-act="share">Share link</button>' +
      '<div class="btns btns--row"><button class="btn btn--ghost" data-act="download">Save image</button>' +
      '<button class="btn btn--ghost" data-act="copy">Copy link</button></div>' +
      '<button class="btn btn--ghost" data-act="back-to-pick">Pick another</button></div></section>';
  }

  // ---------- The sequence ----------
  var S = W.stats, T = W.threads, seq = [];
  seq.push(openerCard());
  S.forEach(function (s) { seq.push(statCard(s)); });
  seq.push(quoteCard(Q[1]));
  seq.push(threadCard(T.iran));
  [2, 3, 4, 5].forEach(function (n) { seq.push(quoteCard(Q[n])); });
  seq.push(threadCard(T.pope));
  [6, 7, 8, 9, 10].forEach(function (n) { seq.push(quoteCard(Q[n])); });
  seq.push(restCard(11, 15, true), restCard(16, 20), restCard(21, 25));
  seq.push(aiIntroCard());
  W.quotes.filter(function (q) { return q.ai; }).sort(function (a, b) { return a.ai - b.ai; })
    .forEach(function (q) { seq.push(quoteCard(q, false, "ai")); });
  W.aiStats.forEach(function (s) { seq.push(statCard(s)); });
  seq.push(threadCard(T.slow), threadCard(T.anthropic));
  seq.push(closingStatCard(), closerCard(), pickCard(), shareCard());

  var frame = document.getElementById("frame");
  var stage = document.getElementById("stage");
  stage.insertAdjacentHTML("beforeend", seq.join(""));
  var cards = [].slice.call(stage.querySelectorAll(":scope > .card"));
  cards.forEach(function (c) { c.insertAdjacentHTML("afterbegin", homeLink); });
  var PICK = cards.length - 2, SHARE = cards.length - 1;
  var cur = 0, picked = null;
  var bar = document.getElementById("bar");
  var upBtn = document.getElementById("prev"), downBtn = document.getElementById("next");
  var live = document.getElementById("live");

  // ---------- Where we are ----------
  function visibleCount() { return cards[SHARE].hidden ? cards.length - 1 : cards.length; }
  function sync() {
    var h = stage.clientHeight || 1, i = Math.min(Math.round(stage.scrollTop / h), visibleCount() - 1);
    if (i !== cur) { cur = i; live.textContent = "Card " + (cur + 1) + " of " + visibleCount(); }
    bar.style.width = ((cur + 1) / visibleCount() * 100) + "%";
    var c = cards[cur];
    frame.className = "frame on-" + ((c.className.match(/bg-(\w+)/) || [])[1] || "pink");
    upBtn.disabled = cur === 0; downBtn.disabled = cur >= visibleCount() - 1;
  }
  var ticking = false;
  stage.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; sync(); }); }
  }, { passive: true });
  window.addEventListener("resize", sync);
  sync();

  function go(i) {
    i = Math.max(0, Math.min(i, visibleCount() - 1));
    // Long jumps (to the top, to your card) go straight there; one card at a time glides.
    stage.scrollTo({ top: i * stage.clientHeight, behavior: Math.abs(i - cur) > 1 ? "auto" : BEHAVIOR });
  }
  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }

  // Each quote card's two panels: swipe sideways, or use the buttons.
  function slideTo(card, side) {
    var s = card.querySelector(".slides"); if (!s) return;
    s.scrollTo({ left: side ? s.clientWidth : 0, behavior: BEHAVIOR });
  }
  function watchSlides(root) {
    [].forEach.call(root.querySelectorAll(".slides"), function (s) {
      s.addEventListener("scroll", function () {
        var back = s.scrollLeft > s.clientWidth / 2, d = s.parentNode.querySelectorAll(".dots i");
        if (d.length) { d[0].classList.toggle("on", !back); d[1].classList.toggle("on", back); }
        s.querySelector(".front").inert = back; s.querySelector(".back").inert = !back;
      }, { passive: true });
      s.querySelector(".back").inert = true;
    });
  }
  watchSlides(stage);

  // ---------- One quote on its own (overlay) ----------
  var overlay = document.getElementById("overlay");
  var lastFocus = null;
  function openQuote(n) {
    var q = Q[n]; if (!q) return;
    lastFocus = document.activeElement;
    overlay.innerHTML = '<button class="close" data-act="close" aria-label="Close">\u00d7</button>' + quoteCard(q, true);
    overlay.querySelector(".card").insertAdjacentHTML("afterbegin", homeLink);
    watchSlides(overlay);
    overlay.classList.add("is-open");
    stage.inert = true;
    overlay.querySelector(".close").focus();
  }
  function closeQuote() {
    overlay.classList.remove("is-open"); overlay.innerHTML = "";
    stage.inert = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---------- Pick and share ----------
  function setPick(n) {
    picked = n;
    [].forEach.call(stage.querySelectorAll("[data-pick]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-pick") === n)); });
    cards[PICK].querySelector('[data-act="make"]').disabled = !n;
  }
  function makeCard(n) {
    setPick(n);
    count("wrapped-pick-" + n, "Picked: " + Q[n].speaker + ", " + short(Q[n], 60));
    if (overlay.classList.contains("is-open")) closeQuote();
    cards[SHARE].hidden = false;
    sync();
    go(SHARE);
    var img = document.getElementById("share-img"), sl = document.getElementById("share-link");
    sl.href = shareUrl(n); sl.textContent = shareUrl(n).replace("https://", "").replace(/\/$/, "");
    img.removeAttribute("src");
    status("Making your card…");
    drawShare(Q[n]).then(function (canvas) {
      img.src = canvas.toDataURL("image/png");
      img.alt = "Your card: " + Q[n].speaker + ", \u201c" + Q[n].quote + "\u201d";
      img._canvas = canvas;
      status("");
    });
  }
  // Shared links go to a small page per quote (2026/q/<n>/) that carries its own preview image,
  // then sends the visitor on to /2026#<n>.
  function shareUrl(n) { return "https://gretchenpfeil.com/2026/q/" + n + "/"; }
  function status(t) { document.getElementById("share-status").textContent = t; }
  function blob(canvas) { return new Promise(function (res) { canvas.toBlob(res, "image/png"); }); }
  function download(canvas, n) {
    var a = document.createElement("a");
    a.download = "my-2026-quote-" + n + ".png"; a.href = canvas.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  }
  // Share sends the link only: its preview already shows the quote card, so apps like
  // iMessage don't show the picture twice. "Save image" hands over the picture alone.
  function doShare() {
    var n = picked, q = Q[n];
    var data = { title: "2026, the year in quotes", text: "My quote of 2026: " + q.speaker + ", \u201c" + short(q, 90) + "\u201d", url: shareUrl(n) };
    if (navigator.share) {
      navigator.share(data).then(function () { count("wrapped-share-" + n, "Shared link #" + n); }).catch(function () {});
    } else copyLink();
  }
  function saveImage() {
    var n = picked, canvas = document.getElementById("share-img")._canvas; if (!canvas) return;
    blob(canvas).then(function (b) {
      var file = new File([b], "my-2026-quote-" + n + ".png", { type: "image/png" });
      if (navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).then(function () { count("wrapped-share-" + n, "Saved image #" + n); }).catch(function () {});
      } else { download(canvas, n); count("wrapped-share-" + n, "Downloaded #" + n); status("Saved. Your link is above."); }
    });
  }
  function copyLink() {
    var n = picked, u = shareUrl(n);
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () {
      status("Link copied: " + u.replace("https://", "")); count("wrapped-share-" + n, "Copied link #" + n);
    }, function () { status(u.replace("https://", "")); });
  }


  // Share image, 1080×1920
  function wrap(ctx, text, maxW) {
    var words = text.split(/\s+/), lines = [], line = "";
    words.forEach(function (w) { var t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); return lines;
  }
  function round(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawShare(q) {
    var D = '"Bricolage Grotesque", sans-serif', I = "Inter, sans-serif";
    var fonts = document.fonts ? Promise.all(["800 100px " + D, "600 40px " + I, "400 40px " + I].map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve();
    return fonts.then(function () {
      var c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
      var x = c.getContext("2d"), bg = q.color, ink = bg === "blue" ? COLORS.cream : COLORS.ink;
      x.fillStyle = COLORS[bg]; x.fillRect(0, 0, 1080, 1920);
      var a1 = bg === "lime" ? COLORS.pink : COLORS.lime, a2 = bg === "blue" ? COLORS.orange : COLORS.blue;
      x.fillStyle = a1; x.beginPath(); x.arc(1110, 70, 450, 0, 7); x.fill();
      x.fillStyle = a2; x.beginPath(); x.ellipse(60, 1880, 330, 300, 0.3, 0, 7); x.fill();
      x.save(); x.translate(860, 1450); x.rotate(0.31); x.fillStyle = bg === "orange" ? COLORS.pink : COLORS.orange; round(x, -130, -130, 260, 260, 40); x.fill(); x.restore();
      x.fillStyle = ink; x.textBaseline = "alphabetic";
      x.font = "600 36px " + I; x.fillText("MY QUOTE OF 2026", 96, 156);
      x.fillStyle = bg === "blue" ? COLORS.pink : COLORS.cream; x.font = "800 360px " + D; x.fillText("\u201c", 80, 560);
      // fit the quote
      var size = 118, lines;
      do { x.font = "800 " + size + "px " + D; lines = wrap(x, q.quote, 888); size -= 4; } while (lines.length * (size + 4) * 0.98 > 640 && size > 54);
      size += 4; var lh = size * 0.98, y = 470;
      x.fillStyle = ink;
      lines.forEach(function (l) { y += lh; x.fillText(l, 96, y); });
      y += 100; x.font = "600 46px " + I; x.fillText(q.speaker, 96, y);
      y += 52; x.font = "400 34px " + I; wrap(x, q.role + " · " + day(q.date) + ", 2026", 888).slice(0, 2).forEach(function (l, i) { x.fillText(l, 96, y + i * 44); });
      // press box
      x.font = "800 50px " + D; var hl = wrap(x, q.heard, 760).slice(0, 4);
      var bh = 60 + 40 + hl.length * 56 + 70, by = Math.min(Math.max(y + 110, 1180), 1700 - bh);
      x.fillStyle = COLORS.ink; round(x, 96, by, 856, bh, 36); x.fill();
      x.fillStyle = COLORS.lime; x.font = "600 30px " + I; x.fillText("WHAT THE PRESS HEARD", 140, by + 70);
      x.fillStyle = COLORS.cream; x.font = "800 50px " + D; hl.forEach(function (l, i) { x.fillText(l, 140, by + 140 + i * 56); });
      x.font = "400 32px " + I; x.fillText(fmt(q.count) + " articles in 60 days · " + (q.rank ? "#" + q.rank + " of 2026" : "AI #" + q.ai + " of 2026"), 140, by + 140 + hl.length * 56 + 20);
      // link
      x.font = "600 34px " + I; var link = "gretchenpfeil.com/2026#" + q.n, lw = x.measureText(link).width + 60;
      x.fillStyle = COLORS.cream; round(x, 984 - lw, 1752, lw, 74, 37); x.fill();
      x.fillStyle = COLORS.ink; x.fillText(link, 1014 - lw, 1801);
      return c;
    });
  }


  // ---------- Input ----------
  function act(el) {
    var a = el.getAttribute("data-act");
    if (a === "next") next();
    else if (a === "restart") go(0);
    else if (a === "flip") slideTo(el.closest(".card"), 1);
    else if (a === "unflip") slideTo(el.closest(".card"), 0);
    else if (a === "mine") makeCard(+el.getAttribute("data-n"));
    else if (a === "make" && picked) makeCard(picked);
    else if (a === "share") doShare();
    else if (a === "download") saveImage();
    else if (a === "copy") copyLink();
    else if (a === "back-to-pick") go(PICK);
    else if (a === "close") closeQuote();
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var el = t.closest("[data-act]"); if (el) { act(el); return; }
    el = t.closest("[data-open]"); if (el) { openQuote(+el.getAttribute("data-open")); return; }
    el = t.closest("[data-pick]"); if (el) { setPick(+el.getAttribute("data-pick")); }
  });
  upBtn.addEventListener("click", prev); downBtn.addEventListener("click", next);
  document.addEventListener("keydown", function (e) {
    if (overlay.classList.contains("is-open")) {
      if (e.key === "Escape") closeQuote();
      else if (e.key === "ArrowRight") slideTo(overlay.querySelector(".card"), 1);
      else if (e.key === "ArrowLeft") slideTo(overlay.querySelector(".card"), 0);
      return;
    }
    if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) { e.preventDefault(); next(); }
    else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) { e.preventDefault(); prev(); }
    else if (e.key === "ArrowRight") slideTo(cards[cur], 1);
    else if (e.key === "ArrowLeft") slideTo(cards[cur], 0);
    else if (e.key === "Home") { e.preventDefault(); go(0); }
  });

  // ---------- Shared links: /2026#14 opens quote 14 ----------
  function fromHash() {
    var m = /^#(\d{1,2})$/.exec(location.hash), n = m && +m[1];
    if (n && Q[n]) {
      openQuote(n);
      var send = function () { count("wrapped-arrive-" + n, "Arrived at #" + n); };
      if (window.goatcounter && window.goatcounter.count) send(); else window.addEventListener("load", function () { setTimeout(send, 300); });
    }
  }
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
