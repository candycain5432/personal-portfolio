/* 11. Everything else: stickers on a cooler, tap one to flip it over.
   12. The sign-off card at the very bottom. */
W.world("more", (root, D) => {
  const { t, esc } = W;
  const S = D.stickers;
  const WINGS = `<svg viewBox="0 0 120 30" aria-hidden="true" class="wings"><path d="M60 15 C 44 4, 20 2, 2 6 C 18 9, 30 12, 40 16 C 30 16, 18 18, 8 22 C 26 22, 44 22, 60 15Z M60 15 C 76 4, 100 2, 118 6 C 102 9, 90 12, 80 16 C 90 16, 102 18, 112 22 C 94 22, 76 22, 60 15Z"/></svg>`;

  root.innerHTML = `
  <div class="lid">
    <span class="handle" aria-hidden="true"></span>
    <h2 id="more-h">Everything else</h2>
    <p>Stickers I'd put on my cooler. Tap one to flip it over.</p>
  </div>
  <div class="inner">
    <ul class="stickers">
      ${S.map((s, i) => `
        <li class="stk stk-${esc(s.style)}" style="--r:${[-8, 5, -3, 9, -6, 4, -10, 7, -4][i % 9]}deg;--y:${[0, 18, -10, 8, -14, 12, 4, -8, 16][i % 9]}px">
          <div class="stk-in">
            <button class="stk-front" type="button" aria-expanded="false">${s.style === "wings" ? WINGS : ""}<span>${t(s.front)}</span></button>
            <div class="stk-back">
              <p>${t(s.back)}</p>
              ${s.href ? `<a href="${esc(s.href)}">More on williamcain.net ↗</a>` : ""}
              <button class="stk-close" type="button" aria-label="Flip back">↺</button>
            </div>
          </div>
        </li>`).join("")}
    </ul>
  </div>
  <div class="cooler-base" aria-hidden="true"></div>`;

  W.$$(".stk", root).forEach(li => {
    const front = W.$(".stk-front", li), back = W.$(".stk-close", li);
    const flip = on => { li.classList.toggle("flipped", on); front.setAttribute("aria-expanded", on); (on ? back : front).focus({ preventScroll: true }); };
    front.addEventListener("click", () => flip(true));
    back.addEventListener("click", () => flip(false));
  });
});

W.world("end", (root, D) => {
  const { t, esc } = W;
  root.innerHTML = `
  <div class="inner end-card">
    <p class="end-sign">${t(D.signoff)}</p>
    <p class="end-sub">Thanks for scrolling all the way down.</p>
    <ul class="end-links">
      <li><a href="${esc(D.me.strava)}" target="_blank" rel="noopener">Strava ↗</a></li>
      <li><a href="${esc(D.me.main)}">williamcain.net</a></li>
      <li><a href="mailto:${esc(D.me.email)}">${esc(D.me.email)}</a></li>
    </ul>
    <p class="end-small">© ${new Date().getFullYear()} ${t(D.me.name)} · the professional side lives at <a href="${esc(D.me.main)}">williamcain.net</a></p>
  </div>`;
});
