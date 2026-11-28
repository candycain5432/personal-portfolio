/* 4. Games: an arcade save-select screen */
W.world("games", (root, D) => {
  const { t, esc, pad } = W;
  const S = D.games.slots;
  let sel = 0, typer = null;

  root.innerHTML = `
  <div class="inner">
    <div class="hud" aria-hidden="true"><span>1UP <b>${esc(D.me.first.toUpperCase())}</b></span><span>HI-SCORE <b>${pad(D.me.plate, 6)}</b></span><span>CREDIT <b>01</b></span></div>
    <h2 id="games-h">Select save file<span class="cur" aria-hidden="true">_</span></h2>
    <div class="arcade">
      <ol class="slots" role="listbox" tabindex="0" aria-label="Save files. Use the arrow keys to pick one." aria-activedescendant="slot-0">
        ${S.map((g, i) => `
          <li class="slot" id="slot-${i}" role="option" aria-selected="${i === 0}" data-i="${i}">
            <span class="slot-no">SLOT ${i + 1}</span>
            <span class="slot-title">${t(g.title)}</span>
            <span class="slot-meta">${g.soon ? "EMPTY · NEW GAME" : `${esc(g.platform || "")}${g.hours ? ` · ${esc(g.hours)} HRS` : ""}`}</span>
          </li>`).join("")}
      </ol>
      <div class="screen" aria-live="polite">
        <p class="load">LOADING<span>...</span></p>
        <div class="file">
          <p class="file-slot"></p>
          <h3 class="file-title"></h3>
          <dl class="file-stats"></dl>
          <p class="file-take"></p>
          <p class="file-soon"></p>
        </div>
      </div>
    </div>
    <a class="press" href="#shows">Press start <span aria-hidden="true">▶</span></a>
  </div>
  <div class="pixels" aria-hidden="true"></div>`;

  const list = W.$(".slots", root), slots = W.$$(".slot", root), screen = W.$(".screen", root);
  const take = W.$(".file-take", root);

  function load(i, quick) {
    sel = (i + S.length) % S.length;
    const g = S[sel];
    slots.forEach((s, k) => { s.classList.toggle("on", k === sel); s.setAttribute("aria-selected", k === sel); });
    list.setAttribute("aria-activedescendant", "slot-" + sel);
    W.$(".file-slot", root).textContent = `SLOT ${sel + 1} / ${pad(S.length)}`;
    W.$(".file-title", root).innerHTML = t(g.title);
    const stats = [["Genre", g.genre], ["Platform", g.platform], ["Hours", g.hours], ["Rank", g.rank]].filter(([, v]) => v);
    W.$(".file-stats", root).innerHTML = stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join("") || `<div><dt>Status</dt><dd>New game</dd></div>`;
    W.$(".file-soon", root).innerHTML = g.soon ? "&gt; SAVE DATA COMING SOON" : "";
    clearInterval(typer);
    const text = W.smart(g.take || "");
    if (quick || W.REDUCED) { take.textContent = text; screen.classList.remove("loading"); return; }
    screen.classList.add("loading"); take.textContent = "";
    setTimeout(() => {
      screen.classList.remove("loading");
      let n = 0;
      typer = setInterval(() => { take.textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typer); }, 24);
    }, 380);
  }

  slots.forEach(s => s.addEventListener("click", () => load(+s.dataset.i)));
  list.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); load(sel + 1); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); load(sel - 1); }
  });
  load(0, true);
  W.onView(screen, () => load(sel));
});
