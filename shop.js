// Hope for Her & Him shop. Static: basket in localStorage, order sent by WhatsApp, paid by M-Pesa on confirmation.
// LAUNCH: fill these in and ordering switches on. Leave "" until the org's own numbers exist (never a personal M-Pesa).
var CONFIG = { whatsapp: "254745278854", paybill: "" }; // whatsapp in 2547XXXXXXXX form

var C = { teal: "#0E7A3E", green: "#19A04B", terra: "#B4441F", gold: "#F2B33D", cream: "#F3EBDD", natural: "#E6D8BE", ink: "#1A2620", forest: "#073B23", pink: "#E4A8A6", sky: "#6FB7D9",
  brown: "#4E3221", beige: "#D9C3A5", grey: "#A8A8A6", blue: "#6E90B4", white: "#FFFFFF", black: "#1B1B1B" };
var COL7 = ["brown", "beige", "grey", "blue", "pink", "white", "black"];
// Size ranges per garment, as Kenyan apparel shops list them.
var TEE_SIZES = ["S", "M", "L", "XL", "2XL"];
var POLO_SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
var HOODIE_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];
var KID_SIZES = ["2 yrs", "4 yrs", "6 yrs", "8 yrs", "10 yrs", "12 yrs", "14 yrs"];
var SIZE_NAMES = { XS: "XS - Extra Small", S: "S - Small", M: "M - Medium", L: "L - Large", XL: "XL - Extra Large" };
// shortcut: fixed approximate rate, update when it drifts (or wire a live rate API later).
var KES_PER_USD = 129;
var ksh = function (n) { return "KSh " + n.toLocaleString("en-KE") + " (≈ US$" + Math.max(1, Math.round(n / KES_PER_USD)).toLocaleString("en-US") + ")"; };

// kind: "merch" ships; "give" is a gift to a family (no shipping); "pledge" is time or talent (free).
var PRODUCTS = [
  // ---- merch
  { id: "tee", name: "Hope Round-Neck Tee", type: "tee", cat: "wear", price: 1500, colors: COL7, sizes: TEE_SIZES, tag: "Bestseller",
    desc: "100% cotton, 180gsm round-neck tee with the Hope for Her & Him emblem on the chest.", impact: "Powers our safe-space circles." },
  { id: "hoodie", name: "Hope Two-Piece Set (Hoodie & Trouser)", type: "hoodie", cat: "wear", price: 5500, colors: COL7, sizes: HOODIE_SIZES, tag: "New",
    desc: "Matching hoodie and joggers in brushed cotton-poly fleece, 320gsm. Full emblem on the hoodie, small emblem on the trouser leg.", impact: "Keeps our programmes running all year." },
  { id: "polo", name: "Hope Polo", type: "polo", cat: "wear", price: 2200, colors: COL7, sizes: POLO_SIZES,
    desc: "Cotton piqué polo, 220gsm, with a tipped collar and cuffs and the emblem on the chest. Smart enough for events and circles.", impact: "Worn at every Hope event and circle." },
  { id: "cap", name: "Hope Emblem Cap", type: "cap", cat: "wear", price: 1000, colors: COL7,
    desc: "Cotton twill cap with the Hope for Her & Him emblem embroidered on the front. Adjustable, one size.", impact: "Supports our work with single mums and dads." },
  { id: "kidset", name: "Kids’ Two-Piece Set (Hoodie & Trouser)", type: "hoodie", cat: "kids", price: 3500, colors: COL7, sizes: KID_SIZES, tag: "Kids",
    desc: "The matching hoodie and joggers in brushed cotton-poly fleece, 320gsm, sized for ages 2 to 14.", impact: "Little sets, big statement." },
  { id: "kids", name: "Kids’ Round-Neck Tee", type: "tee", cat: "kids", price: 1000, colors: COL7, sizes: KID_SIZES,
    desc: "100% cotton, 180gsm tee with the emblem on the chest, ages 2 to 14.", impact: "Little shirts, big statement." },
  { id: "kidpolo", name: "Kids’ Polo", type: "polo", cat: "kids", price: 1500, colors: COL7, sizes: KID_SIZES,
    desc: "Cotton piqué polo, 220gsm, with a tipped collar and a small emblem, ages 2 to 14.", impact: "Smart for school days and family events." },
  { id: "journal", name: "Hope Diary", type: "journal", cat: "gifts", price: 1200, colors: COL7, tag: "Personalised",
    options: [{ v: "Rise", l: "Rise: goals & growth" }, { v: "Money", l: "Money: budget & savings" }, { v: "Calm", l: "Calm: wellbeing & gratitude" }], optLabel: "Edition",
    custom: "Name on the cover (optional)",
    desc: "A5 hardcover diary with lined pages, a heart clasp and the emblem on the cover. Inside: 90 days of prompts for goals, money and mind. We print your chosen name on the cover.", impact: "Written with single parents, for anyone growing." },
  { id: "tote", name: "Hope Tote", type: "tote", cat: "home", price: 900, colors: COL7,
    desc: "12oz cotton canvas tote with the emblem and our tagline. For the market, office or school run.", impact: "Funds basic-needs boxes for families." },
  { id: "tumbler", name: "Hope Tumbler", type: "mug", cat: "home", price: 2500, colors: COL7, tag: "New",
    desc: "40oz (1.2L) double-wall insulated stainless steel tumbler with a handle, lid and straw, and the emblem on the front. Keeps chai hot and water cold.", impact: "Every cup supports our programmes." },
  { id: "bundle", name: "Pamoja Bundle", type: "bundle", cat: "wear", price: 2700, was: 3000, colors: COL7, sizes: TEE_SIZES, tag: "Save KSh 300",
    desc: "100% cotton tee + canvas tote + his-and-hers bracelet pair. Choose your tee size and colour.", impact: "Three ways to stand with single parents." },
  { id: "kiondo", name: "Kiondo Basket", type: "basket", cat: "artisan", price: 3000, colors: ["natural"], soon: true,
    desc: "Hand-woven sisal with leather straps.", impact: "Parents in our programme are training to make these." },
  { id: "beads", name: "Beaded Leather Cuffs (pair)", type: "beads", cat: "artisan", price: 600, colors: ["terra"], soon: true,
    desc: "Hand-beaded cuffs on leather with brass snaps, in Hope and Kenyan colours.", impact: "Parents in our programme are training to make these." },

  { id: "kitenge", name: "Kitenge Jute Tote & Sun Hat", type: "kitenge", cat: "artisan", price: 3500, colors: ["natural"], soon: true,
    desc: "Jute tote with kitenge side panels and rope handles, with a matching straw sun hat.", impact: "Parents in our programme are training to make these." },

  // ---- support a family (gifts, no shipping)
  { id: "food", kind: "give", name: "Food Hamper for a Family", type: "food", cat: "support", price: 2500, colors: ["green"],
    options: [{ v: 2500, l: "KSh 2,500" }, { v: 5000, l: "KSh 5,000" }, { v: 10000, l: "KSh 10,000" }], priced: true,
    desc: "A basket of flour, rice, beans, cooking oil, bread and fresh produce for a family’s table.", impact: "Fills a family’s kitchen." },
  { id: "uniform", kind: "give", name: "School Uniform Set", type: "uniform", cat: "support", price: 3000, colors: ["sky"],
    desc: "A full uniform (shirt, sweater, shorts or skirt, socks and shoes) for one child.", impact: "A child walks into class with confidence." },
  { id: "fees", kind: "give", name: "School Fees Support", type: "school", cat: "support", price: 5000, colors: ["gold"], tag: "High impact",
    options: [{ v: 5000, l: "KSh 5,000" }, { v: 10000, l: "KSh 10,000" }, { v: 20000, l: "KSh 20,000" }], priced: true,
    desc: "Goes towards a child’s term fees, paid directly to the school.", impact: "Keeps a learner in school." },
  { id: "medical", kind: "give", name: "Medical Bill Support", type: "medical", cat: "support", price: 2000, colors: ["terra"],
    options: [{ v: 2000, l: "KSh 2,000" }, { v: 5000, l: "KSh 5,000" }, { v: 10000, l: "KSh 10,000" }], priced: true,
    desc: "Helps a parent or child cover clinic visits, medicine or a hospital bill, paid to the facility.", impact: "Health first, worry less." },
  { id: "basics", kind: "give", name: "Basic Needs Pack", type: "basics", cat: "support", price: 1500, colors: ["pink"],
    desc: "Soap, sanitary pads, toothpaste, toothbrush, lotion and household basics for a month.", impact: "Dignity in a box." },
  { id: "adopt", kind: "give", name: "Adopt a Family (monthly)", type: "adopt", cat: "support", price: 5000, colors: ["teal"], tag: "Monthly",
    options: [{ v: 5000, l: "KSh 5,000 / month" }, { v: 10000, l: "KSh 10,000 / month" }, { v: 20000, l: "KSh 20,000 / month" }], priced: true,
    desc: "Walk with one family for a year: food, school and a livelihood plan. We send you updates that protect their privacy.", impact: "One family, a whole year of momentum." },

  // ---- time & talent (pledges, free)
  { id: "biz", kind: "pledge", name: "Promote a Parent’s Business", type: "biz", cat: "talent", price: 0, colors: ["gold"],
    options: [{ v: "Buy from", l: "I'll buy from their business" }, { v: "Share", l: "I'll share it with my network" }, { v: "Stock", l: "I'll stock their products" }], optLabel: "How",
    desc: "Many of our parents run small businesses. Become a customer, a stockist or a cheerleader.", impact: "Customers are the best kind of support." },
  { id: "jobs", kind: "pledge", name: "Offer a Job or Internship", type: "jobs", cat: "talent", price: 0, colors: ["teal"],
    options: [{ v: "Full-time", l: "Full-time role" }, { v: "Part-time", l: "Part-time or flexible" }, { v: "Internship", l: "Internship or apprenticeship" }], optLabel: "Type",
    custom: "Organisation or field (optional)",
    desc: "Flexible, family-friendly work changes everything. Tell us what you can offer.", impact: "A pay slip is a powerful thing." },
  { id: "legal", kind: "pledge", name: "Pro Bono: Child Support & Custody", type: "legal", cat: "talent", price: 0, colors: ["forest"], tag: "Professionals",
    options: [{ v: "Advice clinic", l: "Run a Know Your Rights clinic" }, { v: "Cases", l: "Take on a case pro bono" }, { v: "Mediation", l: "Offer mediation" }], optLabel: "Offer",
    desc: "Advocates and paralegals: help parents understand custody and child maintenance, and secure it.", impact: "Justice for children, fairness for parents." },
  { id: "mind", kind: "pledge", name: "Pro Bono: Mental Health", type: "mind", cat: "talent", price: 0, colors: ["sky"], tag: "Professionals",
    options: [{ v: "1:1 sessions", l: "Offer 1:1 counselling sessions" }, { v: "Group", l: "Lead a support group" }, { v: "Workshop", l: "Run a wellbeing workshop" }], optLabel: "Offer",
    desc: "Counsellors and psychologists: give a few hours a month to parents carrying a lot.", impact: "Strong minds raise strong families." }
];

// Merch mockups in merch/: "x" = one picture per colour (x-<colour>.jpg), 1 = one group picture (<id>.jpg).
var MERCH = { tee: "tee", hoodie: "set", polo: "polo", cap: "cap", tote: "tote", journal: "journal", tumbler: "tumbler", bundle: "tee", kids: 1, kidset: 1, kidpolo: 1 };
// Real photos for everything else (Unsplash licence, free to use).
var PHOTOS = {
  kiondo: ["photo-1524679813234-66a389fe1a42"], beads: ["photo-1657357144487-9382bd7b627b"], kitenge: ["photo-1632227229919-6fb20d49eebe"],
  food: ["photo-1773823307113-2dcc3609aa79"], uniform: ["photo-1548102245-c79dbcfa9f92"], fees: ["photo-1536337005238-94b997371b40"],
  medical: ["photo-1536064479547-7ee40b74b807"], basics: ["photo-1771519902689-0a5c7be8efe6"], adopt: ["photo-1577897113176-6888367369bf"],
  biz: ["photo-1761168026167-2309a979e1c8"], jobs: ["photo-1508002366005-75a695ee2d17"], legal: ["photo-1714974528737-3e6c7e4d11af"],
  mind: ["photo-1758273241078-8eec353836be"]
};
var DELIVERY = [
  { id: "pickup", label: "Collect from us / at an event", fee: 0, note: "Free" },
  { id: "mtaani-nbi", label: "Pick Up Mtaani agent, Nairobi area", fee: 200, note: "about KSh 150–200, 1–2 days" },
  { id: "rider", label: "Rider to your door, Nairobi", fee: 400, note: "about KSh 300–500, 1–2 days" },
  { id: "county", label: "Courier office, other counties", fee: 400, note: "about KSh 300–450, 2–4 days" },
  { id: "intl", label: "International shipping", fee: 0, note: "quoted per order", quote: true }
];
var GIFT_ADDON = 1000;

// Pure maths so it can be checked outside the browser. Only merch ships.
function totals(lines, deliveryFee, gift) {
  var items = 0, physical = false;
  lines.forEach(function (l) { items += l.price * l.qty; if (!l.kind || l.kind === "merch") physical = true; });
  var del = physical ? deliveryFee : 0, add = gift ? GIFT_ADDON : 0;
  return { items: items, delivery: del, gift: add, total: items + del + add, physical: physical };
}
if (typeof module !== "undefined") { module.exports = { totals: totals, PRODUCTS: PRODUCTS }; }
if (typeof document !== "undefined") (function () {

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var store = {
    get: function () { try { return JSON.parse(localStorage.getItem("hfh-cart")) || []; } catch (e) { return []; } },
    set: function (v) { try { localStorage.setItem("hfh-cart", JSON.stringify(v)); } catch (e) {} }
  };
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  // drop saved lines for items or colours no longer sold
  var cart = store.get().filter(function (l) { var p = byId(l.id); return p && p.colors.indexOf(l.color) > -1; });
  store.set(cart);

  function art(id, w, color) {
    var m = MERCH[id];
    if (m) return '<img class="ph" src="merch/' + (m === 1 ? id : m + "-" + (color || byId(id).colors[0])) + '.jpg" alt="" loading="lazy">';
    return '<img class="ph" src="https://images.unsplash.com/' + PHOTOS[id][0] + "?w=" + (w || 600) + "&h=" + (w || 600) + '&fit=crop&q=70&auto=format" alt="" loading="lazy">';
  }
  var bg = { teal: "#DCEBE0", green: "#DFF2E5", terra: "#F4E1D8", gold: "#FBEFD3", cream: "#EFE6D6", natural: "#EFE6D6", forest: "#DCE6E0", pink: "#FBE4E8", sky: "#E0F0F8", brown: "#F1E8DE", beige: "#F1E8DE", grey: "#F1E8DE", blue: "#F1E8DE", white: "#F1E8DE", black: "#F1E8DE" };
  var cname = { teal: "Green", green: "Green", cream: "Cream", terra: "Terracotta", gold: "Marigold", natural: "Natural", pink: "Pink", sky: "Sky blue", forest: "Forest", brown: "Brown", beige: "Beige", grey: "Grey", blue: "Blue", white: "White", black: "Black" };

  function card(p) {
    var color = p.colors[0], h = '<article class="card' + (p.kind ? " k-" + p.kind : "") + '" data-id="' + p.id + '">';
    h += '<div class="art" style="--bg:' + bg[color] + '">' + (p.soon ? '<span class="tag artisan">Coming soon</span>' : p.tag ? '<span class="tag">' + p.tag + '</span>' : "") + art(p.id, 0, color) + '<small class="sample">' + (MERCH[p.id] ? "Mockup" : "Sample photo") + '</small></div>';
    h += '<div class="body"><h3>' + p.name + '</h3><p class="desc">' + p.desc + '</p><p class="impact">' + p.impact + "</p>";
    h += '<div class="price" data-price>' + (p.kind === "pledge" ? "Free · your time" : (p.options && p.priced ? "From " : "") + ksh(p.price) + (p.was ? ' <s style="font-size:1rem;color:var(--muted)">' + ksh(p.was) + "</s>" : "")) + "</div>";
    if (p.soon) return h + '<button type="button" class="btn btn-ghost" disabled aria-disabled="true">Coming soon</button></div></article>';
    h += '<div class="opts">';
    if (p.colors.length > 1) h += '<div class="swatches" role="group" aria-label="Colour">' + p.colors.map(function (c, i) {
      return '<button type="button" class="sw" style="background:' + C[c] + '" aria-pressed="' + (i === 0) + '" data-color="' + c + '" aria-label="' + cname[c] + '"></button>';
    }).join("") + "</div>";
    if (p.sizes) h += '<select data-size aria-label="Size"><option value="">Choose size</option>' + p.sizes.map(function (s) { return '<option value="' + s + '">' + (SIZE_NAMES[s] || s) + "</option>"; }).join("") + "</select>";
    if (p.options) h += '<select data-opt aria-label="' + (p.optLabel || "Amount") + '">' + p.options.map(function (o) { return '<option value="' + o.v + '">' + o.l.replace(/KSh ([\d,]+)/, function (_, d) { return ksh(+d.replace(/,/g, "")); }) + "</option>"; }).join("") + "</select>";
    h += "</div>";
    if (p.custom) h += '<input type="text" class="custom" data-custom maxlength="40" placeholder="' + p.custom + '" aria-label="' + p.custom + '">';
    h += '<div class="add-row"><div class="qty card-qty" ' + (p.kind === "pledge" ? "hidden" : "") + '><button type="button" data-step="-1" aria-label="Fewer">−</button><span data-n>1</span><button type="button" data-step="1" aria-label="More">+</button></div>';
    h += '<button type="button" class="btn ' + (p.kind === "pledge" ? "btn-gold" : "btn-primary") + ' add" data-add>' + (p.kind === "pledge" ? "Pledge this" : p.kind === "give" ? "Add gift to cart" : "Add to cart") + "</button></div>";
    return h + "</div></article>";
  }

  var grids = { merch: document.getElementById("grid"), support: document.getElementById("grid-support"), talent: document.getElementById("grid-talent") }, filter = "all";
  function render() {
    grids.merch.innerHTML = PRODUCTS.filter(function (p) { return !p.kind && (filter === "all" || p.cat === filter); }).map(card).join("");
    grids.support.innerHTML = PRODUCTS.filter(function (p) { return p.kind === "give"; }).map(card).join("");
    grids.talent.innerHTML = PRODUCTS.filter(function (p) { return p.kind === "pledge"; }).map(card).join("");
  }
  render();

  document.querySelectorAll(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      filter = b.dataset.f; grids.merch.innerHTML = PRODUCTS.filter(function (p) { return !p.kind && (filter === "all" || p.cat === filter); }).map(card).join("");
    });
  });

  function onGridClick(e) {
    var el = e.target.closest("button"), c = e.target.closest(".card"); if (!el || !c) return;
    var p = byId(c.dataset.id);
    if (el.dataset.color) {
      c.querySelectorAll(".sw").forEach(function (s) { s.setAttribute("aria-pressed", s === el); });
      var a = c.querySelector(".art"); a.style.setProperty("--bg", bg[el.dataset.color]);
      if (typeof MERCH[p.id] === "string") a.querySelector(".ph").src = "merch/" + MERCH[p.id] + "-" + el.dataset.color + ".jpg";
    }
    if (el.dataset.step) {
      var nEl = c.querySelector("[data-n]"); nEl.textContent = Math.max(1, Math.min(20, +nEl.textContent + +el.dataset.step));
    }
    if (el.hasAttribute("data-add")) {
      var sizeSel = c.querySelector("[data-size]"), opt = c.querySelector("[data-opt]"), cust = c.querySelector("[data-custom]");
      if (sizeSel && !sizeSel.value) { sizeSel.focus(); toast("Please choose a size"); return; }
      var sw = c.querySelector('.sw[aria-pressed="true"]'), color = sw ? sw.dataset.color : p.colors[0];
      var price = p.priced ? +opt.value : p.price, variant = opt && !p.priced ? opt.value : "", size = sizeSel ? sizeSel.value : "";
      var note = cust ? cust.value.trim().slice(0, 40) : "", qty = p.kind === "pledge" ? 1 : +c.querySelector("[data-n]").textContent;
      var key = [p.id, color, size, price, variant, note].join("|"), line = cart.filter(function (l) { return l.key === key; })[0];
      if (line) { if (p.kind !== "pledge") line.qty += qty; }
      else cart.push({ key: key, id: p.id, kind: p.kind || "merch", name: p.name, type: p.type, color: color, size: size, variant: variant, note: note, price: price, qty: qty });
      save(); bump();
      el.classList.add("added"); el.innerHTML = "✓ " + (p.kind === "pledge" ? "Pledged" : "Added");
      setTimeout(function () { el.classList.remove("added"); el.textContent = p.kind === "pledge" ? "Pledge this" : p.kind === "give" ? "Add gift to cart" : "Add to cart"; }, 1800);
      toast(p.name + (p.kind === "pledge" ? " pledged" : " added"), true);
    }
  }
  grids.merch.addEventListener("click", onGridClick); grids.support.addEventListener("click", onGridClick); grids.talent.addEventListener("click", onGridClick);
  document.addEventListener("change", function (e) {
    if (e.target.dataset.opt === undefined) return;
    var c = e.target.closest(".card"), p = byId(c.dataset.id);
    if (p.priced) c.querySelector("[data-price]").textContent = ksh(+e.target.value);
  });

  // basket drawer
  var drawer = document.getElementById("cart"), linesEl = document.getElementById("lines");
  var delSel = document.getElementById("delivery"), giftChk = document.getElementById("gift"), lastFocus;
  delSel.innerHTML = DELIVERY.map(function (d) { return '<option value="' + d.id + '">' + d.label + " (" + d.note + ")</option>"; }).join("");
  function save() { store.set(cart); draw(); }
  function bump() { document.querySelectorAll(".count").forEach(function (c) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }); }
  function detail(l) { return [l.variant, l.size, l.kind === "merch" ? cname[l.color] : "", l.note ? "“" + l.note + "”" : ""].filter(Boolean).join(" · "); }
  function draw() {
    var n = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    document.querySelectorAll("[data-count]").forEach(function (c) { c.textContent = c.closest(".fab-cart") ? (n || "") : n; });
    linesEl.innerHTML = cart.length ? cart.map(function (l, i) {
      return '<li class="line"><div class="mini" style="--bg:' + bg[l.color] + '">' + art(l.id, 140, l.color) + '</div><div><b>' + esc(l.name) + "</b><small>" + esc(detail(l)) + (l.kind === "pledge" ? " · pledge" : " · " + ksh(l.price)) + '</small>' +
        (l.kind === "pledge" ? '<button type="button" class="linkish" data-q="-99" data-i="' + i + '">Remove</button>' :
        '<div class="qty"><button type="button" data-q="-1" data-i="' + i + '" aria-label="One fewer">−</button><span>' + l.qty + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="One more">+</button></div>') +
        '</div><b>' + (l.kind === "pledge" ? "Free" : ksh(l.price * l.qty)) + "</b></li>";
    }).join("") : '<li class="empty">Your cart is empty.<br>Every item powers the community.</li>';
    var d = DELIVERY.filter(function (x) { return x.id === delSel.value; })[0] || DELIVERY[0];
    var t = totals(cart, d.fee, giftChk.checked);
    document.getElementById("delwrap").hidden = !t.physical;
    document.getElementById("tot").innerHTML = "<span>Items &amp; gifts</span><span>" + ksh(t.items) + "</span>" +
      (t.physical ? "<span>Delivery (estimate)</span><span>" + (d.quote ? "Quoted later" : t.delivery ? ksh(t.delivery) : "Free") + "</span>" : "") +
      (t.gift ? "<span>Gift for a parent</span><span>" + ksh(t.gift) + "</span>" : "") +
      '<span class="grand">Total</span><span class="grand">' + ksh(t.total) + "</span>";
    document.getElementById("checkout").disabled = !cart.length;
  }
  linesEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-q]"); if (!b) return;
    var i = +b.dataset.i, l = cart[i]; l.qty += +b.dataset.q;
    if (l.qty < 1) cart.splice(i, 1);
    save();
  });
  delSel.addEventListener("change", draw); giftChk.addEventListener("change", draw);

  function openCart() { lastFocus = document.activeElement; drawer.classList.add("open"); document.body.style.overflow = "hidden"; drawer.querySelector(".x").focus(); }
  function closeCart() { drawer.classList.remove("open"); document.body.style.overflow = ""; document.getElementById("summary").hidden = true; if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-open-cart]")) openCart(); });
  drawer.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", closeCart); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("open")) closeCart(); });

  // checkout: build order text, send via WhatsApp when configured, else pre-order copy
  document.getElementById("checkout").addEventListener("click", function () {
    var name = document.getElementById("cname").value.trim(), area = document.getElementById("carea").value.trim();
    var d = DELIVERY.filter(function (x) { return x.id === delSel.value; })[0], t = totals(cart, d.fee, giftChk.checked);
    if (!name) { document.getElementById("cname").focus(); toast("Please add your first name"); return; }
    if (t.physical && d.id !== "pickup" && !area) { document.getElementById("carea").focus(); toast("Please add your town or area"); return; }
    var ref = "HFH-" + Date.now().toString(36).slice(-5).toUpperCase();
    var sect = function (kind, title) {
      var ls = cart.filter(function (l) { return l.kind === kind; }); if (!ls.length) return "";
      return "\n" + title + ":\n" + ls.map(function (l) { var dt = detail(l); return "- " + (kind === "pledge" ? "" : l.qty + " x ") + l.name + (dt ? " (" + dt + ")" : "") + (kind === "pledge" ? "" : " = " + ksh(l.price * l.qty)); }).join("\n");
    };
    var msg = "Hello Hope for Her & Him (ref " + ref + "):" + sect("merch", "Order") + sect("give", "Gifts for a family") + sect("pledge", "I'd like to offer") +
      (t.gift ? "\n- Gift for a parent = " + ksh(t.gift) : "") +
      (t.physical ? "\nDelivery: " + d.label + " (" + (d.quote ? "please quote" : "est. " + (d.fee ? ksh(d.fee) : "free")) + ")" : "") +
      (t.total ? "\nEstimated total: " + ksh(t.total) + (t.physical && d.quote ? " + shipping" : "") : "") + "\nName: " + name + (area ? "\nArea: " + area : "");
    var box = document.getElementById("summary");
    box.hidden = false;
    if (CONFIG.whatsapp) {
      box.innerHTML = "<p><b>Ref " + ref + " ready.</b> WhatsApp is opening. " + (CONFIG.paybill ? "We'll confirm, then you pay M-Pesa Paybill <b>" + esc(CONFIG.paybill) + "</b>, account <b>" + ref + "</b>." : "We'll confirm your order and share how to pay. We will never ask you to pay a personal number.") + "</p>";
      window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    } else {
      box.innerHTML = '<p><b>Online ordering opens very soon.</b> Our WhatsApp line and official M-Pesa Paybill are being set up. Your order and pledges are saved below. Copy them and we’ll be ready when we open.</p><div class="order-box" tabindex="0">' + esc(msg) + '</div><button type="button" class="btn btn-ghost" id="copy" style="width:100%">Copy my order</button>';
      document.getElementById("copy").addEventListener("click", function () {
        (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(function () { toast("Copied"); }, function () { toast("Select the text to copy"); });
      });
    }
    box.scrollIntoView({ block: "nearest" });
  });

  var tEl = document.getElementById("toast"), tT;
  function toast(m, withLink) {
    tEl.innerHTML = esc(m) + (withLink ? ' <button type="button" class="toast-link" data-open-cart>View cart</button>' : "");
    tEl.classList.add("show"); clearTimeout(tT); tT = setTimeout(function () { tEl.classList.remove("show"); }, 3200);
  }
  draw();
  if (location.hash === "#cart") openCart();
})();
