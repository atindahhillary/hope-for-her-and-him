// Shared page behaviour: header, menu, cart count, scroll reveals, lazy videos.
(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;

  // Transparent header over the hero turns solid once you scroll.
  var top = document.querySelector(".home .top");
  if (top) {
    var onScroll = function () { top.classList.toggle("solid", scrollY > 40); };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
  }

  // Shop cart count in the header.
  var n = 0;
  try { (JSON.parse(localStorage.getItem("hfh-cart")) || []).forEach(function (l) { n += l.qty; }); } catch (e) {}
  document.querySelectorAll(".fab-cart [data-count]").forEach(function (c) { c.textContent = n || ""; });

  // Menu ships open so desktop shows links without JS; collapse it on phones and after a tap.
  var menu = document.querySelector(".menu");
  if (menu) {
    var phone = matchMedia("(max-width:900px)");
    if (phone.matches) menu.open = false;
    menu.addEventListener("click", function (e) { if (phone.matches && e.target.closest("a")) menu.open = false; });
  }

  // Videos load only when needed; skipped for reduced motion or data-saver (photos still show).
  function start(v) {
    if (calm || saveData || v.src) return;
    v.src = v.dataset.src;
    v.addEventListener("playing", function () { v.classList.add("on"); }, { once: true });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  var hero = document.querySelector(".hero-video");
  if (hero) addEventListener("load", function () { start(hero); });

  // Living hero: background drifts slowly on its own, and leans toward the mouse, finger or phone tilt; scroll adds depth.
  var stage = document.querySelector(".hero");
  if (stage && !calm) {
    var tx = 0, ty = 0, x = 0, y = 0, clamp = function (v) { return Math.max(-1, Math.min(1, v)); };
    var aim = function (nx, ny) { tx = clamp(nx); ty = clamp(ny); };
    stage.addEventListener("pointermove", function (e) { var r = stage.getBoundingClientRect(); aim((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); }, { passive: true });
    stage.addEventListener("pointerleave", function () { aim(0, 0); });
    addEventListener("deviceorientation", function (e) { if (e.gamma != null) aim(e.gamma / 25, (e.beta - 45) / 25); });
    // iPhones only share tilt after a tap and a yes.
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function")
      stage.addEventListener("touchend", function () { DeviceOrientationEvent.requestPermission().catch(function () {}); }, { once: true });
    var tick = function (now) {
      var sy = scrollY, h = innerHeight;
      if (sy < h * 1.2) {
        var t = now / 1000, ax = Math.sin(t * 0.13) * 0.4, ay = Math.cos(t * 0.1) * 0.35;
        x += (tx - x) * 0.05; y += (ty - y) * 0.05;
        var s = stage.style, px = x + ax, py = y + ay;
        s.setProperty("--bx", (-px * 22).toFixed(1) + "px");
        s.setProperty("--by", (-py * 16 + sy * 0.35).toFixed(1) + "px");
        s.setProperty("--bs", (1 + Math.min(sy / h, 1) * 0.08).toFixed(3));
        s.setProperty("--ox", (px * 34).toFixed(1) + "px"); s.setProperty("--oy", (py * 26).toFixed(1) + "px");
        s.setProperty("--cx", (-x * 8).toFixed(1) + "px"); s.setProperty("--cy", (-y * 6 - sy * 0.12).toFixed(1) + "px");
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  var vo = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src) start(v); else v.play().catch(function () {}); }
      else if (v.src) v.pause();
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".moment video").forEach(function (v) { vo.observe(v); });
})();
