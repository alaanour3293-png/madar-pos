/* Madar POS demo — search/barcode, cart, cash and card, stock, printed shift close. */
(function () {
  "use strict";
  var KEY = "madar_pos_v1", LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";

  var T = {
    ar: {
      demoBar: "نسخة تجريبية — الأصناف والمبيعات بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "نقطة بيع",
      nav_pos: "الكاشير", nav_products: "الأصناف", nav_shift: "التقفيلة",
      s_pos: "الكاشير", s_products: "أصناف", s_shift: "تقفيلة",
      posTitle: "الكاشير", posSub: "ابحث بالاسم أو امسح الباركود، والسلة على الجنب",
      search: "بحث بالاسم أو الباركود", barcode: "باركود", cart: "السلة", emptyCart: "السلة فاضية. اضغط على صنف.",
      total: "الإجمالي", items: "أصناف", qty: "الكمية", price: "السعر", lineTotal: "الإجمالي",
      payCash: "كاش", payCard: "فيزا", clear: "فضّي السلة", checkout: "إتمام البيع",
      received: "المدفوع من العميل", change: "الباقي", confirm: "تأكيد البيع", cancel: "إلغاء",
      noChange: "المبلغ أقل من الإجمالي", saleDone: "البيع اتسجل", remove: "شيل",
      productsTitle: "الأصناف", productsSub: "الأسعار والمخزون وقرب الخلاص",
      newProduct: "صنف جديد", name: "اسم الصنف", stock: "المخزون", cost: "سعر الشراء", unit: "الوحدة",
      lowStock: "أصناف قرب تخلص", inStock: "متاح", outStock: "خلص", stockLeft: "باقي {n}",
      shiftTitle: "تقفيلة اليوم", shiftSub: "مبيعات اليوم والكاش المتوقع في الدرج",
      salesCount: "عدد الفواتير", salesTotal: "إجمالي المبيعات", cashTotal: "كاش", cardTotal: "فيزا",
      cashDrawer: "المتوقع في الدرج", topItems: "أكثر الأصناف بيعًا", sales: "الفواتير",
      noSales: "مفيش مبيعات النهاردة.", print: "طباعة تقرير التقفيلة", printNow: "اطبع", back: "رجوع",
      reportTitle: "تقرير تقفيلة", from: "من", to: "إلى", method: "طريقة الدفع",
      cash: "كاش", card: "فيزا", time: "الوقت", no: "رقم الفاتورة",
      save: "حفظ", close: "تمام", required: "املأ الحقول المطلوبة",
      reset: "رجّع البيانات التجريبية", confirmReset: "هترجع كل البيانات التجريبية من الأول؟",
      foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس، مفيش سيرفر.",
      demoStamp: "نسخة تجريبية", thanks: "شكرًا لتعاملكم معنا.", lowNote: "أصناف محتاجة طلب",
      outOfStock: "الصنف خلص من المخزون", qtyShort: "المخزون مش كفاية"
    },
    en: {
      demoBar: "Demo — products and sales are sample data, stored in your browser only",
      brandSub: "Point of sale",
      nav_pos: "Till", nav_products: "Products", nav_shift: "Shift close",
      s_pos: "Till", s_products: "Products", s_shift: "Close",
      posTitle: "Till", posSub: "Search by name or scan a barcode; the cart sits beside it",
      search: "Search by name or barcode", barcode: "Barcode", cart: "Cart", emptyCart: "Cart is empty. Tap a product.",
      total: "Total", items: "items", qty: "Qty", price: "Price", lineTotal: "Total",
      payCash: "Cash", payCard: "Card", clear: "Clear cart", checkout: "Checkout",
      received: "Cash received", change: "Change", confirm: "Complete sale", cancel: "Cancel",
      noChange: "Amount is less than the total", saleDone: "Sale recorded", remove: "Remove",
      productsTitle: "Products", productsSub: "Prices, stock and what is running out",
      newProduct: "New product", name: "Product name", stock: "Stock", cost: "Cost", unit: "Unit",
      lowStock: "Running low", inStock: "In stock", outStock: "Out", stockLeft: "{n} left",
      shiftTitle: "Shift close", shiftSub: "Today's sales and the cash expected in the drawer",
      salesCount: "Receipts", salesTotal: "Sales total", cashTotal: "Cash", cardTotal: "Card",
      cashDrawer: "Expected in drawer", topItems: "Best sellers", sales: "Receipts",
      noSales: "No sales today.", print: "Print shift report", printNow: "Print", back: "Back",
      reportTitle: "Shift close report", from: "From", to: "To", method: "Method",
      cash: "Cash", card: "Card", time: "Time", no: "Receipt no.",
      save: "Save", close: "Done", required: "Fill the required fields",
      reset: "Reset demo data", confirmReset: "Reset all demo data back to the start?",
      foot: "A Madar demo. Data stays in this browser; there is no server.",
      demoStamp: "Demo copy", thanks: "Thank you for shopping with us.", lowNote: "Items to reorder",
      outOfStock: "That product is out of stock", qtyShort: "Not enough stock"
    }
  };
  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function money(n) {
    var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0));
    return lang === "en" ? "EGP " + s : s + " ج.م";
  }
  function fmtTime(ms) {
    var d = new Date(ms), h = d.getHours(), m = d.getMinutes();
    return (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function sameDay(ms) { return new Date(ms).toISOString().slice(0, 10) === todayISO(); }

  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();
  function product(id) { return state.products.filter(function (p) { return p.id === id; })[0]; }

  var IC = {
    pos: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4M7 8h5M7 11h3"/></svg>',
    products: '<svg viewBox="0 0 24 24"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>',
    shift: '<svg viewBox="0 0 24 24"><path d="M5 3.5h14v17l-2.3-1.6-2.3 1.6-2.4-1.6-2.3 1.6L7.3 19 5 20.5z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg>'
  };
  var NAV = ["pos", "products", "shift"];

  function paintChrome(route) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.store_en : state.store_ar;
    document.getElementById("side").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("nav_" + k) + "</span></a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("s_" + k) + "</span></a>";
    }).join("");
  }
  function head(title, sub, actions) {
    return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div>" + (actions ? '<div class="btn-row">' + actions + "</div>" : "") + "</div>";
  }

  /* ---------------- till ---------------- */
  var cart = {};      // productId -> qty
  var query = "";
  function cartLines() { return Object.keys(cart).filter(function (id) { return cart[id] > 0; }).map(function (id) { return { p: product(id), qty: cart[id] }; }); }
  function cartTotal() { return cartLines().reduce(function (a, l) { return a + l.p.price * l.qty; }, 0); }

  function viewPos() {
    var list = state.products.filter(function (p) {
      var q = query.trim().toLowerCase();
      if (!q) return true;
      return p.barcode.indexOf(q) > -1 || pick(p, "name").toLowerCase().indexOf(q) > -1;
    });
    var lines = cartLines(), total = cartTotal();
    var html = head(t("posTitle"), t("posSub"));
    html += '<div class="card" style="margin-bottom:12px"><div class="f2">' +
      '<label class="field" style="margin:0"><span>' + t("search") + '</span><input id="posSearch" value="' + esc(query) + '" placeholder="' + (lang === "en" ? "name or barcode" : "اسم أو باركود") + '" autocomplete="off"></label>' +
      '<label class="field" style="margin:0"><span>' + t("barcode") + '</span><input id="posBarcode" inputmode="numeric" placeholder="6221001111..." autocomplete="off"></label></div></div>';

    html += '<div class="grid g2" style="align-items:start">';
    html += '<div><div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">' + (list.length ? list.map(function (p) {
      var out = p.stock <= 0;
      return '<button class="btn" type="button" data-action="add" data-id="' + p.id + '" ' + (out ? "disabled" : "") + ' style="flex-direction:column;align-items:flex-start;gap:2px;padding:10px 11px;border:1px solid #dfe5f2;text-align:start;background:' + (out ? "#f4f6fa" : "#fff") + '">' +
        '<b style="font-size:.86rem">' + esc(pick(p, "name")) + "</b>" +
        '<span class="small mono" style="color:#5b6a80">' + money(p.price) + " · " + (p.stock <= 0 ? t("outStock") : t("stockLeft", { n: p.stock })) + "</span></button>";
    }).join("") : '<div class="empty" style="grid-column:1/-1">' + (lang === "en" ? "No match" : "مفيش صنف بالاسم ده") + "</div>") + "</div></div>";

    html += '<div class="card" id="cartBox"><h3>' + t("cart") + " (" + lines.reduce(function (a, l) { return a + l.qty; }, 0) + " " + t("items") + ")</h3>";
    if (!lines.length) html += '<p class="small muted">' + t("emptyCart") + "</p>";
    else html += '<div class="rows" style="margin-bottom:10px">' + lines.map(function (l) {
      return '<div class="row-card" style="padding:8px 10px"><div class="who"><b>' + esc(pick(l.p, "name")) + "</b><span>" + money(l.p.price) + " × " + l.qty + "</span></div>" +
        '<div class="end"><button class="btn btn-sm btn-ghost" data-action="dec" data-id="' + l.p.id + '">−</button>' +
        '<b class="mono">' + l.qty + "</b>" +
        '<button class="btn btn-sm btn-ghost" data-action="add" data-id="' + l.p.id + '">+</button>' +
        '<button class="btn btn-sm btn-ghost" data-action="remove" data-id="' + l.p.id + '" style="color:#b42318">✕</button></div></div>';
    }).join("") + "</div>";
    html += '<div class="totals"><div class="grand"><span>' + t("total") + '</span><b class="mono">' + money(total) + "</b></div></div>";
    html += '<div class="btn-row" style="margin-top:10px"><button class="btn btn-primary" data-action="pay" data-m="cash" ' + (lines.length ? "" : "disabled") + ">" + t("payCash") + "</button>" +
      '<button class="btn btn-ghost" data-action="pay" data-m="card" ' + (lines.length ? "" : "disabled") + ">" + t("payCard") + "</button>" +
      (lines.length ? '<button class="btn btn-ghost" data-action="clear" style="color:#b42318">' + t("clear") + "</button>" : "") + "</div>";
    html += "</div></div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  /* ---------------- products ---------------- */
  function viewProducts() {
    var low = state.products.filter(function (p) { return p.stock <= 6; });
    var html = head(t("productsTitle"), t("productsSub"), '<button class="btn btn-primary btn-sm" data-action="new-product">' + t("newProduct") + "</button>");
    if (low.length) {
      html += '<div class="card" style="margin-bottom:12px;border-color:#f3ddb7;background:#fdf8ee"><b>' + t("lowStock") + "</b>" +
        '<div class="small" style="margin-top:6px">' + low.map(function (p) { return esc(pick(p, "name")) + " (" + p.stock + ")"; }).join(" · ") + "</div></div>";
    }
    html += '<div class="table-wrap"><table><thead><tr><th>' + t("name") + '</th><th>' + t("barcode") + '</th><th class="num">' + t("price") + '</th><th class="num">' + t("stock") + '</th><th class="num">' + t("cost") + "</th></tr></thead><tbody>" +
      state.products.map(function (p) {
        return "<tr><td><b>" + esc(pick(p, "name")) + "</b></td><td class=\"mono small\">" + esc(p.barcode) + '</td><td class="num">' + money(p.price) + '</td><td class="num"' + (p.stock <= 6 ? ' style="color:#b42318;font-weight:800"' : "") + ">" + p.stock + '</td><td class="num">' + money(p.cost) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    return html;
  }

  /* ---------------- shift ---------------- */
  function todaysSales() { return state.sales.filter(function (s) { return sameDay(s.at); }).sort(function (a, b) { return b.at - a.at; }); }
  function viewShift() {
    var sales = todaysSales();
    var total = sales.reduce(function (a, s) { return a + s.total; }, 0);
    var cash = sales.filter(function (s) { return s.pay === "cash"; }).reduce(function (a, s) { return a + s.total; }, 0);
    var card = total - cash;
    var counts = {};
    sales.forEach(function (s) { s.items.forEach(function (i) { counts[i.productId] = (counts[i.productId] || 0) + i.qty; }); });
    var top = Object.keys(counts).map(function (id) { return { p: product(id), qty: counts[id] }; }).sort(function (a, b) { return b.qty - a.qty; }).slice(0, 5);

    var html = head(t("shiftTitle"), t("shiftSub"), '<a class="btn btn-ghost btn-sm" href="#/printshift">' + t("print") + "</a>");
    html += '<div class="grid g4">' +
      '<div class="kpi ink"><div class="lab">' + t("salesTotal") + '</div><div class="val mono">' + money(total) + '</div><div class="note">' + sales.length + " " + t("salesCount") + "</div></div>" +
      '<div class="kpi good"><div class="lab">' + t("cashTotal") + '</div><div class="val mono">' + money(cash) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("cardTotal") + '</div><div class="val mono">' + money(card) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("cashDrawer") + '</div><div class="val mono">' + money(cash) + "</div></div></div>";

    html += '<div class="section"><h2>' + t("topItems") + "</h2><div class=\"rows\">" + (top.length ? top.map(function (x) {
      return '<div class="row-card"><div class="who"><b>' + esc(pick(x.p, "name")) + "</b><span>" + money(x.p.price) + "</span></div><div class=\"end\"><b class=\"mono\">" + x.qty + "</b></div></div>";
    }).join("") : '<div class="empty">' + t("noSales") + "</div>") + "</div></div>";

    html += '<div class="section"><h2>' + t("sales") + "</h2>" + (sales.length ? '<div class="rows">' + sales.map(function (s) {
      return '<div class="row-card"><div class="who"><b>' + esc(s.no) + " · " + fmtTime(s.at) + "</b><span>" + s.items.map(function (i) { var p = product(i.productId); return i.qty + "× " + esc(p ? pick(p, "name") : ""); }).join(" · ") + "</span></div>" +
        '<div class="end"><span class="pill ' + (s.pay === "cash" ? "p-green" : "p-blue") + '">' + t(s.pay) + '</span><b class="amt mono">' + money(s.total) + "</b></div></div>";
    }).join("") + "</div>" : '<div class="empty">' + t("noSales") + "</div>") + "</div>";
    return html;
  }

  function viewPrintShift() {
    var sales = todaysSales();
    var total = sales.reduce(function (a, s) { return a + s.total; }, 0);
    var cash = sales.filter(function (s) { return s.pay === "cash"; }).reduce(function (a, s) { return a + s.total; }, 0);
    var card = total - cash;
    var counts = {};
    sales.forEach(function (s) { s.items.forEach(function (i) { counts[i.productId] = (counts[i.productId] || 0) + i.qty; }); });
    var low = state.products.filter(function (p) { return p.stock <= 6; });
    var html = '<div class="no-print" style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<a class="btn btn-sm btn-ghost" href="#/shift">‹ ' + t("back") + '</a><button class="btn btn-sm btn-primary" data-action="do-print">' + t("printNow") + "</button></div>";
    html += '<div class="print-doc"><div class="pd-head"><div><div class="pd-co">' + esc(lang === "en" ? state.store_en : state.store_ar) + '</div><div class="pd-meta">' + t("reportTitle") + "</div></div>" +
      '<div class="pd-title"><b>' + t("reportTitle") + "</b><span>" + todayISO() + "</span></div></div>" +
      '<table class="pd-table"><thead><tr><th>' + t("no") + '</th><th>' + t("time") + '</th><th>' + t("method") + '</th><th class="num">' + t("items") + '</th><th class="num">' + t("total") + "</th></tr></thead><tbody>" +
      sales.map(function (s) {
        var q = s.items.reduce(function (a, i) { return a + i.qty; }, 0);
        return "<tr><td>" + esc(s.no) + "</td><td>" + fmtTime(s.at) + "</td><td>" + t(s.pay) + '</td><td class="num">' + q + '</td><td class="num">' + money(s.total) + "</td></tr>";
      }).join("") + "</tbody></table>" +
      '<div class="pd-totals"><div><span>' + t("salesCount") + '</span><b>' + sales.length + "</b></div>" +
      "<div><span>" + t("cashTotal") + '</span><b>' + money(cash) + "</b></div>" +
      "<div><span>" + t("cardTotal") + '</span><b>' + money(card) + "</b></div>" +
      '<div class="grand"><span>' + t("salesTotal") + '</span><b>' + money(total) + "</b></div></div>" +
      (low.length ? '<div class="pd-grid" style="margin-top:14px"><div><div class="pd-lab">' + t("lowNote") + "</div><b>" + low.map(function (p) { return esc(pick(p, "name")) + " (" + p.stock + ")"; }).join(" · ") + "</b></div><div></div></div>" : "") +
      '<div class="pd-foot"><span>' + t("thanks") + '</span><span class="pd-stamp">' + t("demoStamp") + "</span></div></div>";
    return html;
  }

  /* ---------------- modals ---------------- */
  function openModal(title, body, foot) {
    document.getElementById("modalCard").innerHTML = '<div class="modal-head"><h2>' + title + '</h2><button class="x" type="button" data-action="close">✕</button></div>' + body + (foot || "");
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.getElementById("modalCard").innerHTML = "";
    document.body.style.overflow = "";
  }
  function toast(m) {
    var el = document.getElementById("toast");
    el.textContent = m; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function cashModal(total) {
    openModal(t("payCash"), '<form id="fc"><div class="totals" style="margin-bottom:12px"><div class="grand"><span>' + t("total") + '</span><b class="mono">' + money(total) + "</b></div></div>" +
      '<label class="field"><span>' + t("received") + '</span><input name="received" type="number" min="0" step="1" value="' + total + '" required></label>' +
      '<div class="okbox" id="changeBox"></div>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("confirm") + "</button></div></form>");
    var f = document.getElementById("fc");
    f.setAttribute("data-total", total);
    recalcChange();
  }
  function recalcChange() {
    var f = document.getElementById("fc");
    if (!f) return;
    var total = +f.getAttribute("data-total");
    var rec = +f.querySelector('[name="received"]').value || 0;
    var box = document.getElementById("changeBox");
    if (!box) return;
    box.textContent = rec < total ? t("noChange") : t("change") + ": " + money(rec - total);
    box.className = rec < total ? "warn" : "okbox";
  }

  function productForm() {
    return '<form id="fpn"><label class="field"><span>' + t("name") + '</span><input name="name" required></label>' +
      '<div class="f2"><label class="field"><span>' + t("barcode") + '</span><input name="barcode" inputmode="numeric"></label>' +
      '<label class="field"><span>' + t("unit") + '</span><input name="unit" value="' + (lang === "en" ? "box" : "علبة") + '"></label></div>' +
      '<div class="f2"><label class="field"><span>' + t("price") + '</span><input name="price" type="number" min="0" step="1" required></label>' +
      '<label class="field"><span>' + t("cost") + '</span><input name="cost" type="number" min="0" step="1"></label></div>' +
      '<label class="field"><span>' + t("stock") + '</span><input name="stock" type="number" min="0" step="1" value="0"></label>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("save") + "</button></div></form>";
  }

  /* ---------------- routing ---------------- */
  var routes = { pos: viewPos, products: viewProducts, shift: viewShift, printshift: viewPrintShift };
  function currentRoute() {
    var parts = (location.hash || "#/pos").replace(/^#\/?/, "").split("/");
    return { name: routes[parts[0]] ? parts[0] : "pos", id: parts[1] || "" };
  }
  function render() {
    var r = currentRoute();
    paintChrome(r.name);
    document.getElementById("app").innerHTML = routes[r.name](r.id);
    var s = document.getElementById("posSearch");
    if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
  }

  function addToCart(id, n) {
    var p = product(id);
    if (!p) return;
    var next = (cart[id] || 0) + (n || 1);
    if (next > p.stock) { toast(p.stock <= 0 ? t("outOfStock") : t("qtyShort")); return; }
    cart[id] = next;
    render();
  }

  function completeSale(pay, received) {
    var lines = cartLines();
    if (!lines.length) return;
    var total = cartTotal();
    var nums = state.sales.map(function (s) { return +String(s.no).replace(/\D/g, ""); });
    var no = "SL-" + (Math.max.apply(null, nums.concat([3000])) + 1);
    state.sales.push({
      id: uid("sa"), no: no, at: Date.now(),
      items: lines.map(function (l) { return { productId: l.p.id, qty: l.qty, price: l.p.price }; }),
      total: total, pay: pay, received: received == null ? total : received,
      change: received == null ? 0 : Math.max(0, received - total)
    });
    lines.forEach(function (l) { var p = product(l.p.id); if (p) p.stock = Math.max(0, p.stock - l.qty); });
    cart = {};
    save(); closeModal(); render(); toast(t("saleDone") + " · " + no);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");
    if (a === "close") { closeModal(); return; }
    if (a === "do-print") { window.print(); return; }
    if (a === "reset") {
      if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); cart = {}; save(); render(); toast(t("saleDone")); }
      return;
    }
    if (a === "add") { addToCart(id, 1); return; }
    if (a === "dec") { cart[id] = Math.max(0, (cart[id] || 0) - 1); render(); return; }
    if (a === "remove") { delete cart[id]; render(); return; }
    if (a === "clear") { cart = {}; render(); return; }
    if (a === "pay") {
      var total = cartTotal();
      if (!total) return;
      if (el.getAttribute("data-m") === "cash") cashModal(total);
      else completeSale("card", total);
      return;
    }
    if (a === "new-product") { openModal(t("newProduct"), productForm()); return; }
  });

  document.addEventListener("input", function (e) {
    if (e.target.id === "posSearch") {
      query = e.target.value;
      var focusVal = query;
      var box = document.getElementById("app");
      var searchEl = document.getElementById("posSearch");
      render();
      var s2 = document.getElementById("posSearch");
      if (s2) { s2.value = focusVal; }
      return;
    }
    if (e.target.closest("#fc")) recalcChange();
  });

  document.addEventListener("keydown", function (e) {
    if (e.target.id === "posBarcode" && e.key === "Enter") {
      e.preventDefault();
      var code = e.target.value.trim();
      var p = state.products.filter(function (x) { return x.barcode === code; })[0];
      if (p) { e.target.value = ""; addToCart(p.id, 1); }
      else toast(lang === "en" ? "No product with that barcode" : "مفيش صنف بالباركود ده");
    }
    if (e.key === "Escape" && !document.getElementById("modal").hidden) closeModal();
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "fc") {
      e.preventDefault();
      var total = +e.target.getAttribute("data-total");
      var rec = +new FormData(e.target).get("received") || 0;
      if (rec < total) { toast(t("noChange")); return; }
      completeSale("cash", rec);
      return;
    }
    if (e.target.id === "fpn") {
      e.preventDefault();
      var fd = new FormData(e.target);
      var nm = (fd.get("name") || "").toString().trim();
      if (!nm) { toast(t("required")); return; }
      state.products.push({
        id: uid("pr"), barcode: (fd.get("barcode") || "").toString(), name_ar: nm, name_en: nm,
        price: +fd.get("price") || 0, cost: +fd.get("cost") || 0, stock: +fd.get("stock") || 0,
        unit_ar: (fd.get("unit") || "").toString(), unit_en: (fd.get("unit") || "").toString()
      });
      save(); closeModal(); render(); toast(t("saleDone"));
      return;
    }
  });

  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
