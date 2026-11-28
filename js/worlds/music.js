/* 3. Music: a record store crate you flip through, and a turntable */
W.world("music", (root, D) => {
  const { t, esc, pad, soon } = W;
  const recs = D.music.records;
  let sel = 0, playing = !W.REDUCED, inView = false;

  // generated sleeve art: a few simple layouts so every sleeve looks different
  const art = (r, i) => {
    const [a, b] = r.colors;
    const v = i % 5;
    const shapes = [
      `<circle cx="50" cy="56" r="30" fill="${b}"/><circle cx="50" cy="56" r="12" fill="${a}"/>`,
      `${[0, 1, 2, 3, 4, 5].map(k => `<rect x="0" y="${18 + k * 13}" width="100" height="6" fill="${b}" opacity="${1 - k * .14}"/>`).join("")}`,
      `<path d="M0 100 L50 30 L100 100Z" fill="${b}"/><path d="M20 100 L62 52 L100 92 L100 100Z" fill="${a}" opacity=".6"/>`,
      `${[0, 1, 2].map(k => `<circle cx="${30 + k * 20}" cy="${40 + k * 14}" r="${26 - k * 6}" fill="none" stroke="${b}" stroke-width="5"/>`).join("")}`,
      `<rect x="14" y="20" width="72" height="72" fill="${b}" transform="rotate(12 50 56)"/><rect x="30" y="36" width="40" height="40" fill="${a}" transform="rotate(12 50 56)"/>`,
    ][v];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${a}"/>${shapes}</svg>`;
  };

  root.innerHTML = `
  <div class="inner">
    <header class="rec-sign">
      <p class="rec-open" aria-hidden="true">Open</p>
      <h2 id="music-h">The Record Bin</h2>
      <p class="rec-sub">Used, new, and on repeat · Staff picks by ${t(D.me.first)}</p>
    </header>

    <div class="rec-floor">
      <div class="crate" tabindex="0" role="listbox" aria-label="Records. Use the arrow keys to flip through." aria-activedescendant="rec-0">
        <div class="crate-stack">
          ${recs.map((r, i) => `
            <div class="sleeve" id="rec-${i}" role="option" aria-selected="${i === 0}" data-i="${i}" aria-label="${esc(r.album)} by ${esc(r.artist)}">
              ${art(r, i)}
              <p class="sleeve-text"><b>${t(r.album)}</b><span>${t(r.artist)}</span></p>
            </div>`).join("")}
        </div>
        <div class="crate-front" aria-hidden="true"><span>Staff picks</span></div>
      </div>
      <div class="crate-ctrl">
        <button type="button" class="rec-btn" data-step="-1" aria-label="Previous record">◀</button>
        <p class="crate-count" aria-live="polite"><span id="recNo">01</span> / ${pad(recs.length)}</p>
        <button type="button" class="rec-btn" data-step="1" aria-label="Next record">▶</button>
      </div>

      <div class="rec-deck">
        <div class="tt">
          <div class="platter"><div class="vinyl"><div class="vinyl-label"><span></span></div></div></div>
          <div class="tonearm" aria-hidden="true"><i></i></div>
          <button type="button" class="tt-play" aria-pressed="${playing}">Start / Stop</button>
          <p class="tt-speed" aria-hidden="true"><b>33</b> 45</p>
        </div>
        <div class="pick">
          <p class="pick-tag">Staff pick</p>
          <p class="pick-album"></p>
          <p class="pick-artist"></p>
          <p class="pick-note"></p>
          <p class="pick-soon"></p>
        </div>
      </div>
    </div>
  </div>
  <div class="shelf" aria-hidden="true"></div>`;

  const crate = W.$(".crate", root), sleeves = W.$$(".sleeve", root);
  const vinyl = W.$(".vinyl", root), labelSpan = W.$(".vinyl-label span", root), tt = W.$(".tt", root);
  const playBtn = W.$(".tt-play", root);

  function show(i) {
    sel = (i + recs.length) % recs.length;
    const r = recs[sel];
    sleeves.forEach((s, k) => {
      let d = k - sel;
      s.style.setProperty("--d", d);
      s.style.setProperty("--ad", Math.abs(d));
      s.style.zIndex = 50 - Math.abs(d);
      s.classList.toggle("on", d === 0);
      s.setAttribute("aria-selected", d === 0);
    });
    crate.setAttribute("aria-activedescendant", "rec-" + sel);
    W.$("#recNo", root).textContent = pad(sel + 1);
    vinyl.style.setProperty("--la", r.colors[0]); vinyl.style.setProperty("--lb", r.colors[1]);
    labelSpan.textContent = r.album;
    W.$(".pick-album", root).innerHTML = t(r.album) + (r.year ? ` <small>(${esc(r.year)})</small>` : "");
    W.$(".pick-artist", root).innerHTML = t(r.artist);
    W.$(".pick-note", root).innerHTML = t(r.note);
    W.$(".pick-soon", root).innerHTML = soon(r);
    tt.classList.remove("drop"); void tt.offsetWidth; tt.classList.add("drop");
    W.setLabel("music", `Now playing: ${r.album}`);
  }
  function spin() { tt.classList.toggle("playing", playing && inView); playBtn.setAttribute("aria-pressed", playing); }

  W.$$(".rec-btn", root).forEach(b => b.addEventListener("click", () => show(sel + +b.dataset.step)));
  sleeves.forEach(s => s.addEventListener("click", () => { if (!dragged) show(+s.dataset.i); }));
  crate.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); show(sel + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); show(sel - 1); }
  });
  playBtn.addEventListener("click", () => { playing = !playing; spin(); });

  // swipe / drag across the crate to flip
  let x0 = null, dragged = false;
  crate.addEventListener("pointerdown", e => { x0 = e.clientX; dragged = false; });
  crate.addEventListener("pointermove", e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 44) { show(sel + (dx < 0 ? 1 : -1)); x0 = e.clientX; dragged = true; }
  });
  addEventListener("pointerup", () => { x0 = null; setTimeout(() => dragged = false, 0); });

  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting; spin();
  }, { threshold: .2 }).observe(root);
  show(0);
});
