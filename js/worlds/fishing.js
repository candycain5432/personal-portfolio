/* 6. Fishing: a lake at dawn, a waterproof catch log, a tackle box, a tape measure */
W.world("fishing", (root, D) => {
  const { t, esc, soon } = W;
  const F = D.fishing;

  const LURES = {
    worm: `<path d="M8 40 C 20 20, 30 60, 44 40 S 64 22, 76 40 S 92 56, 96 44" fill="none" stroke="#7b3fa0" stroke-width="7" stroke-linecap="round"/><path d="M8 40 C 20 20, 30 60, 44 40" fill="none" stroke="#b07ad0" stroke-width="2" stroke-linecap="round"/>`,
    crank: `<ellipse cx="52" cy="40" rx="30" ry="15" fill="#e65c2b"/><ellipse cx="52" cy="36" rx="26" ry="8" fill="#f7c948"/><circle cx="74" cy="36" r="4" fill="#fff"/><circle cx="75" cy="36" r="2" fill="#111"/><path d="M82 44 L98 52 L84 50Z" fill="#cfd6dc"/><path d="M40 55 v8 m-4 0 a4 4 0 0 0 8 0 M62 55 v8 m-4 0 a4 4 0 0 0 8 0" stroke="#666" stroke-width="2" fill="none"/>`,
    spinner: `<path d="M6 40 H70" stroke="#999" stroke-width="2"/><ellipse cx="30" cy="30" rx="12" ry="7" fill="#d8dde2" stroke="#9aa3ab" transform="rotate(-25 30 30)"/><circle cx="62" cy="40" r="7" fill="#2f7d3a"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M66 40 Q 82 ${28 + k * 5} 96 ${26 + k * 6}" stroke="${k % 2 ? "#f7c948" : "#2f7d3a"}" stroke-width="2.5" fill="none"/>`).join("")}`,
    popper: `<path d="M22 28 H72 Q86 40 72 52 H22 Q14 40 22 28Z" fill="#fff" stroke="#c0392b" stroke-width="3"/><path d="M22 28 Q30 40 22 52" fill="#c0392b"/><circle cx="34" cy="37" r="3" fill="#111"/><path d="M72 30 L94 22 M72 50 L94 58" stroke="#c0392b" stroke-width="3"/>`,
    spoon: `<defs><linearGradient id="spoonG" x1="0" x2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#a7b0b8"/><stop offset="1" stop-color="#e9ecef"/></linearGradient></defs><path d="M14 40 Q34 18 74 30 Q92 40 74 50 Q34 62 14 40Z" fill="url(#spoonG)" stroke="#7d8790" stroke-width="1.5"/><path d="M30 38 l8 -4 l8 6 l8 -5" stroke="#c0392b" stroke-width="3" fill="none"/>`,
    jig: `<circle cx="26" cy="40" r="11" fill="#111"/><circle cx="22" cy="37" r="3" fill="#f7c948"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M34 40 Q 64 ${30 + k * 3} 96 ${24 + k * 5}" stroke="${["#2b2b2b", "#e65c2b", "#2b2b2b", "#7b3fa0"][k % 4]}" stroke-width="3" fill="none"/>`).join("")}`,
  };
  const lure = l => `<svg viewBox="0 0 104 80" aria-hidden="true">${LURES[l.kind] || LURES.jig}</svg>`;

  const B = F.biggest, MAX = 30;
  const len = B.inches || 0;
  const ticks = Array.from({ length: MAX + 1 }, (_, i) => `<span style="left:${(i / MAX * 100).toFixed(3)}%"${i % 6 === 0 ? ' class="big"' : ""}>${i % 2 === 0 ? i : ""}</span>`).join("");

  root.innerHTML = `
  <div class="sun" aria-hidden="true"></div>
  <div class="inner">
    <header class="lake-head">
      <h2 id="fishing-h">Gone fishing</h2>
      <p>Early mornings, a cooler, and a line in the water.</p>
    </header>

    <div class="lake-grid">
      <div class="logbook">
        <p class="log-cover">Catch Log <small>all-weather · ${esc(D.me.first)}</small></p>
        <table class="log">
          <thead><tr><th>Date</th><th>Spot</th><th>Fish</th><th>Bait</th></tr></thead>
          <tbody>${F.log.map(e => `<tr><td>${esc(e.date) || "—"}</td><td>${t(e.spot) || "—"}</td><td>${t(e.species) || "—"}</td><td>${t(e.bait) || "—"}</td></tr>${e.note ? `<tr class="log-note"><td colspan="4">${t(e.note)} ${soon(e)}</td></tr>` : ""}`).join("")}</tbody>
        </table>
      </div>

      <div class="tackle open">
        <button class="tackle-lid" type="button" aria-expanded="true"><span>Tackle box</span><small>tap to close</small></button>
        <div class="tackle-tray">
          ${F.lures.map((l, i) => `<button class="lure" type="button" data-i="${i}" aria-label="${esc(l.name)}">${lure(l)}</button>`).join("")}
        </div>
        <div class="lure-card" aria-live="polite"><p>Pick a lure.</p></div>
      </div>
    </div>

    <figure class="tape">
      <figcaption><b>The biggest one</b> ${len ? `${t(B.species)} · ${len}"` : `${t(B.species)} · measurement pending`} ${soon(B)}</figcaption>
      <div class="tape-wrap">
        <svg class="fish" viewBox="0 0 200 80" preserveAspectRatio="none" style="width:${((len || 18) / MAX * 100).toFixed(2)}%" aria-hidden="true">
          <path d="M8 40 Q60 2 130 22 Q160 30 172 40 L198 18 L190 40 L198 62 L172 40 Q160 52 130 58 Q60 78 8 40Z" fill="#3e6b3a"/>
          <path d="M8 40 Q60 30 172 40 Q60 50 8 40Z" fill="#9cbf6a" opacity=".7"/>
          <circle cx="30" cy="36" r="4" fill="#fff"/><circle cx="31" cy="36" r="2" fill="#111"/>
          ${len ? "" : `<text x="96" y="47" text-anchor="middle" font-size="26" fill="#fff" font-family="Caveat">? ? ?</text>`}
        </svg>
        <div class="tape-rule" aria-hidden="true">${ticks}</div>
      </div>
    </figure>
  </div>
  <svg class="wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C 150 0, 300 60, 450 30 S 750 0, 900 30 S 1100 60, 1200 26 V60 H0Z" fill="#c9b98f"/></svg>`;

  const box = W.$(".tackle", root), lid = W.$(".tackle-lid", root), card = W.$(".lure-card", root);
  lid.addEventListener("click", () => {
    const open = !box.classList.contains("open");
    box.classList.toggle("open", open); lid.setAttribute("aria-expanded", open);
    W.$("small", lid).textContent = open ? "tap to close" : "tap to open";
  });
  W.$$(".lure", root).forEach(b => b.addEventListener("click", () => {
    const l = F.lures[+b.dataset.i];
    W.$$(".lure", root).forEach(x => x.classList.toggle("on", x === b));
    card.innerHTML = `<p class="lc-name">${t(l.name)}</p>${l.note ? `<p>${t(l.note)}</p>` : ""}${soon(l)}`;
  }));
});
