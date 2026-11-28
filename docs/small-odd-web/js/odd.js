// "Take me somewhere odd": opens one random catalog site in a new tab, then shows a
// bar on this page with a "Next odd site" link. Sites are dealt from a shuffled deck kept
// in sessionStorage, so nothing repeats until every site has come up. No iframes.
(function () {
  var dataEl = document.getElementById("odd-data");
  var random = document.getElementById("random");
  var bar = document.getElementById("oddbar");
  if (!dataEl || !random || !bar) return;
  var sites = JSON.parse(dataEl.textContent);
  var nameEl = document.getElementById("oddbar-name");
  var whyEl = document.getElementById("oddbar-why");
  var next = document.getElementById("oddbar-next");
  var close = document.getElementById("oddbar-close");
  var KEY = "sow-deck-v1";

  function shuffled() {
    var a = sites.map(function (_, i) { return i; });
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function load() {
    try {
      var s = JSON.parse(sessionStorage.getItem(KEY));
      if (s && s.deck && s.deck.length === sites.length) return s;
    } catch (e) {}
    return { deck: shuffled(), pos: 0 };
  }
  var state = load();
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function deal() {
    if (state.pos >= state.deck.length) state = { deck: shuffled(), pos: 0 };
    var site = sites[state.deck[state.pos++]];
    save();
    return site;
  }
  var queued = null; // the site the "Next odd site" link currently points at
  function queue() { queued = deal(); next.href = queued[1]; }
  function show(site) {
    nameEl.textContent = site[0];
    whyEl.textContent = site[2];
    bar.hidden = false;
    document.body.classList.add("has-oddbar");
  }

  // Changing href inside the click handler is read by the browser's default action,
  // so the new tab opens on the freshly dealt site.
  random.addEventListener("click", function () {
    var site = deal();
    random.href = site[1];
    show(site);
    queue();
  });
  next.addEventListener("click", function () {
    var site = queued;
    // Let this click open the queued site before pointing the link at the following one.
    setTimeout(function () { show(site); queue(); }, 0);
  });
  close.addEventListener("click", function () {
    bar.hidden = true;
    document.body.classList.remove("has-oddbar");
    random.focus();
  });
})();
