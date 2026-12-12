// Small enhancements; the pages read fine without JavaScript.
(function () {
  // Time zone toggle (timeline): data-tz on <html> shows .aedt or .utc spans.
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("tz"); } catch (e) {}
  if (saved === "utc" || saved === "aedt") root.setAttribute("data-tz", saved);
  document.querySelectorAll("[data-set-tz]").forEach(function (b) {
    var sync = function () { b.setAttribute("aria-pressed", String(root.getAttribute("data-tz") === b.dataset.setTz)); };
    sync();
    b.addEventListener("click", function () {
      root.setAttribute("data-tz", b.dataset.setTz);
      try { localStorage.setItem("tz", b.dataset.setTz); } catch (e) {}
      document.querySelectorAll("[data-set-tz]").forEach(function (x) { x.setAttribute("aria-pressed", String(root.getAttribute("data-tz") === x.dataset.setTz)); });
    });
  });

  // Table of contents: highlight the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.classList.remove("active"); });
          byId[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Screenshots captured at 1x (data-native) are drawn one image pixel per screen pixel at
  // 125-150% display scaling: stretching them to their CSS width there blurs the small text.
  // At 2x and on phones that width would be too small to read, so they fit the column as usual.
  var natives = document.querySelectorAll("img[data-native]");
  var sizeNative = function () {
    var dpr = window.devicePixelRatio || 1;
    natives.forEach(function (img) {
      var w = parseFloat(img.getAttribute("width"));
      var on = w && dpr > 1 && dpr < 1.6;
      img.style.maxWidth = on ? (w / dpr) + "px" : "";
      img.style.position = ""; img.style.left = ""; img.style.top = "";
      if (!on) return;
      // Start it on a whole screen pixel too, or the browser resamples it by half a pixel.
      var r = img.getBoundingClientRect();
      var x = (r.left + window.scrollX) * dpr, y = (r.top + window.scrollY + img.parentElement.scrollTop) * dpr;
      img.style.position = "relative";
      img.style.left = (Math.round(x) - x) / dpr + "px";
      img.style.top = (Math.round(y) - y) / dpr + "px";
    });
  };
  if (natives.length) {
    sizeNative();
    window.addEventListener("resize", sizeNative);
    window.addEventListener("load", sizeNative);
    // Embedded X posts above it change the page height after load, which can move it off a whole pixel.
    if (window.ResizeObserver) new ResizeObserver(sizeNative).observe(document.body);
  }

  // Lightbox for evidence screenshots. data-full can list several images, separated by "|".
  var dlg = document.querySelector("dialog.lightbox");
  if (dlg && dlg.showModal) {
    var img = dlg.querySelector("img"), cap = dlg.querySelector("p");
    var more = document.createElement("div"); more.className = "more-shots"; img.parentNode.insertBefore(more, img.nextSibling);
    document.querySelectorAll("[data-full]").forEach(function (b) {
      b.addEventListener("click", function () {
        var files = b.dataset.full.split("|");
        img.src = files[0]; img.alt = b.dataset.caption || "";
        more.innerHTML = "";
        files.slice(1).forEach(function (f) { var i = document.createElement("img"); i.src = f; i.alt = b.dataset.caption || ""; more.appendChild(i); });
        cap.textContent = b.dataset.caption || "";
        dlg.showModal(); dlg.scrollTop = 0;
      });
    });
    dlg.addEventListener("click", function () { dlg.close(); });
  }

  // X posts. The text of each post is in the page; once X's script loads, the real post replaces it.
  // X's script is only fetched when a post comes near the screen or the reader asks for one.
  var xReady = null;
  var loadX = function () {
    if (xReady) return xReady;
    xReady = new Promise(function (resolve, reject) {
      if (window.twttr && window.twttr.widgets) { resolve(window.twttr); return; }
      var sc = document.createElement("script");
      sc.src = "https://platform.twitter.com/widgets.js"; sc.async = true; sc.charset = "utf-8";
      sc.onload = function () { if (window.twttr && window.twttr.ready) window.twttr.ready(resolve); else reject(); };
      sc.onerror = reject;
      document.head.appendChild(sc);
      setTimeout(reject, 20000);
    });
    return xReady;
  };
  var xOpts = function () {
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    // Photos stay hidden: some of my posts carry screenshots with details this site blacks out.
    return { theme: dark ? "dark" : "light", dnt: true, conversation: "none", align: "center", cards: "hidden" };
  };
  var cards = document.querySelectorAll(".tweet[data-tweet]");
  if (cards.length && "IntersectionObserver" in window) {
    var xo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var card = en.target; xo.unobserve(card);
        loadX().then(function (tw) {
          var box = document.createElement("div"); box.className = "x-embed";
          card.parentNode.insertBefore(box, card);
          return tw.widgets.createTweet(card.dataset.tweet, box, xOpts()).then(function (el) {
            if (el) card.classList.add("embedded"); else box.parentNode.removeChild(box);
          });
        }).catch(function () {});
      });
    }, { rootMargin: "700px 0px" });
    cards.forEach(function (c) { xo.observe(c); });
  }
  var xButtons = document.querySelectorAll("button.xshow[data-tweet]");
  if (xButtons.length && document.createElement("dialog").showModal) {
    var xd = document.createElement("dialog");
    xd.className = "xpost"; xd.setAttribute("aria-label", "Post on X");
    xd.innerHTML = '<button class="close" type="button">Close</button><div class="xpost-body"></div><p class="xpost-foot"><a target="_blank" rel="noopener">Open on X</a></p>';
    document.body.appendChild(xd);
    var xBody = xd.querySelector(".xpost-body"), xLink = xd.querySelector(".xpost-foot a");
    xd.addEventListener("click", function (e) { if (e.target === xd || e.target.classList.contains("close")) xd.close(); });
    xButtons.forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.tweet, prev = b.previousElementSibling;
        xLink.href = prev && prev.tagName === "A" && prev.href.indexOf(id) > -1 ? prev.href : "https://x.com/i/status/" + id;
        xBody.innerHTML = '<p class="xpost-wait">Loading the post from X…</p><div></div>';
        var wait = xBody.firstChild, box = xBody.lastChild;
        xd.showModal();
        loadX().then(function (tw) {
          return tw.widgets.createTweet(id, box, xOpts()).then(function (el) {
            wait.textContent = el ? "" : "X didn't send this post. Open it on X instead.";
            if (el) wait.parentNode && wait.parentNode.removeChild(wait);
          });
        }).catch(function () { wait.textContent = "The post couldn't load here. Open it on X instead."; });
      });
    });
  }

  // Open folded sections before printing so nothing is left out.
  window.addEventListener("beforeprint", function () { document.querySelectorAll("details").forEach(function (d) { d.open = true; }); });

  // Transcript: age gate and view toggles.
  var gate = document.getElementById("gate");
  if (gate) {
    var ok = false;
    try { ok = localStorage.getItem("adult-ok") === "1"; } catch (e) {}
    gate.hidden = ok;
    // Images only load once the reader has confirmed they are 18 or over.
    var showImages = function () {
      document.querySelectorAll("img[data-src]").forEach(function (i) { i.src = i.dataset.src; i.removeAttribute("data-src"); });
    };
    if (ok) showImages();
    var enter = document.getElementById("gate-enter");
    if (enter) enter.addEventListener("click", function () {
      try { localStorage.setItem("adult-ok", "1"); } catch (e) {}
      gate.hidden = true; showImages();
    });
  }
  // Transcript: the 3D model loads only when asked for (about 3 MB with the viewer).
  document.querySelectorAll(".m3d").forEach(function (box) {
    var go = box.querySelector('[data-m3d="load"]'), status = box.querySelector(".m3d-status");
    if (!go) return;
    go.addEventListener("click", function () {
      go.disabled = true; status.textContent = "Loading the model…";
      var fail = function () { go.disabled = false; status.textContent = "Your browser couldn't show the 3D view. The still above shows the same model."; };
      if (box.dataset.bundle) {
        // Offline copy opened from disk: browsers block modules and fetches from file://, so load plain scripts.
        var add = function (src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); };
        add(box.dataset.bundle).then(function () { return add(box.dataset.modelJs); })
          .then(function () { box.dataset.model = window.AMBER_GLB; return window.M3D.start(box); }).catch(fail);
      } else {
        import("./model3d.js").then(function (m) { return m.start(box); }).catch(fail);
      }
    });
  });
  document.querySelectorAll("[data-toggle-class]").forEach(function (cb) {
    var apply = function () { document.body.classList.toggle(cb.dataset.toggleClass, !cb.checked); };
    cb.addEventListener("change", apply); apply();
  });
})();
