(function () {
  "use strict";
  var D = window.MU5A;
  var T = {
    de: {
      navGames: "Spiele", navMerch: "Merch", ctaGames: "Zu den Spielen", ctaMerch: "Zum Merch",
      slogan: "GESCHRIEBEN MU5A,<br>GELESEN <span>MUSA.</span>",
      gamesTitle: "Spiele", gamesSub: "10 kostenlose Spiele von Buko Games", play: "Spielen ▶",
      merchSub: "Bestickt · versandt aus der EU", add: "In den Warenkorb", buyNow: "Jetzt kaufen", size: "Größe", color: "Farbe", qty: "Menge",
      view: "Ansehen", colors: "Farben", from: "",
      priceNote: "Alle Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Zzgl. Versand.",
      taxShort: "Endpreis, keine USt. gem. § 19 UStG · zzgl. 5,90 € Versand",
      cartTitle: "Warenkorb", subtotal: "Zwischensumme", shipping: "Versand", total: "Gesamt",
      empty: "Dein Warenkorb ist leer.", added: "Hinzugefügt ✓", remove: "Entfernen",
      legalNote: 'Mit dem Klick geht es zur sicheren Zahlung. Es gelten unsere <a href="agb.html">AGB</a>; Informationen zum <a href="widerruf.html">Widerrufsrecht</a> und zum <a href="datenschutz.html">Datenschutz</a>.',
      checkout: "Zahlungspflichtig bestellen", wait: "Einen Moment …",
      soon: "Die Kasse öffnet in Kürze. Bitte versuch es bald noch einmal.", error: "Das hat nicht geklappt. Bitte versuch es noch einmal.",
      pickSize: "Bitte wähle eine Größe.",
      trust: ["Hochwertig bestickt", "Versand aus der EU", "14 Tage Widerrufsrecht", "Sichere Zahlung mit Stripe"],
      accDesc: "Beschreibung", accDetails: "Material & Passform", accCare: "Pflege", accShip: "Versand & Rückgabe",
      more: "Das könnte dir auch gefallen", back: "Zurück zum Merch", zoomHint: "Zum Vergrößern klicken",
      notFound: "Dieses Produkt gibt es nicht (mehr).", prev: "Vorheriges Bild", next: "Nächstes Bild", close: "Schließen"
    },
    tr: {
      navGames: "Oyunlar", navMerch: "Merch", ctaGames: "Oyunlara git", ctaMerch: "Merch'e git",
      slogan: "YAZILIŞI MU5A,<br>OKUNUŞU <span>MUSA.</span>",
      gamesTitle: "Oyunlar", gamesSub: "Buko Games'ten 10 ücretsiz oyun", play: "Oyna ▶",
      merchSub: "Nakışlı · AB'den gönderilir", add: "Sepete ekle", buyNow: "Hemen al", size: "Beden", color: "Renk", qty: "Adet",
      view: "İncele", colors: "renk", from: "",
      priceNote: "Tüm fiyatlar son fiyattır. § 19 UStG uyarınca KDV alınmaz. Kargo hariç.",
      taxShort: "Son fiyat, § 19 UStG uyarınca KDV yok · kargo 5,90 €",
      cartTitle: "Sepet", subtotal: "Ara toplam", shipping: "Kargo", total: "Toplam",
      empty: "Sepetin boş.", added: "Eklendi ✓", remove: "Çıkar",
      legalNote: 'Tıklayınca güvenli ödeme sayfasına geçersin. <a href="agb.html">Satış şartlarımız</a> geçerlidir; <a href="widerruf.html">cayma hakkı</a> ve <a href="datenschutz.html">gizlilik</a> bilgileri.',
      checkout: "Ödemeli sipariş ver", wait: "Bir saniye …",
      soon: "Kasa çok yakında açılıyor. Lütfen birazdan tekrar dene.", error: "Olmadı. Lütfen tekrar dene.",
      pickSize: "Lütfen beden seç.",
      trust: ["Kaliteli nakış", "AB'den kargo", "14 gün cayma hakkı", "Stripe ile güvenli ödeme"],
      accDesc: "Açıklama", accDetails: "Malzeme & kalıp", accCare: "Bakım", accShip: "Kargo & iade",
      more: "Bunlar da hoşuna gidebilir", back: "Merch'e dön", zoomHint: "Büyütmek için tıkla",
      notFound: "Bu ürün bulunamadı.", prev: "Önceki resim", next: "Sonraki resim", close: "Kapat"
    },
    en: {
      navGames: "Games", navMerch: "Merch", ctaGames: "Play the games", ctaMerch: "Shop merch",
      slogan: "WRITTEN MU5A,<br>SAID <span>MUSA.</span>",
      gamesTitle: "Games", gamesSub: "10 free games by Buko Games", play: "Play ▶",
      merchSub: "Embroidered · shipped from the EU", add: "Add to cart", buyNow: "Buy now", size: "Size", color: "Colour", qty: "Quantity",
      view: "View", colors: "colours", from: "",
      priceNote: "All prices are final prices. No VAT is charged under § 19 UStG. Plus shipping.",
      taxShort: "Final price, no VAT under § 19 UStG · plus €5.90 shipping",
      cartTitle: "Cart", subtotal: "Subtotal", shipping: "Shipping", total: "Total",
      empty: "Your cart is empty.", added: "Added ✓", remove: "Remove",
      legalNote: 'You will continue to secure payment. Our <a href="agb.html">terms</a> apply; see <a href="widerruf.html">right of withdrawal</a> and <a href="datenschutz.html">privacy</a>.',
      checkout: "Order with obligation to pay", wait: "One moment …",
      soon: "Checkout opens very soon. Please try again shortly.", error: "That didn't work. Please try again.",
      pickSize: "Please choose a size.",
      trust: ["Premium embroidery", "Shipped from the EU", "14-day right of withdrawal", "Secure payment with Stripe"],
      accDesc: "Description", accDetails: "Material & fit", accCare: "Care", accShip: "Shipping & returns",
      more: "You may also like", back: "Back to merch", zoomHint: "Click to zoom",
      notFound: "This product doesn't exist (anymore).", prev: "Previous image", next: "Next image", close: "Close"
    }
  };

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var nl = (navigator.language || "de").slice(0, 2);
  var lang = store.get("mu5a_lang", null) || (nl === "tr" ? "tr" : nl === "en" ? "en" : "de");
  if (!T[lang]) lang = "de";
  var cart = store.get("mu5a_cart", []);
  var $ = function (s) { return document.querySelector(s); };
  var eur = function (n) { return n.toLocaleString(lang === "en" ? "en-IE" : lang === "tr" ? "tr-TR" : "de-DE", { style: "currency", currency: "EUR" }); };
  var byId = function (id) { for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i]; return null; };
  var colorOf = function (p, cid) { if (!p.colors) return null; for (var i = 0; i < p.colors.length; i++) if (p.colors[i].id === cid) return p.colors[i]; return null; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var small = function (src) { return src.replace(/\.webp$/, "-s.webp"); };
  var link = function (p, c) { return "urun.html?id=" + encodeURIComponent(p.id) + (c ? "&renk=" + encodeURIComponent(c) : ""); };
  var lineImg = function (p, cid) { var c = colorOf(p, cid); return small(c ? c.images[0] : p.img); };

  var renderers = [];
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = T[lang][e.getAttribute("data-i18n")]; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (e) { e.innerHTML = T[lang][e.getAttribute("data-i18n-html")]; });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderers.forEach(function (f) { f(); });
    renderCart();
  }

  /* ---------- Startseite ---------- */
  function renderGames() {
    var box = $("#games"); box.textContent = "";
    D.games.forEach(function (g) {
      var a = el("a", "game");
      a.href = D.gamesBase + g.file; a.target = "_blank"; a.rel = "noopener";
      var img = el("img"); img.src = g.img; img.alt = g.name; img.loading = "lazy";
      var s = el("span"); s.appendChild(document.createTextNode(g.name)); s.appendChild(el("b", null, T[lang].play));
      a.appendChild(img); a.appendChild(s); box.appendChild(a);
    });
  }

  function productCard(p) {
    var card = el("a", "product"); card.href = link(p);
    var pic = el("div", "pic");
    var img = el("img"); img.src = p.img; img.alt = p.name[lang]; img.loading = "lazy"; img.width = 600; img.height = 600; pic.appendChild(img);
    var second = p.colors ? p.colors[4].images[0] : (p.images && p.images[2]);
    if (second) { var img2 = el("img", "alt"); img2.src = second; img2.alt = ""; img2.loading = "lazy"; pic.appendChild(img2); }
    if (p.badge) pic.appendChild(el("span", "badge", p.badge[lang]));
    var body = el("div", "body");
    body.appendChild(el("h3", null, p.name[lang]));
    if (p.colors) {
      var dots = el("div", "dots");
      p.colors.forEach(function (c) { var d = el("i"); d.style.background = c.hex; d.title = c.name[lang]; dots.appendChild(d); });
      body.appendChild(dots);
    }
    var row = el("div", "row");
    row.appendChild(el("span", "price", eur(p.price)));
    row.appendChild(el("span", "go", T[lang].view + " →"));
    body.appendChild(row);
    card.appendChild(pic); card.appendChild(body);
    return card;
  }

  function renderProducts() {
    var box = $("#products"); box.textContent = "";
    D.products.forEach(function (p) { box.appendChild(productCard(p)); });
  }

  /* ---------- Produktseite ---------- */
  var pdp = { p: null, color: null, size: null, qty: 1, idx: 0 };

  function currentImages() {
    var c = colorOf(pdp.p, pdp.color);
    return c ? c.images : pdp.p.images;
  }

  function renderPdp() {
    var root = $("#pdp"); root.textContent = "";
    var p = pdp.p;
    if (!p) { root.appendChild(el("p", "note", T[lang].notFound)); var a0 = el("a", "btn primary", T[lang].back); a0.href = "index.html#merch"; root.appendChild(a0); return; }
    document.title = p.name[lang] + " – MU5A";

    var crumbs = el("nav", "crumbs"); crumbs.setAttribute("aria-label", "Breadcrumb");
    var c1 = el("a", null, "MU5A"); c1.href = "index.html";
    var c2 = el("a", null, "Merch"); c2.href = "index.html#merch";
    crumbs.appendChild(c1); crumbs.appendChild(document.createTextNode(" / ")); crumbs.appendChild(c2);
    crumbs.appendChild(document.createTextNode(" / ")); crumbs.appendChild(el("span", null, p.name[lang]));
    root.appendChild(crumbs);

    var wrap = el("div", "pdp");
    /* Galerie */
    var gal = el("div", "gallery");
    var stage = el("div", "stage"); stage.tabIndex = 0; stage.setAttribute("role", "button"); stage.setAttribute("aria-label", T[lang].zoomHint);
    var main = el("img", "main"); main.alt = p.name[lang]; main.width = 1000; main.height = 1000; stage.appendChild(main);
    var hint = el("span", "zoom-hint", "⤢ " + T[lang].zoomHint); stage.appendChild(hint);
    var prev = el("button", "nav prev", "‹"); prev.type = "button"; prev.setAttribute("aria-label", T[lang].prev);
    var next = el("button", "nav next", "›"); next.type = "button"; next.setAttribute("aria-label", T[lang].next);
    var count = el("span", "count");
    stage.appendChild(prev); stage.appendChild(next); stage.appendChild(count);
    var thumbs = el("div", "thumbs");
    gal.appendChild(stage); gal.appendChild(thumbs);

    function show(i) {
      var imgs = currentImages();
      pdp.idx = (i + imgs.length) % imgs.length;
      main.src = imgs[pdp.idx];
      count.textContent = (pdp.idx + 1) + " / " + imgs.length;
      prev.hidden = next.hidden = count.hidden = imgs.length < 2;
      thumbs.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-current", String(k === pdp.idx)); });
      imgs.forEach(function (src, k) { if (Math.abs(k - pdp.idx) === 1) { var pre = new Image(); pre.src = src; } });
    }
    function buildThumbs() {
      thumbs.textContent = "";
      var imgs = currentImages();
      thumbs.hidden = imgs.length < 2;
      imgs.forEach(function (src, k) {
        var b = el("button"); b.type = "button"; b.setAttribute("aria-label", (k + 1) + " / " + imgs.length);
        var t = el("img"); t.src = small(src); t.alt = ""; t.loading = "lazy"; b.appendChild(t);
        b.addEventListener("click", function () { show(k); });
        thumbs.appendChild(b);
      });
      show(Math.min(pdp.idx, imgs.length - 1));
    }
    prev.addEventListener("click", function (e) { e.stopPropagation(); show(pdp.idx - 1); });
    next.addEventListener("click", function (e) { e.stopPropagation(); show(pdp.idx + 1); });

    /* Lupe auf dem Desktop */
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      stage.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        main.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
        stage.classList.add("zoomed");
      });
      stage.addEventListener("mouseleave", function () { stage.classList.remove("zoomed"); });
    }
    stage.addEventListener("click", function () { openLightbox(currentImages(), pdp.idx, p.name[lang]); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(currentImages(), pdp.idx, p.name[lang]); }
      if (e.key === "ArrowLeft") show(pdp.idx - 1);
      if (e.key === "ArrowRight") show(pdp.idx + 1);
    });
    swipe(stage, function (d) { show(pdp.idx + d); });

    /* Info */
    var info = el("div", "info");
    if (p.badge) info.appendChild(el("span", "badge inline", p.badge[lang]));
    info.appendChild(el("h1", null, p.name[lang]));
    info.appendChild(el("div", "price big", eur(p.price)));
    info.appendChild(el("p", "tax", T[lang].taxShort));

    if (p.colors) {
      var cl = el("div", "opt");
      var lab = el("div", "opt-label"); lab.appendChild(el("span", null, T[lang].color + ": ")); var cname = el("b"); lab.appendChild(cname);
      cl.appendChild(lab);
      var sw = el("div", "swatches"); sw.setAttribute("role", "radiogroup"); sw.setAttribute("aria-label", T[lang].color);
      p.colors.forEach(function (c) {
        var b = el("button", "sw"); b.type = "button"; b.style.setProperty("--c", c.hex); b.title = c.name[lang];
        b.setAttribute("role", "radio"); b.setAttribute("aria-label", c.name[lang]);
        b.addEventListener("click", function () {
          pdp.color = c.id; pdp.idx = 0; syncColor(); buildThumbs();
          try { history.replaceState(null, "", link(p, c.id)); } catch (e) {}
        });
        sw.appendChild(b);
      });
      cl.appendChild(sw); info.appendChild(cl);
      var syncColor = function () {
        var cur = colorOf(p, pdp.color);
        cname.textContent = cur.name[lang];
        sw.querySelectorAll(".sw").forEach(function (b, k) { b.setAttribute("aria-checked", String(p.colors[k].id === pdp.color)); });
      };
      syncColor();
    }

    var sizeMsg = el("p", "msg");
    if (p.sizes) {
      var so = el("div", "opt");
      so.appendChild(el("div", "opt-label", T[lang].size));
      var pills = el("div", "pills"); pills.setAttribute("role", "radiogroup"); pills.setAttribute("aria-label", T[lang].size);
      p.sizes.forEach(function (s) {
        var b = el("button", "pill", s); b.type = "button"; b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", String(pdp.size === s));
        b.addEventListener("click", function () {
          pdp.size = s; sizeMsg.textContent = "";
          pills.querySelectorAll(".pill").forEach(function (x) { x.setAttribute("aria-checked", String(x.textContent === s)); });
        });
        pills.appendChild(b);
      });
      so.appendChild(pills); info.appendChild(so);
    }

    var buy = el("div", "buybox");
    var q = el("div", "qty big"); q.setAttribute("aria-label", T[lang].qty);
    var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "−1");
    var qn = el("span", null, String(pdp.qty));
    var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "+1");
    minus.addEventListener("click", function () { pdp.qty = Math.max(1, pdp.qty - 1); qn.textContent = pdp.qty; });
    plus.addEventListener("click", function () { pdp.qty = Math.min(10, pdp.qty + 1); qn.textContent = pdp.qty; });
    q.appendChild(minus); q.appendChild(qn); q.appendChild(plus);
    var add = el("button", "btn primary add", T[lang].add); add.type = "button";
    var now = el("button", "btn ghost wide", T[lang].buyNow); now.type = "button";
    function tryAdd() {
      if (p.sizes && !pdp.size) { sizeMsg.textContent = T[lang].pickSize; return false; }
      addToCart(p.id, pdp.size || null, pdp.color || null, pdp.qty);
      return true;
    }
    add.addEventListener("click", function () { if (tryAdd()) { add.textContent = T[lang].added; setTimeout(function () { add.textContent = T[lang].add; }, 1400); } });
    now.addEventListener("click", function () { if (tryAdd()) openCart(true); });
    buy.appendChild(q); buy.appendChild(add);
    info.appendChild(buy); info.appendChild(now); info.appendChild(sizeMsg);

    var tr = el("ul", "trust");
    T[lang].trust.forEach(function (t) { tr.appendChild(el("li", null, t)); });
    info.appendChild(tr);

    function acc(title, content, open) {
      var d = el("details", "acc"); if (open) d.open = true;
      d.appendChild(el("summary", null, title));
      var body = el("div", "acc-body");
      if (Array.isArray(content)) { var ul = el("ul"); content.forEach(function (x) { ul.appendChild(el("li", null, x)); }); body.appendChild(ul); }
      else body.appendChild(el("p", null, content));
      d.appendChild(body); return d;
    }
    info.appendChild(acc(T[lang].accDesc, p.desc[lang], true));
    if (p.details) info.appendChild(acc(T[lang].accDetails, p.details[lang]));
    if (p.care) info.appendChild(acc(T[lang].accCare, p.care[lang]));
    info.appendChild(acc(T[lang].accShip, D.shippingText[lang]));

    wrap.appendChild(gal); wrap.appendChild(info);
    root.appendChild(wrap);
    buildThumbs();

    var rel = el("section", "section related");
    rel.appendChild(el("h2", "h2", T[lang].more));
    var grid = el("div", "products");
    D.products.filter(function (x) { return x.id !== p.id; }).slice(0, 4).forEach(function (x) { grid.appendChild(productCard(x)); });
    rel.appendChild(grid); root.appendChild(rel);
  }

  /* ---------- Vollbild mit Zoom ---------- */
  var lb = null;
  function openLightbox(imgs, start, title) {
    if (!lb) {
      lb = el("div", "lightbox"); lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
      lb.innerHTML = '<button type="button" class="lb-x">×</button><button type="button" class="lb-nav lb-prev">‹</button><div class="lb-stage"><img alt=""></div><button type="button" class="lb-nav lb-next">›</button><div class="lb-count"></div>';
      document.body.appendChild(lb);
    }
    var img = lb.querySelector("img"), stg = lb.querySelector(".lb-stage"), cnt = lb.querySelector(".lb-count");
    var x = lb.querySelector(".lb-x"), pv = lb.querySelector(".lb-prev"), nx = lb.querySelector(".lb-next");
    x.setAttribute("aria-label", T[lang].close); pv.setAttribute("aria-label", T[lang].prev); nx.setAttribute("aria-label", T[lang].next);
    lb.setAttribute("aria-label", title);
    var i = start, zoom = false, lastFocus = document.activeElement;
    function go(k) { i = (k + imgs.length) % imgs.length; img.src = imgs[i]; cnt.textContent = (i + 1) + " / " + imgs.length; setZoom(false); }
    function setZoom(z, e) {
      zoom = z; stg.classList.toggle("z", z);
      if (z && e) { var r = img.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; }
    }
    function close() { lb.classList.remove("open"); document.body.classList.remove("noscroll"); document.removeEventListener("keydown", key); if (lastFocus) lastFocus.focus(); }
    function key(e) { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); }
    x.onclick = close; pv.onclick = function () { go(i - 1); }; nx.onclick = function () { go(i + 1); };
    pv.hidden = nx.hidden = cnt.hidden = imgs.length < 2;
    img.onclick = function (e) { e.stopPropagation(); setZoom(!zoom, e); };
    stg.onmousemove = function (e) { if (zoom) setZoom(true, e); };
    stg.onclick = function (e) { if (e.target === stg) close(); };
    lb._swipe || swipe(stg, function (d) { if (!zoom) go(i + d); }); lb._swipe = true;
    document.addEventListener("keydown", key);
    document.body.classList.add("noscroll");
    lb.classList.add("open"); go(start); x.focus();
  }

  function swipe(node, cb) {
    var sx = null, sy = 0;
    node.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
    node.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) cb(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- Warenkorb ---------- */
  function addToCart(id, size, color, qty) {
    var hit = cart.filter(function (l) { return l.id === id && (l.size || null) === size && (l.color || null) === color; })[0];
    if (hit) hit.qty = Math.min(hit.qty + (qty || 1), 10); else cart.push({ id: id, size: size, color: color, qty: qty || 1 });
    store.set("mu5a_cart", cart); renderCart();
    var b = $("#cartOpen"); if (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  }

  function renderCart() {
    var items = $("#cartItems"); if (!items) return; items.textContent = "";
    var n = 0, sum = 0;
    cart = cart.filter(function (l) {
      var p = byId(l.id); if (!p || !(l.qty > 0)) return false;
      if (p.sizes && p.sizes.indexOf(l.size) < 0) return false;
      if (p.colors && !colorOf(p, l.color)) return false;
      return true;
    });
    if (!cart.length) items.appendChild(el("p", "empty", T[lang].empty));
    cart.forEach(function (l) {
      var p = byId(l.id); n += l.qty; sum += p.price * l.qty;
      var row = el("div", "line");
      var a = el("a"); a.href = link(p, l.color);
      var img = el("img"); img.src = lineImg(p, l.color); img.alt = ""; a.appendChild(img);
      var t = el("div", "t"); var nm = el("a", "nm", p.name[lang]); nm.href = link(p, l.color); t.appendChild(nm);
      var c = colorOf(p, l.color);
      if (c) t.appendChild(el("small", null, T[lang].color + ": " + c.name[lang]));
      if (l.size) t.appendChild(el("small", null, T[lang].size + ": " + l.size));
      var q = el("div", "qty");
      var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "−1");
      var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "+1");
      minus.addEventListener("click", function () { l.qty--; store.set("mu5a_cart", cart); renderCart(); });
      plus.addEventListener("click", function () { l.qty = Math.min(l.qty + 1, 10); store.set("mu5a_cart", cart); renderCart(); });
      q.appendChild(minus); q.appendChild(el("span", null, String(l.qty))); q.appendChild(plus); t.appendChild(q);
      row.appendChild(a); row.appendChild(t); row.appendChild(el("div", "p", eur(p.price * l.qty)));
      items.appendChild(row);
    });
    store.set("mu5a_cart", cart);
    var ship = cart.length ? D.shipping.amount : 0;
    $("#cartCount").textContent = String(n);
    $("#cartSubtotal").textContent = eur(sum);
    $("#cartShipping").textContent = eur(ship);
    $("#cartTotal").textContent = eur(sum + ship);
    $("#checkout").disabled = !cart.length;
  }

  function openCart(open) {
    var d = $("#drawer"), b = $("#drawerBack");
    d.classList.toggle("open", open); d.setAttribute("aria-hidden", String(!open)); b.hidden = !open;
    if (open) $("#cartClose").focus();
  }

  function checkout() {
    var btn = $("#checkout"), msg = $("#checkoutMsg");
    btn.disabled = true; msg.textContent = T[lang].wait;
    fetch("/api/checkout", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: lang, items: cart.map(function (l) { return { id: l.id, size: l.size, color: l.color, qty: l.qty }; }) })
    }).then(function (r) {
      if ([404, 405, 501, 503].indexOf(r.status) > -1) throw new Error("soon");
      return r.json().then(function (j) { if (!r.ok || !j.url) throw new Error(j.error || "error"); return j; });
    }).then(function (j) { location.href = j.url; })
      .catch(function (e) { msg.textContent = e.message === "soon" ? T[lang].soon : T[lang].error; btn.disabled = false; });
  }

  /* ---------- Start ---------- */
  if ($("#games")) renderers.push(renderGames);
  if ($("#products")) renderers.push(renderProducts);
  if ($("#pdp")) {
    var qs = new URLSearchParams(location.search);
    pdp.p = byId(qs.get("id"));
    if (pdp.p && pdp.p.colors) pdp.color = colorOf(pdp.p, qs.get("renk")) ? qs.get("renk") : pdp.p.colors[0].id;
    renderers.push(renderPdp);
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.getAttribute("data-lang"); store.set("mu5a_lang", lang); applyLang(); });
  });
  $("#cartOpen").addEventListener("click", function () { openCart(true); });
  $("#cartClose").addEventListener("click", function () { openCart(false); });
  $("#drawerBack").addEventListener("click", function () { openCart(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("#drawer").classList.contains("open")) openCart(false); });
  $("#checkout").addEventListener("click", checkout);
  applyLang();
})();
