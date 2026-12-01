/* ============================================================================
   bend.js: bending reality, for bend.html and the classified version (index.html).
   Every part of the site gets a photo on the table. Open one, press
   "Bend reality", and the photo zooms in until it fills the screen, then the
   page simply is there: the photo is an exact copy of that spot, so the cut
   can't be seen. "Back to the photos" does the same thing in reverse.
   Runs after main.js has built the site.
   ========================================================================== */

(function () {
  "use strict";

  const D = window.LIFE;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const vf = $("#vf"), frame = $("#vfFrame"), photo = $("#vfPhoto"), back = $("#back"), nav = $("#nav");
  const controls = [$(".vf-bar", vf), $("#vfClose")];
  const theme = c => $('meta[name="theme-color"]').setAttribute("content", c);
  const tilts = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4, -2, 2.6, -1];
  // the classified version (index.html) dresses the photos up as case files
  const FILES = document.body.dataset.mode === "classified";
  // the site behind the photos is the reviews (same rule as main.js), so each photo shows its rating
  const REVIEWS = (FILES || document.body.dataset.site === "reviews") && !!D.reviews;
  const tableTheme = FILES ? "#1d2023" : "#d9ecff";
  const fileNo = i => `${D.me.plate}-${String(i + 1).padStart(2, "0")}`;

  if ($("#tableName")) $("#tableName").textContent = D.me.first + ",";

  // the photos: the front page, then every section (or, with the reviews, every review)
  const SECS = REVIEWS ? D.reviews : D.sections;
  const shots = [{ id: "top", label: "the front page", el: $("#top") }]
    .concat(SECS.map(s => ({ id: s.id, label: s.title.toLowerCase(), stars: s.stars, el: document.getElementById(s.id) })));
  const blocks = [$("#top"), ...SECS.map(s => document.getElementById(s.id)), $("#foot")];
  if (FILES && $(".files-note")) $(".files-note").textContent = `${shots.length} files. Open one, then press Bend reality.`;

  // every photo is taken from the real page, so load the real images now (they're shared and cached)
  $$("#reality img[loading]").forEach(img => img.loading = "eager");

  const docTop = el => el.getBoundingClientRect().top + scrollY;
  // where the page has to be scrolled to for a section to sit right under the nav
  const targetY = s => s.id === "top" ? 0 : Math.max(0, Math.round(docTop(s.el) - nav.offsetHeight));
  // the section you're looking at when scrolled to y
  const shotAt = y => { let k = 0; shots.forEach((s, i) => { if (targetY(s) <= y + 2) k = i; }); return k; };

  /* Clips (short looping videos): a photo doesn't move, so in a photo each clip becomes a
     still of the frame it's on, and remembers that moment (data-t). Bending into the page
     starts the real clip from that same frame. */
  const realClips = () => $$("#reality video[data-clip]");
  const pauseClips = () => realClips().forEach(v => v.pause());
  function freezeClips(src, copy) {
    const real = $$("video", src);
    $$("video", copy).forEach((v, k) => {
      const rv = real[k];
      let still;
      if (rv && rv.readyState >= 2 && rv.currentTime > 0) {
        still = document.createElement("canvas");
        still.width = rv.videoWidth;
        still.height = rv.videoHeight;
        still.getContext("2d").drawImage(rv, 0, 0);
        still.dataset.t = rv.currentTime;
      } else {
        still = document.createElement("img");
        still.src = v.poster;
        still.alt = "";
        still.dataset.t = 0;
      }
      still.dataset.clip = v.dataset.clip;
      v.replaceWith(still);
    });
  }
  // move a clip to time t, and wait until that frame is ready (or give up after a moment)
  const seek = (v, t) => new Promise(done => {
    const finish = () => { clearTimeout(timer); done(); };
    const timer = setTimeout(finish, 600);
    v.pause();
    if (v.readyState >= 2 && Math.abs(v.currentTime - t) < .01) return finish();
    v.addEventListener("seeked", finish, { once: true });
    v.currentTime = t;
  });

  /* An exact, live copy of what the screen shows when the page is scrolled to y:
     the page background, the parts of the page in view, and the nav on top. */
  function photograph(box, y, width) {
    const vw = innerWidth, vh = innerHeight, navH = nav.offsetHeight;
    const live = document.createElement("div");
    live.className = "shot-live";
    live.style.width = vw + "px";
    live.style.height = vh + "px";

    const bg = document.createElement("div");
    bg.className = "shot-bg";
    const body = getComputedStyle(document.body);
    bg.style.backgroundColor = body.backgroundColor;
    bg.style.backgroundImage = body.backgroundImage;
    bg.style.height = document.body.scrollHeight + "px";
    bg.style.top = -y + "px";
    live.appendChild(bg);

    // the line the nav uses to decide which section is "current"
    const mid = y + vh * .5;
    let current = "";
    for (const el of blocks) {
      const top = docTop(el), bottom = top + el.offsetHeight;
      if (bottom <= y + navH || top >= y + vh) continue;
      const c = el.cloneNode(true);
      freezeClips(el, c);
      c.classList.add("shot-blk");
      c.style.top = top - y + "px";
      live.appendChild(c);
      if (el.classList.contains("sec") && top <= mid && bottom > mid) current = el.id;
    }
    const n = nav.cloneNode(true);
    n.classList.add("shot-nav");
    n.querySelectorAll(".nav-links a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + current));
    live.appendChild(n);

    for (const c of live.children) {
      c.removeAttribute("id");
      $$("[id]", c).forEach(el => el.removeAttribute("id"));
      $$("[aria-labelledby]", c).forEach(el => el.removeAttribute("aria-labelledby"));
      $$("img[loading]", c).forEach(img => img.loading = "eager");
    }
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
    <li><button class="snap" type="button" data-i="${i}" style="--tilt:${tilts[i % tilts.length]}deg"
      aria-label="${FILES ? `File ${fileNo(i)}, ${s.label}` : `Photo of ${s.label}`}${s.stars ? `, ${s.stars} out of 5 stars` : ""}">
      <span class="snap-no">${fileNo(i)}&nbsp;&nbsp;${s.label}</span>
      <span class="snap-frame"></span><span class="snap-cap">${s.label}</span>
      ${REVIEWS ? `<span class="snap-stars${s.stars ? "" : " none"}" style="--r:${s.stars || 0}" aria-hidden="true">★★★★★</span>` : ""}
      <span class="snap-stamp" aria-hidden="true">Classified</span>
    </button></li>`).join("");
  let fits = [];
  function develop() { fits = $$(".snap-frame", list).map((box, i) => photograph(box, targetY(shots[i]))); }
  develop();
  addEventListener("load", develop);   // again once every photo has its final size
  if ("ResizeObserver" in window) new ResizeObserver(() => fits.forEach(f => f())).observe(list);
  let resizeT;
  addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(develop, 250); });

  /* ---------- the viewer ---------- */
  let cur = 0, curY = null, opener = null, busy = false;
  function viewerWidth() {
    const a = innerWidth / innerHeight;
    const maxW = Math.min(innerWidth * .86, 1100), maxH = innerHeight - 220;
    return Math.round(Math.max(200, Math.min(maxW, maxH * a)));
  }
  function show(i, y = null) {
    cur = (i + shots.length) % shots.length;
    curY = y;
    photograph(frame, y ?? targetY(shots[cur]), viewerWidth());
    $("#vfCaption").textContent = FILES ? `${fileNo(cur)}  ${shots[cur].label}` : shots[cur].label;
  }
  function open(i, from) {
    opener = from || null;
    vf.classList.remove("no-pop");
    vf.hidden = false;
    show(i);
    theme("#0a0e14");
    $("#vfBend").focus({ preventScroll: true });
  }
  function close() {
    vf.hidden = true;
    theme(tableTheme);
    const btn = opener || list.querySelector(`.snap[data-i="${cur}"]`);
    if (btn) btn.focus({ preventScroll: true });
  }
  list.addEventListener("click", e => { const b = e.target.closest(".snap"); if (b) open(+b.dataset.i, b); });
  $("#vfClose").addEventListener("click", () => { if (!busy) close(); });
  $("#vfPrev").addEventListener("click", () => { if (!busy) show(cur - 1); });
  $("#vfNext").addEventListener("click", () => { if (!busy) show(cur + 1); });
  vf.addEventListener("click", e => { if (e.target === vf && !busy) close(); });
  addEventListener("keydown", e => {
    if (vf.hidden || busy) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let x0 = null;
  vf.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  vf.addEventListener("touchend", e => {
    if (x0 === null || busy) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });

  /* ---------- zooming the photo to exactly fill the screen ---------- */
  // where the photo's frame sits, and the transform that makes it cover the screen
  function fullScreen() {
    photo.getAnimations().forEach(a => a.finish());       // the viewer's pop-in, if it's still running
    const rp = photo.getBoundingClientRect(), rf = frame.getBoundingClientRect();
    photo.style.transformOrigin = `${rf.left - rp.left}px ${rf.top - rp.top}px`;
    return `translate(${-rf.left}px, ${-rf.top}px) scale(${innerWidth / rf.width})`;
  }
  const hideControls = on => controls.forEach(c => c.style.visibility = on ? "hidden" : "");

  /* ---------- bending reality: zoom in, then cut ---------- */
  $("#vfBend").addEventListener("click", bend);
  async function bend() {
    if (busy) return;
    busy = true;
    const s = shots[cur], y = curY ?? targetY(s);
    hideControls(true);

    // the real page waits behind everything, scrolled to the spot in the photo
    scrollTo({ top: y, behavior: "instant" });
    const inView = $$("#reality img").filter(img => { const r = img.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    const clips = $$("[data-clip]", frame).map(c => [c, realClips().find(v => v.dataset.clip === c.dataset.clip)]).filter(([, v]) => v);
    const ready = Promise.all(inView.map(img => img.decode().catch(() => {}))
      .concat(clips.map(([c, v]) => seek(v, +c.dataset.t || 0))));

    if (!REDUCED) {
      const zoom = photo.animate([{ transform: "none" }, { transform: fullScreen() }],
        { duration: 850, easing: "cubic-bezier(.6, 0, .2, 1)", fill: "forwards" });
      await zoom.finished.catch(() => {});
    }
    await ready;

    // the cut: all in one frame, so nothing visibly changes
    root.classList.remove("on-table");
    scrollTo({ top: y, behavior: "instant" });
    vf.hidden = true;
    photo.getAnimations().forEach(a => a.cancel());
    photo.style.transformOrigin = "";
    hideControls(false);
    theme(y < 400 ? "#d9ecff" : "#fffaf3");
    history.replaceState(null, "", "#" + s.id);
    const h = s.el.querySelector("h1, h2");
    if (h && curY === null) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    back.classList.add("late");
    back.hidden = false;
    root.classList.add("landed");
    $$("#reality .live:not(.held) video").forEach(v => v.play().catch(() => {}));
    busy = false;
  }
  // hover effects come back as soon as you actually move or scroll
  const wake = () => root.classList.remove("landed");
  ["pointermove", "wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, wake, { passive: true }));

  /* ---------- back to the photos: cut to a photo of the screen, then zoom out ---------- */
  function toTable() {
    if (busy) return;
    busy = true;
    const y = Math.round(scrollY);
    // the photo is taken while the page is still showing, so it's an exact copy of the screen
    vf.classList.add("no-pop");
    vf.hidden = false;
    show(shotAt(y), y);
    pauseClips();
    hideControls(true);
    back.hidden = true;
    back.classList.remove("late");
    root.classList.add("on-table");
    theme("#0a0e14");
    history.replaceState(null, "", location.pathname);
    const btn = list.querySelector(`.snap[data-i="${cur}"]`);
    if (btn) btn.scrollIntoView({ block: "center" });
    opener = btn;

    const done = () => { photo.style.transformOrigin = ""; hideControls(false); $("#vfBend").focus({ preventScroll: true }); busy = false; };
    if (REDUCED) return done();
    photo.animate([{ transform: fullScreen() }, { transform: "none" }],
      { duration: 750, easing: "cubic-bezier(.4, 0, .2, 1)" }).finished.then(done, done);
  }
  back.addEventListener("click", toTable);

  // the footer's "log out" button goes back to the photos in this version
  const out = $("#logout");
  if (out) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = FILES ? "back to the files" : "back to the photos";
    b.addEventListener("click", toTable);
    // the files version keeps "log out" next to it, so the whole intro can be replayed
    if (FILES) { out.textContent = "log out"; out.before(b, " · "); } else out.replaceWith(b);
  }

  // the clips don't play behind the table
  if (root.classList.contains("on-table")) pauseClips();

  // a link straight to a section skips the table
  if (!root.classList.contains("on-table")) {
    cur = Math.max(0, shots.findIndex(s => "#" + s.id === location.hash));
    back.hidden = false;
    theme("#fffaf3");
  }
})();
