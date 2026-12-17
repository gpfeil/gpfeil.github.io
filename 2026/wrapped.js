// 2026, the year in quotes: one card per screen. Tap the right side (or press →) to go on,
// the left side (or ←) to go back. Counting goes to GoatCounter as events:
//   wrapped-pick-<n>    someone picked quote n as their card
//   wrapped-share-<n>   someone shared, downloaded, or copied the link to quote n
//   wrapped-arrive-<n>  someone opened a shared link (/2026#n)
//   wrapped-to-home     a click from any card to gretchenpfeil.com (also tagged ?ref=wrapped2026)
(function () {
  "use strict";
  var W = window.WRAPPED, Q = {};
  W.quotes.forEach(function (q) { Q[q.n] = q; });
  var HOME = "https://gretchenpfeil.com/?ref=wrapped2026";
  var COLORS = { pink: "#FF4FA3", lime: "#C6F432", blue: "#2B4BFF", orange: "#FF6A2B", ink: "#121018", cream: "#FFF4E0" };
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function day(iso) { var p = iso.split("-"); return MONTHS[+p[1] - 1] + " " + (+p[2]); }
  function label(q) { return q.rank ? "#" + q.rank + " of 25" + (q.ai ? " · AI #" + q.ai : "") : "AI #" + q.ai + " of 10"; }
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

  // ---------- Card markup ----------
  function quoteSize(t) { var l = t.length; return l < 30 ? 52 : l < 55 ? 44 : l < 80 ? 38 : 33; }
  function quoteCard(q, inOverlay) {
    var accent = q.color === "pink" ? "lime" : q.color === "blue" ? "pink" : q.color === "lime" ? "blue" : "cream";
    return '<section class="card quote bg-' + q.color + '" data-n="' + q.n + '" aria-label="Quote ' + label(q) + '">' +
      '<p class="mark" aria-hidden="true" style="color:' + COLORS[accent] + '">\u201c</p>' +
      '<div class="meta' + (inOverlay ? " eyebrow-gap" : "") + '"><p class="eyebrow">' + label(q) + " · " + day(q.date) + '</p><span class="pill">' + fmt(q.count) + ' articles</span></div>' +
      '<div class="front"><blockquote style="font-size:' + quoteSize(q.quote) + 'px">\u201c' + esc(q.quote) + '\u201d</blockquote>' +
      '<p class="who">' + esc(q.speaker) + '</p><p class="role">' + esc(q.role) + '</p></div>' +
      '<div class="back"><h2 class="display">What the press heard</h2>' +
      '<div class="chips">' + q.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<p class="heard">' + esc(q.heard) + "</p>" +
      '<p class="said">' + esc(q.speaker) + ", " + day(q.date) + ': \u201c' + esc(q.quote) + '\u201d</p>' +
      '<p class="count">' + fmt(q.count) + " articles in 60 days</p>" +
      (q.flag ? '<p class="flag">' + esc(q.flag) + "</p>" : "") + "</div>" +
      '<div class="btns">' +
      '<button class="btn" data-act="flip">What the press heard ' + arrow + "</button>" +
      '<button class="btn btn--ghost" data-act="mine" data-n="' + q.n + '">Make this my card</button></div></section>';
  }
  function statCard(s, i) {
    var extra = "";
    if (s.key === "who") {
      extra = '<div class="bars" aria-hidden="true">' +
        [["Trump", 11, "ink"], ["Pope Leo", 2, "blue"], ["Hegseth", 2, "blue"], ["10 others", 1, "pink"]].map(function (b) {
          return '<div class="bar"><span>' + b[0] + '</span><i style="width:' + (b[1] * 19) + 'px;background:' + COLORS[b[2]] + '"></i><b>' + (b[0] === "10 others" ? "1 each" : b[1]) + "</b></div>";
        }).join("") + "</div>";
    }
    var blobs = ['<div class="blob" style="width:300px;height:300px;border-radius:50%;border:36px solid ' + COLORS[s.color === "pink" ? "lime" : "pink"] + ';bottom:-190px;right:-190px"></div>'];
    return '<section class="card stat bg-' + s.color + '">' + blobs.join("") +
      '<p class="eyebrow">' + esc(s.label) + '</p><p class="display big' + (s.big.length > 9 ? " long" : "") + '">' + esc(s.big) + "</p>" +
      '<p class="body" style="margin-top:18px">' + esc(s.line) + "</p>" + extra +
      '<p class="small" style="margin-top:auto">' + esc(s.small) + "</p></section>";
  }
  function row(n, rankText) {
    var q = Q[n];
    return '<li><button class="row" data-open="' + n + '"><span class="r">' + rankText + '</span><span class="q">\u201c' + esc(short(q, 70)) +
      '\u201d<span class="s">' + esc(q.speaker) + " · " + day(q.date) + '</span></span><span class="c">' + fmt(q.count) + "</span></button></li>";
  }
  function threadCard(t) {
    return '<section class="card thread bg-' + t.color + '"><p class="eyebrow">A thread</p>' +
      '<h2 class="display" style="font-size:40px;line-height:.98;margin-top:10px">' + esc(t.title) + '</h2><p class="small" style="margin-top:10px">' + esc(t.line) + "</p>" +
      '<ol class="list">' + t.cards.map(function (n) { return row(n, Q[n].rank ? "#" + Q[n].rank : "AI" + Q[n].ai); }).join("") + "</ol>" +
      '<div class="btns" style="margin-top:0"><button class="btn" data-act="next">Next</button></div></section>';
  }
  function restCard() {
    var items = []; for (var n = 11; n <= 25; n++) items.push(row(n, "#" + n));
    return '<section class="card bg-cream"><p class="eyebrow">The rest of the top 25</p>' +
      '<h2 class="display" style="font-size:44px;line-height:.95;margin-top:8px">#11 to #25</h2><p class="small" style="margin-top:6px">Tap any line for what the press heard. Numbers are articles in 60 days.</p>' +
      '<ol class="list">' + items.join("") + "</ol>" +
      '<div class="btns" style="margin-top:0"><button class="btn" data-act="next">Next</button></div></section>';
  }
  function aiCard() {
    var ai = W.quotes.filter(function (q) { return q.ai; }).sort(function (a, b) { return a.ai - b.ai; });
    var cols = ["lime", "pink", "orange"];
    var top = ai.slice(0, 3).map(function (q, i) {
      return '<button style="background:' + COLORS[cols[i]] + '" data-open="' + q.n + '"><span class="r">AI #' + q.ai + " · " + fmt(q.count) + ' articles</span><span class="q">\u201c' +
        esc(short(q, 60)) + '\u201d</span><span class="s">' + esc(q.speaker) + "</span></button>";
    }).join("");
    return '<section class="card bg-blue"><p class="eyebrow">Meanwhile, in AI…</p>' +
      '<h2 class="display" style="font-size:42px;line-height:.95;margin-top:8px">The AI top 10</h2>' +
      '<div class="top3">' + top + '</div><ol class="list">' + ai.slice(3).map(function (q) { return row(q.n, "AI" + q.ai); }).join("") + "</ol>" +
      '<div class="btns" style="margin-top:0"><button class="btn btn--alt" data-act="next">Next</button></div></section>';
  }
  function openerCard() {
    return '<section class="card opener bg-pink">' +
      '<div class="blob" style="width:340px;height:340px;border-radius:50%;background:#C6F432;top:-90px;right:-120px"></div>' +
      '<div class="blob" style="width:260px;height:260px;border-radius:42% 58% 60% 40%/45% 40% 60% 55%;background:#2B4BFF;bottom:120px;left:-110px"></div>' +
      '<div class="blob" style="width:120px;height:120px;background:#FF6A2B;bottom:260px;right:30px;transform:rotate(18deg);border-radius:18px"></div>' +
      '<p class="eyebrow">A Gretchen Pfeil special</p>' +
      '<div style="margin-top:auto"><p class="display year">2026</p><h1 class="display">The year in quotes</h1>' +
      '<p class="body" style="margin-top:18px;max-width:320px">The 25 most-covered lines of the year from government, tech and industry, plus an AI top 10. Here is what was said, and what the press heard.</p></div>' +
      '<div class="btns"><button class="btn" data-act="next">Tap to start</button></div></section>';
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
      '<div class="btns"><button class="btn" data-act="next">Pick your line</button>' +
      '<a class="btn btn--ghost" href="method/">How the ranking works</a>' +
      '<button class="btn btn--ghost" data-act="restart">Start over</button></div></section>';
  }
  function pickCard() {
    var cols = ["pink", "lime", "orange", "sky", "cream"];
    var tiles = W.quotes.map(function (q, i) {
      return '<button class="tile" aria-pressed="false" data-pick="' + q.n + '" style="background:' + (cols[i % 5] === "sky" ? "#6F86FF" : COLORS[cols[i % 5]]) + '">' +
        '<span class="r">' + (q.rank ? "#" + q.rank : "AI #" + q.ai) + " · " + esc(q.speaker) + '</span><span class="q">\u201c' + esc(short(q, 56)) + '\u201d</span></button>';
    }).join("");
    return '<section class="card bg-ink"><p class="eyebrow">Pick your line</p>' +
      '<h2 class="display" style="font-size:36px;line-height:.98;margin-top:8px">Which one stuck with you?</h2>' +
      '<div class="grid" role="group" aria-label="The 30 quotes">' + tiles + "</div>" +
      '<div class="btns" style="margin-top:0"><button class="btn" data-act="make" disabled>Make my card</button></div></section>';
  }
  function shareCard() {
    return '<section class="card bg-cream share"><p class="eyebrow">Your card</p>' +
      '<div class="preview"><img alt="" id="share-img"></div><p class="status" role="status" id="share-status"></p>' +
      '<div class="btns"><button class="btn" data-act="share">Share</button>' +
      '<div class="btns btns--row" style="margin-top:0;padding-top:0"><button class="btn btn--ghost" data-act="download">Download</button>' +
      '<button class="btn btn--ghost" data-act="copy">Copy link</button></div>' +
      '<button class="btn btn--ghost" data-act="back-to-pick">Pick another</button></div></section>';
  }

  // ---------- The sequence ----------
  var S = W.stats, T = W.threads, seq = [];
  seq.push(openerCard());
  S.forEach(function (s) { seq.push(statCard(s)); });
  [1].forEach(function (n) { seq.push(quoteCard(Q[n])); });
  seq.push(threadCard(T.iran));
  [2, 3, 4, 5].forEach(function (n) { seq.push(quoteCard(Q[n])); });
  seq.push(threadCard(T.pope));
  [6, 7, 8, 9, 10].forEach(function (n) { seq.push(quoteCard(Q[n])); });
  seq.push(restCard());
  seq.push(aiCard());
  W.aiStats.forEach(function (s) { seq.push(statCard(s)); });
  seq.push(threadCard(T.slow));
  seq.push(threadCard(T.anthropic));
  seq.push(closingStatCard());
  seq.push(closerCard());
  seq.push(pickCard());
  seq.push(shareCard());

  var stage = document.getElementById("stage");
  stage.insertAdjacentHTML("beforeend", seq.join(""));
  var cards = [].slice.call(stage.querySelectorAll(":scope > .card"));
  cards.forEach(function (c, i) {
    c.insertAdjacentHTML("afterbegin", '<div class="progress" aria-hidden="true">' + cards.map(function (_, j) { return "<span" + (j <= i ? ' class="on"' : "") + "></span>"; }).join("") + "</div>" + homeLink);
  });
  var PICK = cards.length - 2, SHARE = cards.length - 1;
  var cur = 0, picked = null;
  var live = document.getElementById("live");
  var prevBtn = document.getElementById("prev"), nextBtn = document.getElementById("next");

  function show(i) {
    i = Math.max(0, Math.min(i, cards.length - 1));
    if (i === SHARE && !picked) i = PICK;
    cards[cur].classList.remove("is-on"); cards[cur].setAttribute("aria-hidden", "true"); cards[cur].inert = true;
    cur = i;
    var c = cards[cur];
    c.classList.remove("flipped");
    var fb = c.querySelector('[data-act="flip"]'); if (fb) fb.innerHTML = "What the press heard " + arrow;
    c.classList.add("is-on"); c.removeAttribute("aria-hidden"); c.inert = false;
    prevBtn.disabled = cur === 0; nextBtn.disabled = cur >= PICK;
    live.textContent = "Card " + (cur + 1) + " of " + cards.length;
    var f = c.querySelector("h1, h2, blockquote, .eyebrow");
    if (f && document.activeElement && document.activeElement !== document.body) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
  }
  cards.forEach(function (c) { c.setAttribute("aria-hidden", "true"); c.inert = true; });
  show(0);
  function next() { if (cur < PICK) show(cur + 1); }
  function prev() { if (cur === SHARE) show(PICK); else show(cur - 1); }

  // ---------- One quote on its own (overlay) ----------
  var overlay = document.getElementById("overlay");
  var lastFocus = null;
  function openQuote(n, flipped) {
    var q = Q[n]; if (!q) return;
    lastFocus = document.activeElement;
    overlay.innerHTML = '<button class="close" data-act="close" aria-label="Close">\u00d7</button>' + quoteCard(q, true);
    overlay.querySelector(".card").insertAdjacentHTML("afterbegin", homeLink);
    if (flipped) overlay.querySelector(".card").classList.add("flipped");
    overlay.classList.add("is-open");
    cards[cur].inert = true;
    overlay.querySelector(".close").focus();
  }
  function closeQuote() {
    overlay.classList.remove("is-open"); overlay.innerHTML = "";
    cards[cur].inert = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---------- Pick and share ----------
  function setPick(n) {
    picked = n;
    [].forEach.call(stage.querySelectorAll("[data-pick]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-pick") === n)); });
    var mk = cards[PICK].querySelector('[data-act="make"]'); mk.disabled = !n;
  }
  function makeCard(n) {
    setPick(n);
    count("wrapped-pick-" + n, "Picked: " + Q[n].speaker + ", " + short(Q[n], 60));
    if (overlay.classList.contains("is-open")) closeQuote();
    show(SHARE);
    var img = document.getElementById("share-img");
    img.removeAttribute("src");
    document.getElementById("share-status").textContent = "Making your card…";
    drawShare(Q[n]).then(function (canvas) {
      img.src = canvas.toDataURL("image/png");
      img.alt = "Your card: " + Q[n].speaker + ", \u201c" + Q[n].quote + "\u201d";
      img._canvas = canvas;
      document.getElementById("share-status").textContent = "";
    });
  }
  function shareUrl(n) { return "https://gretchenpfeil.com/2026#" + n; }
  function status(t) { document.getElementById("share-status").textContent = t; }
  function blob(canvas) { return new Promise(function (res) { canvas.toBlob(res, "image/png"); }); }
  function download(canvas, n) {
    var a = document.createElement("a");
    a.download = "my-2026-quote-" + n + ".png"; a.href = canvas.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  }
  function doShare() {
    var n = picked, q = Q[n], canvas = document.getElementById("share-img")._canvas; if (!canvas) return;
    var text = "My quote of 2026: \u201c" + q.quote + "\u201d (" + q.speaker + "). What the press heard:";
    blob(canvas).then(function (b) {
      var file = new File([b], "my-2026-quote-" + n + ".png", { type: "image/png" });
      var data = { title: "2026, the year in quotes", text: text, url: shareUrl(n) };
      if (navigator.canShare && navigator.canShare({ files: [file] })) data.files = [file];
      if (navigator.share) {
        navigator.share(data).then(function () { count("wrapped-share-" + n, "Shared #" + n); }).catch(function () {});
      } else { download(canvas, n); count("wrapped-share-" + n, "Downloaded #" + n); status("Downloaded. The link to your quote is gretchenpfeil.com/2026#" + n); }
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
  function act(el, ev) {
    var a = el.getAttribute("data-act");
    if (a === "next") next();
    else if (a === "restart") show(0);
    else if (a === "flip") { var c = el.closest(".card"); c.classList.toggle("flipped"); el.innerHTML = c.classList.contains("flipped") ? "Back to the quote" : "What the press heard " + arrow; }
    else if (a === "mine") makeCard(+el.getAttribute("data-n"));
    else if (a === "make" && picked) makeCard(picked);
    else if (a === "share") doShare();
    else if (a === "download") { var cv = document.getElementById("share-img")._canvas; if (cv) { download(cv, picked); count("wrapped-share-" + picked, "Downloaded #" + picked); } }
    else if (a === "copy") copyLink();
    else if (a === "back-to-pick") show(PICK);
    else if (a === "close") closeQuote();
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var el = t.closest("[data-act]"); if (el) { act(el, ev); return; }
    el = t.closest("[data-open]"); if (el) { openQuote(+el.getAttribute("data-open")); return; }
    el = t.closest("[data-pick]"); if (el) { setPick(+el.getAttribute("data-pick")); return; }
    if (t.closest("a, button, .list, .grid, .top3, .overlay, .desk-nav")) return;
    if (!t.closest("#stage")) return;
    var r = stage.getBoundingClientRect();
    if (ev.clientX - r.left < r.width * 0.33) prev(); else next();
  });
  prevBtn.addEventListener("click", prev); nextBtn.addEventListener("click", next);
  document.addEventListener("keydown", function (e) {
    if (overlay.classList.contains("is-open")) { if (e.key === "Escape") closeQuote(); return; }
    if (e.key === "ArrowRight" || (e.key === " " && e.target === document.body)) { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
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
