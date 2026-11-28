/* 5. Shows: a 90s cable channel guide with a TV you tune */
W.world("shows", (root, D) => {
  const { t, esc, rng, soon } = W;
  const L = D.shows.listings;
  const CH = L.map((_, i) => String(3 + i * 4));
  const r = rng(52);
  const spans = L.map(() => 1 + Math.floor(r() * 3));   // how many half-hour slots each show fills
  let sel = 0;

  // the next four half-hour slots from now
  const now = new Date(); now.setMinutes(now.getMinutes() < 30 ? 0 : 30, 0, 0);
  const slots = [0, 1, 2, 3].map(k => new Date(now.getTime() + k * 30 * 60000).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
  const stars = n => "★".repeat(n) + "☆".repeat(5 - n);

  root.innerHTML = `
  <div class="inner">
    <div class="guide-top">
      <div class="tv">
        <div class="tv-screen">
          <div class="tv-show"><p class="tv-genre"></p><p class="tv-title"></p></div>
          <canvas class="tv-static" width="160" height="120" aria-hidden="true"></canvas>
          <p class="tv-osd" aria-hidden="true"></p>
        </div>
        <div class="tv-side" aria-hidden="true"><i class="knob"></i><i class="knob sm"></i><span class="grille"></span></div>
      </div>
      <div class="guide-info">
        <p class="guide-logo"><span>What's</span> On</p>
        <h2 id="shows-h">Tonight on William's TV</h2>
        <p class="guide-clock"></p>
        <div class="guide-pick" aria-live="polite"></div>
      </div>
    </div>

    <div class="ticker" aria-hidden="true"><div class="ticker-run">${[...L, ...L].map((s, i) => `<span>CH ${CH[i % L.length]} · ${t(s.title)} · ${esc(s.genre)}</span>`).join("")}</div></div>

    <div class="listings" role="listbox" tabindex="0" aria-label="Shows. Use the arrow keys to change the channel." aria-activedescendant="show-0">
      <div class="lrow lhead" aria-hidden="true"><span class="lch">Tonight</span>${slots.map(s => `<span>${esc(s)}</span>`).join("")}</div>
      ${L.map((s, i) => `
        <div class="lrow" id="show-${i}" role="option" aria-selected="${i === 0}" data-i="${i}">
          <span class="lch"><b>${CH[i]}</b>WCN</span>
          <span class="lshow" style="grid-column: span ${spans[i]}"><b>${t(s.title)}</b> ${esc(s.genre)} ${soon(s, "soon")}</span>
          ${Array.from({ length: 4 - spans[i] }, () => `<span class="lfill">Infomercial</span>`).join("")}
        </div>`).join("")}
    </div>
  </div>
  <div class="bars" aria-hidden="true"></div>`;

  const rows = W.$$(".lrow[data-i]", root), list = W.$(".listings", root);
  const scr = W.$(".tv-screen", root), cvs = W.$(".tv-static", root), ctx = cvs.getContext("2d");
  let staticTimer = null;

  function noise(ms) {
    if (W.REDUCED) return;
    cancelAnimationFrame(staticTimer);
    const end = performance.now() + ms, img = ctx.createImageData(cvs.width, cvs.height);
    scr.classList.add("tuning");
    (function frame(now) {
      for (let k = 0; k < img.data.length; k += 4) { const v = Math.random() * 255; img.data[k] = img.data[k + 1] = img.data[k + 2] = v; img.data[k + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      if (now < end) staticTimer = requestAnimationFrame(frame); else scr.classList.remove("tuning");
    })(performance.now());
  }

  function tune(i, quiet) {
    sel = (i + L.length) % L.length;
    const s = L[sel];
    rows.forEach((row, k) => { row.classList.toggle("on", k === sel); row.setAttribute("aria-selected", k === sel); });
    list.setAttribute("aria-activedescendant", "show-" + sel);
    scr.style.setProperty("--a", s.colors[0]); scr.style.setProperty("--b", s.colors[1]);
    W.$(".tv-title", root).innerHTML = t(s.title);
    W.$(".tv-genre", root).textContent = s.genre;
    W.$(".tv-osd", root).textContent = "CH " + CH[sel];
    W.$(".guide-pick", root).innerHTML = `<p class="gp-stars" aria-label="${s.stars} out of 5">${stars(s.stars)}</p><p class="gp-note">${t(s.note)}</p>${soon(s)}`;
    W.setLabel("shows", `Ch ${CH[sel]} · ${s.title}`);
    if (!quiet) noise(320);
  }

  rows.forEach(row => row.addEventListener("click", () => tune(+row.dataset.i)));
  list.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); tune(sel + 1); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); tune(sel - 1); }
  });

  const clock = W.$(".guide-clock", root);
  const tick = () => { clock.textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); };
  tick(); setInterval(tick, 30000);
  tune(0, true);
  W.onView(scr, () => noise(600));
});
