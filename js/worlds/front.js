/* 1. The front page: a newspaper */
W.world("front", (root, D) => {
  const { t, esc, pad, rng } = W;
  const F = D.front;
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const pages = W.$$(".world").slice(1);

  root.innerHTML = `
  <div class="inner paper">
    <div class="ears">
      <p class="ear ear-l"><b>Inside</b>Races, records, fish, cards &amp; circuits</p>
      <h1 class="masthead">${t(F.paper)}</h1>
      <p class="ear ear-r"><b>Forecast</b>${t(F.forecast)}</p>
    </div>
    <p class="dateline"><span>Vol. 1 · No. ${esc(D.me.plate)}</span><span>${esc(today)}</span><span>${t(F.edition)} · ${t(F.price)}</span></p>

    <article class="lead">
      <p class="kicker">${t(F.lead.kicker)}</p>
      <h2 class="headline"><a href="${esc(F.lead.href)}">${t(F.lead.headline)}</a></h2>
      <p class="fp-deck">${t(F.lead.deck)}</p>
    </article>

    <div class="fp-cols">
      <figure class="fp-photo">
        <img src="assets/img/me-halftone.webp" width="820" height="1020" alt="Newspaper-style halftone photo of William in a suit, with a plane flying past in the background">
        <figcaption>${t(F.photoCaption)}</figcaption>
      </figure>

      <div class="fp-story">
        <p class="byline">By ${t(D.me.name)} · Staff writer, only writer</p>
        ${F.intro.map((p, i) => `<p${i === 0 ? ' class="dropcap"' : ""}>${t(p)}</p>`).join("")}
        <ul class="briefs">
          ${F.briefs.map(b => `<li><a href="${esc(b.href)}">${t(b.headline)}</a></li>`).join("")}
        </ul>
      </div>

      <aside class="fp-rail">
        <div class="index">
          <h3>In this issue</h3>
          <ol>${pages.map((w, i) => `<li><a href="#${w.id}"><span>${t(w.dataset.name)}</span><i></i><b>${i + 2}</b></a></li>`).join("")}</ol>
        </div>
        <p class="classified"><b>Classifieds</b>${t(F.classified)}</p>
      </aside>
    </div>
  </div>
  <div class="tear" aria-hidden="true"></div>`;

  // a torn bottom edge, the same tear every time
  const r = rng(864), pts = ["0% 0%", "100% 0%"];
  for (let x = 100; x >= 0; x -= 1.6 + r() * 2.2) pts.push(`${x.toFixed(1)}% ${(35 + r() * 55).toFixed(0)}%`);
  pts.push("0% 60%");
  W.$(".tear", root).style.clipPath = `polygon(${pts.join(",")})`;
});
