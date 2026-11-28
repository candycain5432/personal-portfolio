/* 10. Pets: passport ID pages */
W.world("pets", (root, D) => {
  const { t, esc, soon } = W;
  const PAW = `<svg viewBox="0 0 24 24" aria-hidden="true" class="paw"><ellipse cx="12" cy="16" rx="5.2" ry="4.4"/><circle cx="5.6" cy="10.4" r="2.3"/><circle cx="9.4" cy="6.4" r="2.3"/><circle cx="14.6" cy="6.4" r="2.3"/><circle cx="18.4" cy="10.4" r="2.3"/></svg>`;
  const mrz = (p, i) => {
    const name = (p.soon ? "PET" + (i + 1) : p.name).toUpperCase().replace(/[^A-Z0-9]/g, "<");
    const line1 = `P<${p.species.toUpperCase().slice(0, 3)}<<${name}<<CAIN`.padEnd(36, "<").slice(0, 36);
    const line2 = `${String(864000 + i * 17).padStart(9, "0")}<USA<${p.breed.toUpperCase().replace(/[^A-Z]/g, "<")}`.padEnd(36, "<").slice(0, 36);
    return `${esc(line1)}<br>${esc(line2)}`;
  };

  root.innerHTML = `
  <div class="inner">
    <header class="pets-head">
      <h2 id="pets-h">Pit crew</h2>
      <p>The ones who actually run the house. Papers fully in order.</p>
    </header>
    <ul class="passports">
      ${D.pets.map((p, i) => `
        <li class="pp" style="--tilt:${i % 2 ? 2 : -2}deg">
          <p class="pp-band">${PAW} Pet passport <small>Household of ${t(D.me.name)}</small></p>
          <div class="pp-body">
            <a class="pp-photo" href="${esc(p.full || p.src)}" data-zoom="${esc(p.full || p.src)}" aria-label="${esc(p.alt)}">
              <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">
            </a>
            <dl class="pp-fields">
              <div><dt>Name</dt><dd>${t(p.name)} ${soon(p, "name soon")}</dd></div>
              <div><dt>Species</dt><dd>${t(p.species)}</dd></div>
              <div><dt>Breed</dt><dd>${t(p.breed)}</dd></div>
              <div class="wide"><dt>Official role</dt><dd>${t(p.role)}</dd></div>
            </dl>
          </div>
          <ul class="pp-stats">
            ${p.stats.map(([k, v]) => `<li><span>${t(k)}</span><i style="--v:${v}"></i><b>${v}/10</b></li>`).join("")}
          </ul>
          <p class="pp-mrz" aria-hidden="true">${mrz(p, i)}</p>
          <p class="pp-stamp" aria-hidden="true">Approved<br>${PAW}<br>Good ${p.species === "Cat" ? "kitty" : "pup"}</p>
        </li>`).join("")}
    </ul>
  </div>
  <div class="scallop" aria-hidden="true"></div>`;

  W.onView(W.$(".passports", root), () => root.classList.add("stamped"));
});
