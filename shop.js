// Hope for Her & Him shop. Static: basket in localStorage, order sent by WhatsApp, paid by M-Pesa on confirmation.
// LAUNCH: fill these in and ordering switches on. Leave "" until the org's own numbers exist (never a personal M-Pesa).
var CONFIG = { whatsapp: "254745278854", paybill: "" }; // whatsapp in 2547XXXXXXXX form

var C = { teal: "#0E7A3E", green: "#19A04B", terra: "#B4441F", gold: "#F2B33D", cream: "#F3EBDD", natural: "#E6D8BE", ink: "#1A2620", forest: "#073B23", pink: "#E98A9B", sky: "#6FB7D9" };
var SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];
// shortcut: fixed approximate rate, update when it drifts (or wire a live rate API later).
var KES_PER_USD = 129;
var ksh = function (n) { return "KSh " + n.toLocaleString("en-KE") + " (≈ US$" + Math.max(1, Math.round(n / KES_PER_USD)).toLocaleString("en-US") + ")"; };

// kind: "merch" ships; "give" is a gift to a family (no shipping); "pledge" is time or talent (free).
var PRODUCTS = [
  // ---- merch
  { id: "tee", name: "“Hauko Peke Yako” Tee", type: "tee", cat: "wear", price: 1500, colors: ["teal", "cream"], sizes: SIZES, tag: "Bestseller",
    desc: "Soft cotton tee. HOPE emblem on the chest, “You are not alone” on the back.", impact: "Powers our safe-space circles." },
  { id: "hoodie", name: "“Mkono Mmoja” Hoodie", type: "hoodie", cat: "wear", price: 3200, colors: ["teal", "terra"], sizes: SIZES,
    desc: "Heavyweight hoodie with “One hand cannot raise a child” down the sleeve.", impact: "Keeps our programmes running all year." },
  { id: "cap", name: "HOPE Emblem Cap", type: "cap", cat: "wear", price: 1000, colors: ["teal", "gold", "terra"],
    desc: "Cream crown with a colour visor and the embroidered HOPE emblem. Adjustable, one size.", impact: "Supports our work with single mums and dads." },
  { id: "polo", name: "Hope Volunteer Polo", type: "polo", cat: "wear", price: 2200, colors: ["cream", "forest"], sizes: SIZES, tag: "New",
    desc: "Classic piqué polo with the HOPE emblem on the chest. Smart enough for events and circles.", impact: "Worn at every Hope event and circle." },
  { id: "jersey", name: "Personalised Pamoja Jersey", type: "jersey", cat: "wear", price: 2500, colors: ["forest", "cream", "pink"], sizes: ["5-7 yrs", "8-12 yrs"].concat(SIZES), tag: "Your name",
    custom: "Name on the back (optional)",
    desc: "Breathable sports jersey with the HOPE emblem and any name you choose. Get matching ones for you and your child.", impact: "Team Hope, on and off the pitch." },
  { id: "kids", name: "Kids’ Tee “Pamoja”", type: "tee", cat: "kids", price: 1000, colors: ["gold", "sky"], sizes: ["2-4 yrs", "5-7 yrs", "8-10 yrs", "11-12 yrs"],
    desc: "“Pamoja kwa watoto wetu” (Together for our children), sized for little ones.", impact: "Little shirts, big statement." },
  { id: "goodie", name: "Little Pamoja Goodie Bag", type: "goodie", cat: "kids", price: 1500, colors: ["gold", "pink", "sky"], tag: "Kids",
    desc: "Branded colouring book, crayons, sticker sheet and a Hope for Her & Him water bottle, in a drawstring bag.", impact: "Joy for one child, support for many." },
  { id: "backpack", name: "Kids’ Pamoja Backpack", type: "backpack", cat: "kids", price: 2200, colors: ["teal", "pink", "sky"],
    desc: "Sturdy school backpack with the HOPE emblem and a name tag window.", impact: "Funds our Watoto Wetu homework club." },
  { id: "journal", name: "Personal Growth Journal", type: "journal", cat: "gifts", price: 1200, colors: ["teal", "terra", "gold"], tag: "Personalised",
    options: [{ v: "Rise", l: "Rise: goals & growth" }, { v: "Money", l: "Money: budget & savings" }, { v: "Calm", l: "Calm: wellbeing & gratitude" }], optLabel: "Edition",
    custom: "Name on the cover (optional)",
    desc: "A 90-day guided journal with prompts for goals, money and mind. We print your chosen name on the cover.", impact: "Written with single parents, for anyone growing." },
  { id: "surprise", name: "Hope Surprise Package", type: "surprise", cat: "gifts", price: 2000, colors: ["terra"], tag: "Gift",
    options: [{ v: 2000, l: "Mini · KSh 2,000" }, { v: 3500, l: "Classic · KSh 3,500" }, { v: 6000, l: "Grand · KSh 6,000" }], optLabel: "Size", priced: true,
    custom: "Gift note (optional)",
    desc: "Gift boxes, a teddy, balloons and branded goodies, wrapped with your note. Contents vary by size.", impact: "A gift that gives twice." },
  { id: "photo", name: "Personalised Photo Gift", type: "photo", cat: "gifts", price: 1200, colors: ["terra", "teal"], tag: "Personalised",
    options: [{ v: 1200, l: "Photo mug · KSh 1,200" }, { v: 2000, l: "Photo cushion · KSh 2,000" }, { v: 2500, l: "Photo wall clock · KSh 2,500" }], optLabel: "Gift", priced: true,
    custom: "Name or message (optional)",
    desc: "Your favourite family photo on a mug, cushion or wall clock. Send us the photo on WhatsApp after you order.", impact: "Memories that fund the movement." },
  { id: "tote", name: "Pamoja Tote", type: "tote", cat: "home", price: 900, colors: ["natural", "gold"],
    desc: "Heavy canvas tote with the HOPE emblem. For the market, office or school run.", impact: "Funds basic-needs boxes for families." },
  { id: "mug", name: "Pamoja Mug", type: "mug", cat: "home", price: 850, colors: ["teal", "terra"],
    desc: "330ml white ceramic mug with a colour handle and rim, for your morning chai.", impact: "Every mug supports our programmes." },
  { id: "bundle", name: "Pamoja Bundle", type: "bundle", cat: "wear", price: 2700, was: 3000, colors: ["teal", "cream"], sizes: SIZES, tag: "Save KSh 300",
    desc: "Tee + tote + his-and-hers bracelet pair. Choose your tee size and colour.", impact: "Three ways to stand with single parents." },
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

// Real product photos (Unsplash licence, free to use). pr = where our emblem is printed: [x%, y%, width%, rotate°, dark fabric].
var PHOTOS = {
  tee: ["photo-1651761179569-4ba2aa054997", [48, 38, 17, 0]], kids: ["photo-1778671394516-8270eac13c42", [50, 40, 16, 0]],
  jersey: ["photo-1759572095329-1dcf9522762b", [53, 52, 14, -12]], bundle: ["photo-1651761179569-4ba2aa054997", [48, 38, 17, 0]],
  polo: ["photo-1671438118097-479e63198629", [61, 40, 8, 0]], hoodie: ["photo-1685354218056-cb10c98b8c88", [77, 65, 18, 0, 1]],
  cap: ["photo-1588850561407-ed78c282e89b", [44, 39, 16, -10]], mug: ["photo-1643946404043-178456b0e3f8", [40, 52, 24, 0]],
  tote: ["photo-1574365569389-a10d488ca3fb", [50, 64, 26, 0]], journal: ["photo-1709728243429-62bf3880e979", [38, 54, 12, -28]],
  surprise: ["photo-1764425172258-5b74beb62541"], photo: ["photo-1722173205783-d602329f0743"], goodie: ["photo-1635772367394-0bb3e8af80a3"],
  backpack: ["photo-1742986410468-0a173a45a21d"], kiondo: ["photo-1524679813234-66a389fe1a42"], beads: ["photo-1657357144487-9382bd7b627b"],
  kitenge: ["photo-1632227229919-6fb20d49eebe"], food: ["photo-1773823307113-2dcc3609aa79"], uniform: ["photo-1548102245-c79dbcfa9f92"],
  fees: ["photo-1536337005238-94b997371b40"], medical: ["photo-1536064479547-7ee40b74b807"], basics: ["photo-1771519902689-0a5c7be8efe6"],
  adopt: ["photo-1577897113176-6888367369bf"], biz: ["photo-1761168026167-2309a979e1c8"], jobs: ["photo-1508002366005-75a695ee2d17"],
  legal: ["photo-1714974528737-3e6c7e4d11af"], mind: ["photo-1758273241078-8eec353836be"]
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
  var cart = store.get();
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };

  // Product photo with our emblem printed on (multiply blend so fabric folds show through). Jersey also prints the buyer's name.
  function art(id, label, w) {
    var ph = PHOTOS[id], pr = ph[1], h = '<img class="ph" src="https://images.unsplash.com/' + ph[0] + "?w=" + (w || 600) + "&h=" + (w || 600) + '&fit=crop&q=70&auto=format" alt="" loading="lazy">';
    if (pr) h += '<span class="print' + (pr[4] ? " on-dark" : "") + '" style="left:' + pr[0] + "%;top:" + pr[1] + "%;width:" + pr[2] + "%;transform:translate(-50%,-50%) rotate(" + pr[3] + 'deg)"><img src="logo-badge-' + (pr[4] ? "white" : "green") + '.png" alt="">' +
      (id === "jersey" ? '<b data-name>' + esc(String(label || "PAMOJA").toUpperCase().slice(0, 14)) + "</b>" : "") + "</span>";
    return h;
  }  var bg = { teal: "#DCEBE0", green: "#DFF2E5", terra: "#F4E1D8", gold: "#FBEFD3", cream: "#EFE6D6", natural: "#EFE6D6", forest: "#DCE6E0", pink: "#FBE4E8", sky: "#E0F0F8" };
  var cname = { teal: "Green", green: "Green", cream: "Cream", terra: "Terracotta", gold: "Marigold", natural: "Natural", pink: "Pink", sky: "Sky blue", forest: "Forest" };

  function card(p) {
    var color = p.colors[0], h = '<article class="card' + (p.kind ? " k-" + p.kind : "") + '" data-id="' + p.id + '">';
    h += '<div class="art" style="--bg:' + bg[color] + '">' + (p.soon ? '<span class="tag artisan">Coming soon</span>' : p.tag ? '<span class="tag">' + p.tag + '</span>' : "") + art(p.id) + '<small class="sample">Sample photo</small></div>';
    h += '<div class="body"><h3>' + p.name + '</h3><p class="desc">' + p.desc + '</p><p class="impact">' + p.impact + "</p>";
    h += '<div class="price" data-price>' + (p.kind === "pledge" ? "Free · your time" : (p.options && p.priced ? "From " : "") + ksh(p.price) + (p.was ? ' <s style="font-size:1rem;color:var(--muted)">' + ksh(p.was) + "</s>" : "")) + "</div>";
    if (p.soon) return h + '<button type="button" class="btn btn-ghost" disabled aria-disabled="true">Coming soon</button></div></article>';
    h += '<div class="opts">';
    if (p.colors.length > 1) h += '<div class="swatches" role="group" aria-label="Colour">' + p.colors.map(function (c, i) {
      return '<button type="button" class="sw" style="background:' + C[c] + '" aria-pressed="' + (i === 0) + '" data-color="' + c + '" aria-label="' + cname[c] + '"></button>';
    }).join("") + "</div>";
    if (p.sizes) h += '<select data-size aria-label="Size"><option value="">Choose size</option>' + p.sizes.map(function (s) { return "<option>" + s + "</option>"; }).join("") + "</select>";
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
  document.addEventListener("input", function (e) {
    var n = e.target.dataset.custom !== undefined && e.target.closest(".card").querySelector("[data-name]");
    if (n) n.textContent = (e.target.value.trim() || "PAMOJA").toUpperCase().slice(0, 14);
  });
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
      return '<li class="line"><div class="mini" style="--bg:' + bg[l.color] + '">' + art(l.id, l.note, 140) + '</div><div><b>' + esc(l.name) + "</b><small>" + esc(detail(l)) + (l.kind === "pledge" ? " · pledge" : " · " + ksh(l.price)) + '</small>' +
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
