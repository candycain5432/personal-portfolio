/* ============================================================================
   bend.js: the "bend reality" version (bend.html).
   Every part of the site gets a photo on the table. Open one, press
   "Bend reality", and the photo grows until it IS the site, scrolled to that spot.
   Runs after main.js has built the site.
   ========================================================================== */

(function () {
  "use strict";

  const D = window.LIFE;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const table = $("#table"), vf = $("#vf"), frame = $("#vfFrame"), photo = $("#vfPhoto"), back = $("#back"), nav = $("#nav");
  const theme = c => $('meta[name="theme-color"]').setAttribute("content", c);
  const tilts = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4, -2, 2.6, -1];

  $("#tableName").textContent = D.me.first + ",";

  // the photos: the front page, then every section
  const shots = [{ id: "top", label: "the front page", el: $("#top") }]
    .concat(D.sections.map(s => ({ id: s.id, label: s.title.toLowerCase(), el: document.getElementById(s.id) })));

  // where the real page has to be scrolled to so it matches the photo exactly
  const targetY = s => s.id === "top" ? 0 : Math.max(0, s.el.getBoundingClientRect().top + scrollY - nav.offsetHeight);

  // a live, shrunken copy of the nav and one part of the page, the size of the screen
  function shoot(box, s, width) {
    const vw = innerWidth, vh = innerHeight;
    const live = document.createElement("div");
    live.className = "shot-live";
    live.style.width = vw + "px";
    live.style.height = vh + "px";
    live.style.background = s.id === "top" ? "linear-gradient(180deg, #d9ecff, #eef6ff)" : "#fffaf3";
    const n = nav.cloneNode(true), part = s.el.cloneNode(true);
    for (const c of [n, part]) {
      c.removeAttribute("id");
      $$("[id]", c).forEach(el => el.removeAttribute("id"));
      $$("[aria-labelledby]", c).forEach(el => el.removeAttribute("aria-labelledby"));
      $$("img[loading]", c).forEach(img => img.loading = "eager");
    }
    n.querySelectorAll("a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + s.id));
    live.append(n, part);
    live.inert = true;
    live.setAttribute("aria-hidden", "true");
    box.classList.add("shot");
    box.style.width = width ? width + "px" : "";
    box.style.aspectRatio = `${vw} / ${vh}`;
    box.replaceChildren(live);
    const fit = () => { live.style.transform = `scale(${(box.clientWidth || width) / vw})`; };
    fit();
    return fit;
  }

  /* ---------- the table ---------- */
  const list = $("#snaps");
  list.innerHTML = shots.map((s, i) => `
    <li><button class="snap" type="button" data-i="${i}" style="--tilt:${tilts[i % tilts.length]}deg" aria-label="Photo of ${s.label}">
      <span class="snap-frame"></span><span class="snap-cap">${s.label}</span>
    </button></li>`).join("");
  let fits = [];
  function develop() { fits = $$(".snap-frame", list).map((box, i) => shoot(box, shots[i])); }
  develop();
  if ("ResizeObserver" in window) new ResizeObserver(() => fits.forEach(f => f())).observe(list);
  let resizeT;
  addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(develop, 250); });

  /* ---------- the viewer ---------- */
  let cur = 0, opener = null;
  function show(i) {
    cur = (i + shots.length) % shots.length;
    const a = innerWidth / innerHeight;
    const maxW = Math.min(innerWidth * .86, 1100), maxH = innerHeight - 220;
    const w = Math.max(200, Math.min(maxW, maxH * a));
    shoot(frame, shots[cur], Math.round(w));
    $("#vfCaption").textContent = shots[cur].label;
  }
  function open(i, from) {
    opener = from || null;
    vf.hidden = false;
    show(i);
    theme("#0a0e14");
    $("#vfBend").focus({ preventScroll: true });
  }
  function close() {
    vf.hidden = true;
    theme("#d9ecff");
    if (opener) opener.focus({ preventScroll: true });
  }
  list.addEventListener("click", e => { const b = e.target.closest(".snap"); if (b) open(+b.dataset.i, b); });
  $("#vfClose").addEventListener("click", close);
  $("#vfPrev").addEventListener("click", () => show(cur - 1));
  $("#vfNext").addEventListener("click", () => show(cur + 1));
  vf.addEventListener("click", e => { if (e.target === vf) close(); });
  addEventListener("keydown", e => {
    if (vf.hidden || bending) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let x0 = null;
  vf.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  vf.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });

  /* ---------- bending reality ---------- */
  let bending = false;
  $("#vfBend").addEventListener("click", bend);

  async function bend() {
    if (bending) return;
    bending = true;
    const s = shots[cur];
    const r = frame.getBoundingClientRect();
    const S = innerWidth / r.width;

    // line the real page up behind everything, so the photo lands exactly on it
    scrollTo({ top: targetY(s), behavior: "instant" });

    if (REDUCED) return arrive(null);

    // the photo leaves the viewer and becomes a "flyer" we can grow
    const flyer = document.createElement("div");
    flyer.className = "flyer";
    Object.assign(flyer.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    shoot(flyer, s, r.width);
    document.body.appendChild(flyer);
    photo.style.visibility = "hidden";
    $(".vf-bar", vf).style.visibility = "hidden";
    $("#vfClose").style.visibility = "hidden";

    const tf = (x, y, sc, rot, bend) => `translate(${x}px, ${y}px) scale(${sc}) rotate(${rot}deg) perspective(1200px) rotateX(${bend}deg)`;
    const grow = flyer.animate([
      { transform: tf(0, 0, 1, -1, 0), boxShadow: "0 0 0 2px #fff, 0 0 60px 10px rgba(255,255,255,.55)" },
      { transform: tf(-r.left * .08, -r.top * .08, 1.08, 1.5, -6), offset: .25 },
      { transform: tf(-r.left * .55, -r.top * .55, 1 + (S - 1) * .5, -2, 9), offset: .6 },
      { transform: tf(-r.left, -r.top, S, 0, 0), boxShadow: "0 0 0 0 #fff, 0 0 0 0 rgba(255,255,255,0)" },
    ], { duration: 1300, easing: "cubic-bezier(.65, 0, .25, 1)", fill: "forwards" });

    // the rest of the world folds away around the photo
    vf.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 300, fill: "forwards" });
    table.animate([
      { transform: "none", filter: "none", opacity: 1 },
      { transform: "perspective(700px) rotateX(18deg) scale(1.25)", filter: "blur(2px)", opacity: .9, offset: .4 },
      { transform: "perspective(700px) rotateX(55deg) scale(2.2)", filter: "blur(10px)", opacity: 0 },
    ], { duration: 1200, easing: "cubic-bezier(.6, 0, .4, 1)", fill: "forwards" });

    await grow.finished.catch(() => {});
    arrive(flyer);
  }

  function arrive(flyer) {
    const s = shots[cur];
    root.classList.remove("on-table");
    scrollTo({ top: targetY(s), behavior: "instant" });
    vf.hidden = true;
    photo.style.visibility = ""; $(".vf-bar", vf).style.visibility = ""; $("#vfClose").style.visibility = "";
    vf.getAnimations().forEach(a => a.cancel());
    table.getAnimations().forEach(a => a.cancel());
    back.hidden = false;
    theme(s.id === "top" ? "#d9ecff" : "#fffaf3");
    history.replaceState(null, "", "#" + s.id);
    if (flyer) {
      const flash = document.createElement("div");
      flash.className = "flash";
      document.body.appendChild(flash);
      flash.animate([{ opacity: .8 }, { opacity: 0 }], { duration: 500, easing: "ease-out" }).finished.then(() => flash.remove());
      flyer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" }).finished.then(() => flyer.remove());
    }
    const h = s.el.querySelector("h1, h2");
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    bending = false;
  }

  /* ---------- back to the table ---------- */
  function toTable() {
    root.classList.add("on-table");
    back.hidden = true;
    theme("#d9ecff");
    history.replaceState(null, "", location.pathname);
    if (!REDUCED) {
      table.animate([
        { transform: "perspective(700px) rotateX(-30deg) scale(1.8)", filter: "blur(10px)", opacity: 0 },
        { transform: "none", filter: "none", opacity: 1 },
      ], { duration: 800, easing: "cubic-bezier(.2, .7, .2, 1)" });
    }
    const btn = list.querySelector(`.snap[data-i="${cur}"]`);
    if (btn) { btn.scrollIntoView({ block: "center" }); btn.focus({ preventScroll: true }); }
  }
  back.addEventListener("click", toTable);

  // the footer's "log out" button goes back to the photos in this version
  const out = $("#logout");
  if (out) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "back to the photos";
    b.addEventListener("click", toTable);
    out.replaceWith(b);
  }

  // a link straight to a section skips the table
  if (!root.classList.contains("on-table")) {
    const i = shots.findIndex(s => "#" + s.id === location.hash);
    cur = Math.max(0, i);
    back.hidden = false;
    theme("#fffaf3");
  }
})();
