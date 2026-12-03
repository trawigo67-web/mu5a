(function () {
  "use strict";
  var D = window.MU5A;
  var T = {
    de: {
      navGames: "Spiele", navMerch: "Merch", ctaGames: "Zu den Spielen", ctaMerch: "Zum Merch",
      slogan: "GESCHRIEBEN MU5A,<br>GELESEN <span>MUSA.</span>",
      gamesTitle: "Spiele", gamesSub: "10 kostenlose Spiele von Buko Games", play: "Spielen ▶",
      merchSub: "Bestickt · versandt aus der EU", add: "In den Warenkorb", size: "Größe",
      priceNote: "Alle Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Zzgl. Versand.",
      cartTitle: "Warenkorb", subtotal: "Zwischensumme", shipping: "Versand", total: "Gesamt",
      empty: "Dein Warenkorb ist leer.", added: "Hinzugefügt ✓", remove: "Entfernen",
      legalNote: 'Mit dem Klick geht es zur sicheren Zahlung. Es gelten unsere <a href="agb.html">AGB</a>; Informationen zum <a href="widerruf.html">Widerrufsrecht</a> und zum <a href="datenschutz.html">Datenschutz</a>.',
      checkout: "Zahlungspflichtig bestellen", wait: "Einen Moment …",
      soon: "Die Kasse öffnet in Kürze. Bitte versuch es bald noch einmal.", error: "Das hat nicht geklappt. Bitte versuch es noch einmal."
    },
    tr: {
      navGames: "Oyunlar", navMerch: "Merch", ctaGames: "Oyunlara git", ctaMerch: "Merch'e git",
      slogan: "YAZILIŞI MU5A,<br>OKUNUŞU <span>MUSA.</span>",
      gamesTitle: "Oyunlar", gamesSub: "Buko Games'ten 10 ücretsiz oyun", play: "Oyna ▶",
      merchSub: "Nakışlı · AB'den gönderilir", add: "Sepete ekle", size: "Beden",
      priceNote: "Tüm fiyatlar son fiyattır. § 19 UStG uyarınca KDV alınmaz. Kargo hariç.",
      cartTitle: "Sepet", subtotal: "Ara toplam", shipping: "Kargo", total: "Toplam",
      empty: "Sepetin boş.", added: "Eklendi ✓", remove: "Çıkar",
      legalNote: 'Tıklayınca güvenli ödeme sayfasına geçersin. <a href="agb.html">Satış şartlarımız</a> geçerlidir; <a href="widerruf.html">cayma hakkı</a> ve <a href="datenschutz.html">gizlilik</a> bilgileri.',
      checkout: "Ödemeli sipariş ver", wait: "Bir saniye …",
      soon: "Kasa çok yakında açılıyor. Lütfen birazdan tekrar dene.", error: "Olmadı. Lütfen tekrar dene."
    },
    en: {
      navGames: "Games", navMerch: "Merch", ctaGames: "Play the games", ctaMerch: "Shop merch",
      slogan: "WRITTEN MU5A,<br>SAID <span>MUSA.</span>",
      gamesTitle: "Games", gamesSub: "10 free games by Buko Games", play: "Play ▶",
      merchSub: "Embroidered · shipped from the EU", add: "Add to cart", size: "Size",
      priceNote: "All prices are final prices. No VAT is charged under § 19 UStG. Plus shipping.",
      cartTitle: "Cart", subtotal: "Subtotal", shipping: "Shipping", total: "Total",
      empty: "Your cart is empty.", added: "Added ✓", remove: "Remove",
      legalNote: 'You will continue to secure payment. Our <a href="agb.html">terms</a> apply; see <a href="widerruf.html">right of withdrawal</a> and <a href="datenschutz.html">privacy</a>.',
      checkout: "Order with obligation to pay", wait: "One moment …",
      soon: "Checkout opens very soon. Please try again shortly.", error: "That didn't work. Please try again."
    }
  };

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = store.get("mu5a_lang", null) || ((navigator.language || "de").slice(0, 2) === "tr" ? "tr" : (navigator.language || "de").slice(0, 2) === "en" ? "en" : "de");
  if (!T[lang]) lang = "de";
  var cart = store.get("mu5a_cart", []);
  var $ = function (s) { return document.querySelector(s); };
  var eur = function (n) { return n.toLocaleString(lang === "en" ? "en-IE" : lang === "tr" ? "tr-TR" : "de-DE", { style: "currency", currency: "EUR" }); };
  var byId = function (id) { for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i]; return null; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = T[lang][e.getAttribute("data-i18n")]; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (e) { e.innerHTML = T[lang][e.getAttribute("data-i18n-html")]; });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderGames(); renderProducts(); renderCart();
  }

  function renderGames() {
    var box = $("#games"); box.textContent = "";
    D.games.forEach(function (g, i) {
      var a = el("a", "game");
      a.href = D.gamesBase + g.file; a.target = "_blank"; a.rel = "noopener";
      var img = el("img"); img.src = g.img; img.alt = g.name; img.loading = "lazy";
      var s = el("span"); s.appendChild(document.createTextNode(g.name)); s.appendChild(el("b", null, T[lang].play));
      a.appendChild(img); a.appendChild(s); box.appendChild(a);
    });
  }

  function renderProducts() {
    var box = $("#products"); box.textContent = "";
    D.products.forEach(function (p) {
      var card = el("article", "product");
      var pic = el("div", "pic");
      var img = el("img"); img.src = p.img; img.alt = p.name[lang]; img.loading = "lazy"; pic.appendChild(img);
      if (p.badge) pic.appendChild(el("span", "badge", p.badge[lang]));
      var body = el("div", "body");
      body.appendChild(el("h3", null, p.name[lang]));
      body.appendChild(el("p", null, p.desc[lang]));
      body.appendChild(el("div", "price", eur(p.price)));
      var buy = el("div", "buy"); var sel = null;
      if (p.sizes) {
        var lab = el("label", null, T[lang].size); lab.htmlFor = "size-" + p.id;
        sel = el("select"); sel.id = "size-" + p.id;
        p.sizes.forEach(function (s, i) { var o = el("option", null, s); o.value = s; if (s === (p.sizes.indexOf("M") > -1 ? "M" : p.sizes[p.sizes.length - 1])) o.selected = true; sel.appendChild(o); });
        buy.appendChild(lab); buy.appendChild(sel);
      }
      var btn = el("button", "btn primary add", T[lang].add); btn.type = "button";
      btn.addEventListener("click", function () {
        addToCart(p.id, sel ? sel.value : null);
        btn.textContent = T[lang].added; setTimeout(function () { btn.textContent = T[lang].add; }, 1300);
      });
      buy.appendChild(btn); body.appendChild(buy);
      card.appendChild(pic); card.appendChild(body); box.appendChild(card);
    });
  }

  function addToCart(id, size) {
    var hit = cart.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (hit) hit.qty = Math.min(hit.qty + 1, 10); else cart.push({ id: id, size: size, qty: 1 });
    store.set("mu5a_cart", cart); renderCart();
  }

  function renderCart() {
    var items = $("#cartItems"); items.textContent = "";
    var n = 0, sum = 0;
    cart = cart.filter(function (l) { return byId(l.id) && l.qty > 0; });
    if (!cart.length) items.appendChild(el("p", "empty", T[lang].empty));
    cart.forEach(function (l, idx) {
      var p = byId(l.id); n += l.qty; sum += p.price * l.qty;
      var row = el("div", "line");
      var img = el("img"); img.src = p.img; img.alt = "";
      var t = el("div", "t"); t.appendChild(document.createTextNode(p.name[lang]));
      if (l.size) t.appendChild(el("small", null, T[lang].size + ": " + l.size));
      var q = el("div", "qty");
      var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "−1");
      var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "+1");
      minus.addEventListener("click", function () { l.qty--; store.set("mu5a_cart", cart); renderCart(); });
      plus.addEventListener("click", function () { l.qty = Math.min(l.qty + 1, 10); store.set("mu5a_cart", cart); renderCart(); });
      q.appendChild(minus); q.appendChild(el("span", null, String(l.qty))); q.appendChild(plus); t.appendChild(q);
      row.appendChild(img); row.appendChild(t); row.appendChild(el("div", "p", eur(p.price * l.qty)));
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
      body: JSON.stringify({ lang: lang, items: cart.map(function (l) { return { id: l.id, size: l.size, qty: l.qty }; }) })
    }).then(function (r) {
      if ([404, 405, 501, 503].indexOf(r.status) > -1) throw new Error("soon");
      return r.json().then(function (j) { if (!r.ok || !j.url) throw new Error(j.error || "error"); return j; });
    }).then(function (j) { location.href = j.url; })
      .catch(function (e) { msg.textContent = e.message === "soon" ? T[lang].soon : T[lang].error; btn.disabled = false; });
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
