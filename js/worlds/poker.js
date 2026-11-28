/* 8. Poker: a felt table, five cards dealt face down, tap to flip */
W.world("poker", (root, D) => {
  const { t, esc, soon } = W;
  const P = D.poker, C = P.cards;
  const red = s => s === "♥" || s === "♦";
  const allSpades = C.every(c => c.s === C[0].s);
  const flush = allSpades && ["A", "K", "Q", "J", "10"].every(r => C.some(c => c.r === r));

  root.innerHTML = `
  <div class="inner">
    <div class="felt">
      <header class="felt-head">
        <h2 id="poker-h">The Table</h2>
        <p>Now dealing: ${t(P.game)} · Five cards, face down. Flip them.</p>
      </header>

      <ol class="hand">
        ${C.map((c, i) => `
          <li style="--i:${i};--fan:${(i - 2) * 5}deg">
            <button class="card${red(c.s) ? " red" : ""}" type="button" aria-pressed="false" aria-label="${esc(c.r + c.s)}: ${esc(c.title)}">
              <span class="card-in">
                <span class="card-back" aria-hidden="true"><b>WC</b></span>
                <span class="card-front">
                  <span class="corner tl">${esc(c.r)}<i>${esc(c.s)}</i></span>
                  <span class="corner br">${esc(c.r)}<i>${esc(c.s)}</i></span>
                  <span class="card-body">
                    <span class="card-suit" aria-hidden="true">${esc(c.s)}</span>
                    <span class="card-title">${t(c.title)}</span>
                    <span class="card-text">${t(c.text) || "&nbsp;"}</span>
                    ${soon(c, "soon")}
                  </span>
                </span>
              </span>
            </button>
          </li>`).join("")}
      </ol>

      <div class="felt-foot">
        <p class="felt-status" aria-live="polite">Tap a card to flip it.</p>
        <div class="chips" aria-hidden="true">${[["#c0392b", 6], ["#1f4e9c", 4], ["#111", 8], ["#f2f2f2", 3]].map(([c, n]) => `<span class="stack" style="--c:${c}">${"<i></i>".repeat(n)}</span>`).join("")}</div>
        <button class="redeal" type="button">Deal again</button>
      </div>
    </div>
  </div>`;

  const cards = W.$$(".card", root), status = W.$(".felt-status", root), hand = W.$(".hand", root);
  function count() {
    const n = cards.filter(c => c.getAttribute("aria-pressed") === "true").length;
    status.textContent = n === 0 ? "Tap a card to flip it."
      : n < cards.length ? `${n} of ${cards.length} flipped.`
      : flush ? "Royal flush. It's my site, so I deal what I want." : "That's the whole hand.";
  }
  cards.forEach(c => c.addEventListener("click", () => {
    c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true"); count();
  }));
  W.$(".redeal", root).addEventListener("click", () => {
    cards.forEach(c => c.setAttribute("aria-pressed", "false")); count();
    hand.classList.remove("dealt"); void hand.offsetWidth; hand.classList.add("dealt");
  });
  W.onView(hand, () => hand.classList.add("dealt"), { threshold: .3 });
});
