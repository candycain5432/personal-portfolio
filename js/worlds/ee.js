/* 9. Electrical engineering: a blueprint with a breadboard. Each part is a build; tap it for its spec sheet. */
W.world("ee", (root, D) => {
  const { t, esc, pad, soon } = W;
  const B = D.ee.builds;

  const PARTS = {
    // HC-SR04 on a servo
    radar: `<rect x="10" y="44" width="60" height="26" rx="3" fill="#1d4f8f"/><circle cx="26" cy="57" r="10" fill="#c9ced6" stroke="#6b7480" stroke-width="2"/><circle cx="54" cy="57" r="10" fill="#c9ced6" stroke="#6b7480" stroke-width="2"/><circle cx="26" cy="57" r="4" fill="#3a3f46"/><circle cx="54" cy="57" r="4" fill="#3a3f46"/><rect x="28" y="70" width="24" height="16" fill="#2b2b2b"/><path d="M40 40 a30 30 0 0 1 0 -30 M40 40 a20 20 0 0 1 0 -20" fill="none" stroke="#7fd1ff" stroke-width="2" class="ping"/>`,
    // soil moisture probe
    sensor: `<rect x="18" y="10" width="44" height="22" rx="3" fill="#b8312f"/><rect x="22" y="14" width="16" height="6" fill="#f2c14e"/><path d="M26 32 v44 l6 8 l6 -8 v-44 M42 32 v44 l6 8 l6 -8 v-44" fill="#d9b44a" stroke="#8a6a22" stroke-width="1.5"/>`,
    // head unit
    radio: `<rect x="4" y="24" width="72" height="40" rx="4" fill="#1c1c1c"/><rect x="12" y="30" width="38" height="14" rx="2" fill="#0d3b2e"/><text x="15" y="41" font-size="9" fill="#6dff9e" font-family="monospace">FM 98.5</text><circle cx="62" cy="44" r="9" fill="#3b3b3b" stroke="#888" stroke-width="2"/>${[0, 1, 2, 3].map(k => `<rect x="${12 + k * 10}" y="50" width="7" height="6" rx="1" fill="#555"/>`).join("")}`,
    mystery: `<rect x="10" y="14" width="60" height="60" rx="6" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/><text x="40" y="56" text-anchor="middle" font-size="34" fill="#fff" font-family="Architects Daughter">?</text>`,
  };

  root.innerHTML = `
  <div class="inner">
    <header class="bp-head">
      <h2 id="ee-h">Electrical</h2>
      <p class="bp-sub">Things I've wired, soldered, flashed, and occasionally let the smoke out of.</p>
      <p class="bp-note bp-note-a" aria-hidden="true">all dims approx.<br>don't lick the 9V</p>
    </header>

    <div class="bp-grid">
      <div class="bb-wrap">
        <div class="bb">
          <div class="rail rail-top" aria-hidden="true"></div>
          <ul class="leds" aria-hidden="true">${["#ff3b3b", "#ffb400", "#ffe600", "#33d17a", "#3b82ff", "#b14bff"].map((c, i) => `<li style="--c:${c};--i:${i}"></li>`).join("")}</ul>
          <div class="parts" role="listbox" tabindex="0" aria-label="Builds. Use the arrow keys to pick one." aria-activedescendant="part-0">
            ${B.map((b, i) => `
              <div class="part" id="part-${i}" role="option" aria-selected="${i === 0}" data-i="${i}">
                <svg viewBox="0 0 80 90" aria-hidden="true">${PARTS[b.part] || PARTS.mystery}</svg>
                <span class="part-ref">U${i + 1} · ${t(b.title)}</span>
              </div>`).join("")}
          </div>
          <div class="rail rail-bot" aria-hidden="true"></div>
        </div>
        <p class="bp-note bp-note-b" aria-hidden="true">↑ tap a part for its spec sheet</p>
      </div>

      <article class="spec" aria-live="polite"></article>
    </div>

    <table class="title-block">
      <tr><th>Title</th><td colspan="3">Electrical stuff, assorted</td><th>Sheet</th><td>9 of 12</td></tr>
      <tr><th>Drawn by</th><td>${esc(D.me.name)}</td><th>Checked</th><td>The cat</td><th>Rev</th><td>A</td></tr>
    </table>
  </div>`;

  const parts = W.$$(".part", root), list = W.$(".parts", root), spec = W.$(".spec", root);
  function pick(i) {
    const n = (i + B.length) % B.length, b = B[n];
    parts.forEach((p, k) => { p.classList.toggle("on", k === n); p.setAttribute("aria-selected", k === n); });
    list.setAttribute("aria-activedescendant", "part-" + n);
    spec.innerHTML = `
      <p class="spec-ref">Datasheet · U${n + 1} · ${pad(n + 1, 3)}</p>
      <h3>${t(b.title)}</h3>
      <p class="spec-sub">${t(b.sub)} <span class="spec-status">${esc(b.status)}</span></p>
      <table>${b.specs.map(([k, v]) => `<tr><th>${t(k)}</th><td>${t(v)}</td></tr>`).join("")}</table>
      <p class="spec-note">${t(b.note)}</p>
      ${soon(b)}
      ${b.href ? `<a class="spec-link" href="${esc(b.href)}">Full write-up on williamcain.net ↗</a>` : ""}`;
    sel = n;
  }
  let sel = 0;
  parts.forEach(p => p.addEventListener("click", () => pick(+p.dataset.i)));
  list.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(sel + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(sel - 1); }
  });
  pick(0);
  W.onView(W.$(".bb", root), () => root.classList.add("powered"));
});
