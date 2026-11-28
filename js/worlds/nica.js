/* 2. NICA racing: a race-day poster with a number plate for every race */
W.world("nica", (root, D) => {
  const { t, esc, rng, hash } = W;
  const N = D.nica, R = N.races;
  const miles = R.reduce((a, r) => a + r.mi, 0);
  const feet = R.reduce((a, r) => a + r.ft, 0);
  const top = Math.max(...R.map(r => r.top));
  const best = R.filter(r => r.start && r.place).map(r => r.start - r.place).sort((a, b) => b - a)[0];
  const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const ord = n => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

  const plate = (r, i) => `
    <li class="plate${r.champs ? " champs" : ""}" style="--i:${i};--tilt:${[-2.5, 1.8, -1.2, 2.4, -1.6][i % 5]}deg">
      <div class="plate-card">
        <p class="plate-race">${r.champs ? "Championship" : `Race ${i + 1}`}<b>${t(r.champs ? r.where.split(",")[0] : r.name)}</b></p>
        <p class="plate-no">${esc(D.me.plate)}</p>
        <p class="plate-meta">${esc(fmtDate(r.date))} · ${t(r.where)}</p>
        <dl class="plate-stats">
          <div><dt>Miles</dt><dd>${r.mi.toFixed(1)}</dd></div>
          <div><dt>Feet</dt><dd>${r.ft.toLocaleString()}</dd></div>
          <div><dt>Top mph</dt><dd>${r.top.toFixed(1)}</dd></div>
        </dl>
        ${r.place ? `<p class="plate-stamp">${ord(r.start)} → ${ord(r.place)}<b>+${r.start - r.place}</b><small>of ${r.field} in ${esc(N.category)}</small></p>` : ""}
        ${r.prs ? `<p class="plate-pr">${r.prs} PRs</p>` : ""}
      </div>
      ${r.laps || r.results ? `<p class="plate-extra">${r.laps ? `Laps ${r.laps.map(esc).join(" / ")}` : ""}${r.results ? `<br><a href="${esc(r.results)}" target="_blank" rel="noopener">Full results ↗</a>` : ""}</p>` : ""}
    </li>`;

  // a stylised elevation profile for each race, widths by distance, heights by climbing
  const VW = 1000, VH = 170, maxFt = Math.max(...R.map(r => r.ft));
  let x0 = 0;
  const segs = R.map(r => {
    const w = r.mi / miles * VW, rand = rng(hash(r.name)), pts = [];
    const steps = Math.max(8, Math.round(w / 14));
    for (let k = 0; k <= steps; k++) {
      const f = k / steps, hump = Math.sin(Math.PI * f) ** .8;
      const h = (r.ft / maxFt) * (VH - 46) * (0.35 + 0.65 * hump) * (0.75 + rand() * 0.5);
      pts.push([x0 + f * w, VH - 22 - h]);
    }
    const seg = { r, x: x0, w, pts }; x0 += w; return seg;
  });
  const line = segs.flatMap(s => s.pts).map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${VW} ${VH - 22} L0 ${VH - 22} Z`;

  root.innerHTML = `
  <div class="speed" aria-hidden="true"></div>
  <div class="inner">
    <header class="nica-head">
      <p class="nica-tag">NICA mountain bike racing · ${esc(N.category)} · Plate ${esc(D.me.plate)}</p>
      <h2 id="nica-h"><span>Season</span> ${esc(N.season.slice(2))}</h2>
      <p class="nica-sub">Five races and one plate number. Every stat here comes off my Strava.</p>
    </header>

    <ul class="nica-stats">
      <li><b>${R.length}</b>races</li>
      <li><b>${miles.toFixed(1)}</b>miles raced</li>
      <li><b>${feet.toLocaleString()}</b>feet climbed</li>
      <li><b>${top.toFixed(1)}</b>mph top speed</li>
      ${best ? `<li class="hot"><b>+${best}</b>riders passed in one race</li>` : ""}
    </ul>

    <ol class="plates" aria-label="Races">${R.map(plate).join("")}</ol>

    <figure class="elev">
      <svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4ff3a" stop-opacity=".55"/><stop offset="1" stop-color="#d4ff3a" stop-opacity="0"/></linearGradient></defs>
        ${segs.slice(1).map(s => `<line x1="${s.x}" y1="12" x2="${s.x}" y2="${VH - 22}" class="elev-gap"/>`).join("")}
        <path d="${area}" class="elev-area"/>
        <path d="${line}" class="elev-line" pathLength="1"/>
      </svg>
      <ol class="elev-labels">${segs.map(s => `<li style="width:${(s.w / VW * 100).toFixed(2)}%">${t(s.r.champs ? "Champs" : s.r.name)}</li>`).join("")}</ol>
      <figcaption>The whole season, end to end: ${miles.toFixed(1)} miles and ${feet.toLocaleString()} feet of climbing.</figcaption>
    </figure>

    <div class="nica-photos">
      ${N.photos.map((p, i) => `<a class="duo duo-${i}" href="${esc(p.full || p.src)}" data-zoom="${esc(p.full || p.src)}" aria-label="${esc(p.alt)}"><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy"></a>`).join("")}
    </div>

    <a class="strava" href="${esc(D.me.strava)}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 17.9 13.3 13.8h-3.1L15.4 24l5.1-10.2h-3.1M10.4 0 3.5 13.8h4.1l2.8-5.5 2.8 5.5h4.1"/></svg>
      Follow me on Strava <span aria-hidden="true">↗</span>
    </a>
  </div>
  <div class="checker" aria-hidden="true"></div>`;

  W.onView(W.$(".elev", root), () => root.classList.add("drawn"));
});
