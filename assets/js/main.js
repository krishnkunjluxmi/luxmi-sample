/* Behaviour for all pages. Edit content in content.js, not here. */
(function () {
  "use strict";
  var S = window.SITE, C = S.contact;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var waNumber = (C.whatsapp || "").replace(/\D/g, "");

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(msg) { return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg); }
  function telLink(p) { return "tel:" + p.replace(/[^\d+]/g, ""); }
  function catName(id) {
    var c = S.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : "";
  }

  /* ---------- Images: your photo first, 3D illustration until it exists ---------- */
  function slot(src, alt, cls, art) {
    return '<figure class="media ' + cls + '" data-img="' + esc(src) + '" data-art="' + esc(art || "") + '" data-alt="' + esc(alt) + '"></figure>';
  }
  function hydrate(root) {
    $$("[data-img]", root).forEach(function (box) {
      if (box.dataset.done) return;
      box.dataset.done = "1";
      var list = [];
      if (box.dataset.mobile && window.matchMedia("(max-width:1079px)").matches) list.push(box.dataset.mobile);
      if (box.dataset.img) list.push(box.dataset.img);
      if (box.dataset.art) list.push("assets/art/" + box.dataset.art + ".webp");
      load(box, list, box.dataset.alt || "");
    });
  }
  function load(box, list, alt) {
    if (!list.length) return;
    var src = list.shift(), art = src.indexOf("assets/art/") === 0, img = new Image();
    img.alt = art ? "Illustration: " + alt : alt;
    img.decoding = "async";
    if (!box.closest(".hero")) img.loading = "lazy";
    img.onload = function () { box.classList.add("loaded"); if (art) box.classList.add("is-art"); };
    img.onerror = function () { img.remove(); load(box, list, alt); };
    img.src = src;
    box.appendChild(img);
  }

  /* ---------- Shared text, contact details, footer, dock ---------- */
  function fillText() {
    $$("[data-text]").forEach(function (el) {
      var v = S.text[el.dataset.text];
      if (v) el.textContent = v;
    });
  }
  function contactRows() {
    var soon = '<span class="muted">To be announced</span>';
    return "<dt>Telephone</dt><dd>" + (C.phone ? '<a href="' + telLink(C.phone) + '">' + esc(C.phone) + "</a>" : soon) + "</dd>" +
      "<dt>WhatsApp</dt><dd>" + (waNumber ? '<a href="' + waLink("Hello " + S.brand.name + ", I have an enquiry.") + '" target="_blank" rel="noopener">Message us on WhatsApp</a>' : soon) + "</dd>" +
      "<dt>Email</dt><dd>" + (C.email ? '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : soon) + "</dd>" +
      "<dt>Address</dt><dd>" + (C.address ? esc(C.address) : esc(S.brand.city) + ", Uttar Pradesh, India") + "</dd>";
  }
  function socialLinks() {
    var out = Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) {
      return '<li><a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a></li>";
    });
    return out.length ? "<ul>" + out.join("") + "</ul>" : '<p class="muted">Social links coming soon.</p>';
  }
  function fillContact() {
    $$("[data-contact]").forEach(function (el) { el.innerHTML = contactRows(); });
    $$("[data-social]").forEach(function (el) { el.innerHTML = socialLinks(); });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$("[data-wa]").forEach(function (a) {
      if (waNumber) { a.href = waLink("Hello " + S.brand.name + ", I have an enquiry."); a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
    });
    $$("[data-call]").forEach(function (a) { if (C.phone) { a.href = telLink(C.phone); a.hidden = false; } });
    var dock = $(".dock");
    if (dock) {
      var items = [];
      if (C.phone) items.push('<a href="' + telLink(C.phone) + '">Call</a>');
      if (waNumber) items.push('<a href="' + waLink("Hello, I have an enquiry.") + '" target="_blank" rel="noopener">WhatsApp</a>');
      if (items.length < 2) items.unshift('<a href="collections.html">Collections</a>');
      if (items.length < 2) items.push('<a href="outlets.html">Outlets</a>');
      items.push('<a href="contact.html#enquiry">Enquire</a>');
      dock.innerHTML = items.join("");
    }
  }

  /* ---------- Menu ---------- */
  function menu() {
    var btn = $(".menu-btn");
    function set(open) {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      $$("main,.footer").forEach(function (el) { el.inert = open; });
    }
    btn.addEventListener("click", function () { set(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { set(false); btn.focus(); }
    });
    $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    window.matchMedia("(min-width:1080px)").addEventListener("change", function () { set(false); });
  }

  /* ---------- Collections and products ---------- */
  function renderCollections() {
    $$("[data-collections]").forEach(function (el) {
      el.innerHTML = S.collections.map(function (c, i) {
        return '<a class="panel" style="--i:' + i + '" href="' + esc(c.link) + '"><div class="panel-text"><h3>' + esc(c.name) + "</h3><p>" + esc(c.text) + "</p><b>Explore</b></div>" +
          slot(c.image, c.name, "", c.art) + "</a>";
      }).join("");
    });
  }
  function card(p, ratio) {
    return '<article class="card reveal" data-tilt>' + slot(p.image, p.name, ratio, p.id) +
      '<div class="card-body"><p class="eyebrow">' + esc(catName(p.category)) + "</p><h3>" + esc(p.name) + "</h3><p>" + esc(p.text) + "</p>" +
      '<div class="actions"><button type="button" class="btn ghost" data-view="' + esc(p.id) + '">View Details</button>' +
      '<button type="button" class="btn" data-enquire="' + esc(p.name) + '">Enquire</button></div></div></article>';
  }
  function allItems() { return S.products.concat(S.hampers); }
  function renderProducts() {
    var f = $("[data-featured]");
    if (f) f.innerHTML = S.products.filter(function (p) { return p.featured; }).map(function (p) { return card(p, "r11"); }).join("");
    var h = $("[data-hampers]");
    if (h) h.innerHTML = S.hampers.map(function (p) { return card(p, "r45"); }).join("");
    var list = $("[data-catalogue]"), bar = $(".filters");
    if (!list) return;
    var cats = [{ id: "all", name: "All" }].concat(S.categories);
    bar.innerHTML = cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + c.id + '">' + esc(c.name) + "</button>"; }).join("");
    function show(id) {
      if (!cats.some(function (c) { return c.id === id; })) id = "all";
      var items = allItems().filter(function (p) { return id === "all" || p.category === id; });
      list.innerHTML = items.length ? items.map(function (p) { return card(p, "r11"); }).join("") : "<p>Items for this collection will be added soon.</p>";
      $$(".chip", bar).forEach(function (b) {
        var on = b.dataset.cat === id;
        b.setAttribute("aria-pressed", on);
        if (on) bar.scrollLeft = b.offsetLeft - bar.offsetLeft - 40;
      });
      $("#count").textContent = items.length + (items.length === 1 ? " item" : " items");
      hydrate(list); reveal(list); tilt(list);
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      history.replaceState(null, "", b.dataset.cat === "all" ? "collections.html" : "?category=" + b.dataset.cat);
      show(b.dataset.cat);
    });
    show(new URLSearchParams(location.search).get("category") || "all");
  }

  /* ---------- Product details and enquiry ---------- */
  function dialog(cls, html) {
    var d = document.createElement("dialog");
    d.className = cls;
    d.innerHTML = '<button type="button" class="close" aria-label="Close">&times;</button>' + html;
    document.body.appendChild(d);
    $(".close", d).addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    d.addEventListener("close", function () { d.remove(); });
    d.showModal();
    hydrate(d);
    return d;
  }
  function enquire(name) {
    if (waNumber) window.open(waLink("Hello " + S.brand.name + ", I would like to enquire about: " + name), "_blank", "noopener");
    else location.href = "contact.html?item=" + encodeURIComponent(name) + "#enquiry";
  }
  function view(id) {
    var p = allItems().filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var d = dialog("product", '<div class="detail">' + slot(p.image, p.name, "r11", p.id) +
      '<div class="body"><p class="eyebrow">' + esc(catName(p.category)) + "</p><h2>" + esc(p.name) + "</h2><p>" + esc(p.text) + "</p>" +
      "<p>Please ask us about availability, pack sizes, ingredients and price.</p>" +
      '<div class="actions"><button type="button" class="btn" data-enquire="' + esc(p.name) + '">Enquire</button></div></div></div>');
    d.setAttribute("aria-label", p.name);
  }
  document.addEventListener("click", function (e) {
    var v = e.target.closest("[data-view]"), q = e.target.closest("[data-enquire]");
    if (v) view(v.dataset.view);
    if (q) enquire(q.dataset.enquire);
  });

  /* ---------- Forms (nothing is stored or sent by this website) ---------- */
  function check(el) {
    var v = el.value.trim(), msg = "";
    if (el.required && !v) msg = "Please fill in this field.";
    else if (v && el.type === "tel" && !/^(\+?91[\s-]?|0)?\d{5}[\s-]?\d{5}$/.test(v)) msg = "Enter a 10-digit mobile number.";
    else if (v && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "Enter a valid email address.";
    else if (v && el.type === "number" && !(Number(v) >= 1 && Number.isInteger(Number(v)))) msg = "Enter a whole number, 1 or more.";
    else if (v && el.type === "date" && el.min && v < el.min) msg = "Choose today or a later date.";
    var old = el.parentNode.querySelector(".err");
    if (old) old.remove();
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) {
      var s = document.createElement("span");
      s.className = "err"; s.textContent = msg;
      el.parentNode.appendChild(s);
    }
    return !msg;
  }
  function forms() {
    var item = new URLSearchParams(location.search).get("item");
    $$("form[data-enquiry]").forEach(function (form) {
      var fields = $$("input,select,textarea", form), out = $(".result", form);
      var t = new Date();
      t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
      $$('input[type="date"]', form).forEach(function (d) { d.min = t.toISOString().slice(0, 10); });
      if (item) $("textarea", form).value = "I would like to enquire about: " + item;
      fields.forEach(function (el) {
        el.addEventListener("input", function () { out.hidden = true; if (el.getAttribute("aria-invalid") === "true") check(el); });
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var bad = fields.filter(function (el) { return !check(el); });
        if (bad.length) { out.hidden = true; bad[0].focus(); return; }
        var text = form.dataset.enquiry + " for " + S.brand.name + "\n" + fields.filter(function (el) { return el.value.trim(); }).map(function (el) {
          return el.dataset.label + ": " + el.value.trim();
        }).join("\n");
        var btns = "";
        if (waNumber) btns += '<a class="btn" target="_blank" rel="noopener" href="' + waLink(text) + '">Open in WhatsApp</a>';
        if (C.email) btns += '<a class="btn ghost" href="mailto:' + esc(C.email) + "?subject=" + encodeURIComponent(form.dataset.enquiry) + "&body=" + encodeURIComponent(text) + '">Open in Email</a>';
        btns += '<button type="button" class="btn ghost" data-copy>Copy text</button>';
        out.innerHTML = "<p><strong>Your enquiry has not been sent yet.</strong> " +
          (waNumber || C.email ? "Choose an option below, then press send in that app." : "Our online contact number is not set up yet. You can copy this text and share it with us directly.") +
          "</p><pre>" + esc(text) + '</pre><div class="actions">' + btns + "</div>";
        out.hidden = false;
        $("[data-copy]", out).addEventListener("click", function () {
          var b = this;
          function fail() {
            var r = document.createRange(); r.selectNodeContents($("pre", out));
            var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
            b.textContent = "Selected: now copy";
          }
          if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { b.textContent = "Copied"; }, fail);
          else fail();
        });
        out.scrollIntoView({ block: "nearest" });
      });
    });
  }

  /* ---------- Outlets ---------- */
  function outlets() {
    $$("[data-outlets]").forEach(function (el) {
      var list = S.outlets.filter(function (o) { return o.name || o.address; });
      if (!list.length) {
        el.innerHTML = '<div class="tile reveal"><h3>Outlet details coming soon</h3><p>Verified addresses, timings and directions for our outlets will be published here.</p><a class="more" href="contact.html">Contact us</a></div>';
        return;
      }
      var soon = '<span class="muted">To be announced</span>';
      el.innerHTML = list.map(function (o) {
        var map = o.mapUrl || (o.address ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((o.name || S.brand.name) + ", " + o.address) : "");
        return '<article class="tile outlet reveal"><h3>' + esc(o.name || S.brand.name) + "</h3><dl><dt>Address</dt><dd>" + (o.address ? esc(o.address) : soon) +
          "</dd><dt>Phone</dt><dd>" + (o.phone ? '<a href="' + telLink(o.phone) + '">' + esc(o.phone) + "</a>" : soon) +
          "</dd><dt>Hours</dt><dd>" + (o.hours ? esc(o.hours) : soon) + "</dd></dl>" +
          (map ? '<a class="btn" target="_blank" rel="noopener" href="' + esc(map) + '">Get Directions</a>' : "") + "</article>";
      }).join("");
    });
  }

  /* ---------- Gallery ---------- */
  function gallery() {
    var buttons = $$(".gallery button");
    buttons.forEach(function (btn, start) {
      btn.addEventListener("click", function () {
        var i = start;
        var d = dialog("lightbox", '<div class="lb-stage"></div><div class="nav-row"><button type="button" class="btn ghost" data-step="-1">Previous</button><button type="button" class="btn ghost" data-step="1">Next</button></div>');
        d.setAttribute("aria-label", "Gallery");
        function paint() {
          var f = $("[data-img]", buttons[i]);
          $(".lb-stage", d).innerHTML = slot(f.dataset.img, f.dataset.alt, "r45", f.dataset.art);
          hydrate(d);
        }
        function step(n) { i = (i + n + buttons.length) % buttons.length; paint(); }
        $$("[data-step]", d).forEach(function (b) { b.addEventListener("click", function () { step(Number(b.dataset.step)); }); });
        d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
        var x = 0;
        d.addEventListener("touchstart", function (e) { x = e.touches[0].clientX; }, { passive: true });
        d.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - x; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
        paint();
      });
    });
  }

  /* ---------- Motion ---------- */
  var io = !calm && "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 }) : null;
  function reveal(root) {
    $$(".reveal", root).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }
  function tilt(root) {
    if (calm || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    $$("[data-tilt]", root).forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(800px) rotateX(" + (-y * 10) + "deg) rotateY(" + (x * 10) + "deg) translateY(-3px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }
  /* Scroll effects: parallax layers, progress bar, word reveal, opening gift box */
  function scrollFx() {
    var words = $(".big-words"), spans = [];
    if (words) {
      words.innerHTML = words.textContent.trim().split(/\s+/).map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" ");
      spans = $$("span", words);
    }
    var layers = $$("[data-speed]"), unbox = $(".unbox"), head = $(".header"), queued = false;
    function clamp(n) { return Math.max(0, Math.min(1, n)); }
    function update() {
      queued = false;
      var h = innerHeight, max = document.documentElement.scrollHeight - h;
      head.style.setProperty("--scroll", max > 0 ? clamp(scrollY / max) : 0);
      if (calm) {
        spans.forEach(function (w) { w.classList.add("on"); });
        if (unbox) { unbox.style.setProperty("--open", 1); }
        return;
      }
      layers.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) return;
        el.style.translate = "0 " + ((r.top + r.height / 2 - h / 2) * Number(el.dataset.speed)).toFixed(1) + "px";
      });
      if (words) {
        var wr = words.getBoundingClientRect(), n = clamp((h * .88 - wr.top) / (wr.height + h * .3)) * spans.length;
        spans.forEach(function (w, i) { w.classList.toggle("on", i < n); });
      }
      if (unbox) {
        var u = unbox.getBoundingClientRect(), p = clamp(-u.top / (u.height - h));
        unbox.style.setProperty("--p", p.toFixed(3));
        var o = clamp((p - .08) / .6);
        unbox.style.setProperty("--open", (o * o * (3 - 2 * o)).toFixed(3));
      }
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    update();
  }

  fillText(); fillContact(); menu(); renderCollections(); renderProducts(); outlets(); forms();
  hydrate(document); reveal(document); tilt(document); gallery(); scrollFx();
  var wanted = new URLSearchParams(location.search).get("product");
  if (wanted) view(wanted);
})();
