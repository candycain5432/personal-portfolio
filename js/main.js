/* ============================================================================
   main.js: shared helpers, the bar that re-dresses itself per section,
   the sections menu and the photo viewer. Each section's own code lives in
   js/worlds/ and registers itself with W.world(id, build).
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // curly quotes and apostrophes, then escape
  const smart = s => String(s ?? "")
    .replace(/(^|[\s(\[{"“])'/g, "$1‘").replace(/'/g, "’")
    .replace(/(^|[\s(\[{‘])"/g, "$1“").replace(/"/g, "”");
  const t = s => esc(smart(s));
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const soon = (item, label = "filling this in soon") => item && item.soon ? `<span class="soon">${esc(label)}</span>` : "";

  // a little seeded random so generated art looks the same every visit
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };

  const builders = [];
  const W = window.W = {
    REDUCED, $, $$, esc, smart, t, pad, soon, rng, hash,
    world(id, build) { builders.push([id, build]); },
    // run fn once when el scrolls into view (used for "light up" moments)
    onView(el, fn, opts = { threshold: .25 }) {
      if (!("IntersectionObserver" in window)) return fn();
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), opts);
      io.observe(el);
    },
    // a section can change what the bar says while you're in it
    setLabel(id, text) { overrides[id] = text; if (id === currentId) setLabel(text); },
  };

  let currentId = "front";
  const bar = $("#bar"), label = $("#barLabel");
  const overrides = {};
  function setLabel(text) {
    if (label.textContent === text) return;
    label.textContent = text;
    label.classList.remove("swap"); void label.offsetWidth; label.classList.add("swap");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const D = window.LIFE;
    for (const [id, build] of builders) {
      const el = document.getElementById(id);
      if (!el) continue;
      try { build(el, D); } catch (err) { console.error(id, err); }
    }

    const worlds = $$(".world");

    /* ---- the bar: whichever section covers the bar's line is "current" ---- */
    let ticking = false;
    function update() {
      ticking = false;
      const line = bar.offsetHeight + 1;
      let cur = worlds[0];
      for (const w of worlds) { if (w.getBoundingClientRect().top <= line) cur = w; else break; }
      // the last section is short, so count it once you've hit the bottom
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = worlds[worlds.length - 1];
      if (cur.id !== currentId || !bar.dataset.w) {
        currentId = cur.id;
        bar.dataset.w = cur.id;
        document.documentElement.dataset.w = cur.id;
        setLabel(overrides[cur.id] || cur.dataset.label || "");
        const tc = getComputedStyle(bar).getPropertyValue("--bar-bg").trim();
        if (tc) $('meta[name="theme-color"]').setAttribute("content", tc);
      }
    }
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();

    /* ---- sections menu ---- */
    const rooms = $("#rooms"), grid = $("#roomsGrid"), opener = $("#roomsOpen");
    grid.innerHTML = worlds.map((w, i) =>
      `<a class="sw" data-w="${w.id}" href="#${w.id}" style="--i:${i}"><small>${pad(i + 1)}</small><strong>${esc(w.dataset.name || w.id)}</strong></a>`).join("");
    opener.addEventListener("click", () => {
      $$(".sw", grid).forEach(a => a.toggleAttribute("aria-current", a.dataset.w === currentId));
      rooms.showModal();
      ($(".sw[aria-current]", grid) || $(".sw", grid)).focus({ preventScroll: true });
    });
    rooms.addEventListener("click", e => {
      if (e.target === rooms || e.target.closest("[data-close]")) return rooms.close();
      const a = e.target.closest(".sw");
      if (a) {
        e.preventDefault(); rooms.close();
        document.getElementById(a.dataset.w).scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
        history.replaceState(null, "", "#" + a.dataset.w);
      }
    });

    /* ---- photo viewer: any [data-zoom] opens its full-size photo ---- */
    const viewer = $("#viewer"), vimg = $("#viewerImg");
    document.addEventListener("click", e => {
      const z = e.target.closest("[data-zoom]");
      if (!z) return;
      e.preventDefault();
      vimg.src = z.dataset.zoom; vimg.alt = z.getAttribute("aria-label") || z.querySelector("img")?.alt || "";
      viewer.showModal();
    });
    viewer.addEventListener("click", () => viewer.close());
  });
})();
