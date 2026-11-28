/* 7. Shooting: paper targets pinned to a plywood board, with the range rules up top */
W.world("shooting", (root, D) => {
  const { t, esc, soon } = W;
  const S = D.shooting;

  const target = tg => `
    <svg viewBox="-6 -6 12 12" aria-hidden="true">
      ${[5, 4, 3, 2, 1].map(r => `<circle r="${r}" class="${r <= 2 ? "ring-in" : "ring"}"/>`).join("")}
      <circle r=".35" class="x"/>
      <path d="M-5.6 0 H5.6 M0 -5.6 V5.6" class="cross"/>
      ${(tg.holes || []).map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r=".26" class="hole-rim"/><circle r=".17" class="hole"/></g>`).join("")}
    </svg>`;

  root.innerHTML = `
  <div class="inner">
    <header class="range-head">
      <p class="range-stamp">Lane 3 · Cold range</p>
      <h2 id="shooting-h">Range day</h2>
      <p class="range-sub">Paper targets, slow breathing, and tight groups. Safety first, every time.</p>
    </header>

    <div class="range-rules">
      <p class="rr-title">Range rules</p>
      <ol>${S.rules.map((r, i) => `<li><b>${i + 1}</b>${t(r)}</li>`).join("")}</ol>
    </div>

    <ul class="board">
      ${S.targets.map((tg, i) => `
        <li class="tgt" style="--tilt:${[-2, 1.5, -1][i % 3]}deg">
          <button class="tgt-paper" type="button" aria-label="Look closer at ${esc(tg.title)}">${target(tg)}</button>
          <div class="tgt-tag">
            <p class="tgt-title">${t(tg.title)}</p>
            <dl>
              <div><dt>Gear</dt><dd>${t(tg.gear) || "—"}</dd></div>
              <div><dt>Distance</dt><dd>${t(tg.distance) || "—"}</dd></div>
              <div><dt>Group</dt><dd>${t(tg.group) || "—"}</dd></div>
            </dl>
            ${tg.note ? `<p class="tgt-note">${t(tg.note)}</p>` : ""}
            ${soon(tg)}
          </div>
        </li>`).join("")}
    </ul>
  </div>
  <div class="caution" aria-hidden="true"><span>Caution · Eyes and ears on · Caution · Eyes and ears on · Caution · Eyes and ears on · Caution · Eyes and ears on · Caution · Eyes and ears on ·</span></div>`;

  W.$$(".tgt-paper", root).forEach(b => b.addEventListener("click", () => {
    const li = b.closest(".tgt"), on = !li.classList.contains("zoom");
    W.$$(".tgt", root).forEach(x => x.classList.remove("zoom"));
    li.classList.toggle("zoom", on);
  }));
});
