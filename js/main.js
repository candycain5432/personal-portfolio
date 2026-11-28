/* ============================================================================
   main.js: builds the day from data.js, moves the sky and the clock as you
   scroll, and runs the little interactive bits.
   ========================================================================== */

(function () {
  "use strict";

  const D = window.LIFE;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const smart = s => String(s ?? "")
    .replace(/(^|[\s(\[{"“])'/g, "$1‘").replace(/'/g, "’")
    .replace(/(^|[\s(\[{‘])"/g, "$1“").replace(/"/g, "”");
  const t = s => esc(smart(s));
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const soon = (item, label = "filling this in soon") => item && item.soon ? `<span class="soon">${esc(label)}</span>` : "";
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };
  const onView = (el, fn, threshold = .3) => {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
    io.observe(el);
  };
  const toMin = hhmm => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmt = (min, short) => {
    min = Math.round(min) % 1440;
    const h = Math.floor(min / 60), m = min % 60, ap = h < 12 ? "am" : "pm", h12 = h % 12 || 12;
    return short ? [`${h12}:${pad(m)}`, ap] : `${h12}:${pad(m)} ${ap}`;
  };
  const pol = (p, extra = "", style = "") => p ? `
    <figure class="pol ${extra}"${style ? ` style="${style}"` : ""}>
      ${p.full ? `<a href="${esc(p.full)}" data-zoom="${esc(p.full)}" aria-label="${esc(p.alt)} (opens larger)">` : ""}
      <img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy">
      ${p.full ? "</a>" : ""}
      ${p.caption ? `<figcaption>${t(p.caption)}</figcaption>` : ""}
    </figure>` : "";

  /* ---------------- each kind of moment ---------------- */
  const R = {};

  R.pets = m => `
    <div class="pets">
      ${m.pets.map(p => `
        <div class="pet">
          ${pol(p, "", `--tilt:${p.species === "Cat" ? -3 : 2}deg`)}
          <div class="pet-tag">
            <b>${t(p.name)} ${soon(p, "name soon")}</b>
            <p>${t(p.species)} · ${t(p.breed)}</p>
            <p class="hand">${t(p.role)}</p>
          </div>
        </div>`).join("")}
      ${m.fuel ? `<div class="fuel">${pol(m.fuel)}<p class="fuel-note">← breakfast of champions</p></div>` : ""}
    </div>`;

  R.stereo = m => `
    <div class="stereo">
      ${pol(m.photo)}
      <div class="stereo-right">
        <div class="hu" data-stereo>
          <span class="hu-brand">PIONEER</span>
          <div class="hu-screen" aria-live="polite">
            <p class="hu-track"><span></span></p>
            <p class="hu-meta"></p>
            <div class="hu-eq" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--k:${k}"></i>`).join("")}</div>
          </div>
          <div class="hu-btns">
            <button type="button" data-act="prev" aria-label="Previous album">⏮</button>
            <button type="button" data-act="play" aria-label="Pause">⏸</button>
            <button type="button" data-act="next" aria-label="Next album">⏭</button>
          </div>
        </div>
        <ol class="tracklist card">
          ${m.records.map((r, i) => `<li><button type="button" data-i="${i}"><span class="n">${pad(i + 1)}</span><b>${t(r.album)}</b><span class="by">${t(r.artist)}${r.note ? ` · ${t(r.note)}` : ""} ${soon(r, "soon")}</span></button></li>`).join("")}
        </ol>
      </div>
    </div>`;

  R.race = m => {
    const rs = m.races, miles = rs.reduce((a, r) => a + r.mi, 0), feet = rs.reduce((a, r) => a + r.ft, 0);
    const top = Math.max(...rs.map(r => r.top));
    const best = rs.filter(r => r.start && r.place).map(r => r.start - r.place).sort((a, b) => b - a)[0];
    const ord = n => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
    const day = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

    const VW = 1000, VH = 150, maxFt = Math.max(...rs.map(r => r.ft));
    let x0 = 0;
    const segs = rs.map(r => {
      const w = r.mi / miles * VW, rand = rng(hash(r.name)), pts = [], steps = Math.max(8, Math.round(w / 14));
      for (let k = 0; k <= steps; k++) {
        const f = k / steps, hump = Math.sin(Math.PI * f) ** .8;
        pts.push([x0 + f * w, VH - 16 - (r.ft / maxFt) * (VH - 36) * (.35 + .65 * hump) * (.75 + rand() * .5)]);
      }
      const s = { r, x: x0, w, pts }; x0 += w; return s;
    });
    const line = segs.flatMap(s => s.pts).map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

    return `
    <ul class="facts">
      <li><b>${rs.length}</b><span>races, ${esc(m.season)}</span></li>
      <li><b>${miles.toFixed(1)}</b><span>miles raced</span></li>
      <li><b>${feet.toLocaleString()}</b><span>feet climbed</span></li>
      <li><b>${top.toFixed(1)}</b><span>mph top speed</span></li>
      ${best ? `<li class="hot"><b>+${best}</b><span>riders passed, one race</span></li>` : ""}
    </ul>
    <ol class="plates" aria-label="Races">
      ${rs.map((r, i) => `
        <li class="plate${r.champs ? " champs" : ""}" style="--tilt:${[-2.5, 1.8, -1.2, 2.4, -1.6][i % 5]}deg">
          <div class="plate-card">
            <p class="plate-race"><small>${r.champs ? "Championship" : `Race ${i + 1}`}</small><b>${t(r.champs ? r.where.split(",")[0] : r.name)}</b></p>
            <p class="plate-no">${esc(D.me.plate)}</p>
            <p class="plate-meta">${esc(day(r.date))} · ${t(r.where)}</p>
            <dl class="plate-stats">
              <div><dt>mi</dt><dd>${r.mi.toFixed(1)}</dd></div>
              <div><dt>ft</dt><dd>${r.ft}</dd></div>
              <div><dt>mph</dt><dd>${r.top.toFixed(1)}</dd></div>
            </dl>
            ${r.place ? `<p class="plate-stamp" aria-label="Started ${ord(r.start)}, finished ${ord(r.place)} of ${r.field}">${ord(r.start)} → ${ord(r.place)}<b>+${r.start - r.place}</b></p>` : ""}
            ${r.prs ? `<p class="plate-pr">${r.prs} PRs</p>` : ""}
          </div>
          ${r.laps || r.results ? `<p class="plate-extra">${r.laps ? `laps ${r.laps.map(esc).join(" / ")}` : ""}${r.results ? `<br><a href="${esc(r.results)}" target="_blank" rel="noopener">full results ↗</a>` : ""}</p>` : ""}
        </li>`).join("")}
    </ol>
    <figure class="elev card">
      <svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">
        ${segs.slice(1).map(s => `<line x1="${s.x}" y1="6" x2="${s.x}" y2="${VH - 16}" class="elev-gap"/>`).join("")}
        <path d="${line} L${VW} ${VH - 16} L0 ${VH - 16} Z" class="elev-area"/>
        <path d="${line}" class="elev-line" pathLength="1"/>
      </svg>
      <ol class="elev-labels">${segs.map(s => `<li style="width:${(s.w / VW * 100).toFixed(2)}%">${t(s.r.champs ? "Champs" : s.r.name)}</li>`).join("")}</ol>
      <figcaption>The ${esc(m.season)} season end to end: ${miles.toFixed(1)} miles, ${feet.toLocaleString()} feet of climbing. Numbers from Strava.</figcaption>
    </figure>
    <div class="race-photos">${m.photos.map(p => pol(p)).join("")}</div>
    <div class="strava-row">
      <a class="btn btn-orange" href="${esc(D.me.strava)}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 17.9 13.3 13.8h-3.1L15.4 24l5.1-10.2h-3.1M10.4 0 3.5 13.8h4.1l2.8-5.5 2.8 5.5h4.1"/></svg>
        Follow me on Strava <span aria-hidden="true">↗</span>
      </a>
      <p class="hand">every ride goes up there ↗</p>
    </div>`;
  };

  R.snap = m => `
    <div class="snap">
      ${pol(m.photo)}
      <div class="rating"><p class="stars-row" aria-label="5 out of 5">★★★★★</p><p class="hand">would refuel again</p></div>
    </div>`;

  R.planes = m => `
    <div class="prints">${m.photos.map(p => pol(p)).join("")}</div>
    ${m.more ? `<p class="planes-more">more of these on <a href="${esc(m.more.href)}">${t(m.more.label)}</a> →</p>` : ""}`;

  R.range = m => {
    const target = tg => `
      <svg viewBox="-6 -6 12 12" aria-hidden="true">
        ${[5, 4, 3, 2, 1].map(r => `<circle r="${r}" class="${r <= 2 ? "ring-in" : "ring"}"/>`).join("")}
        <circle r=".35" class="x"/><path d="M-5.6 0 H5.6 M0 -5.6 V5.6" class="cross"/>
        ${(tg.holes || []).map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r=".26" class="hole-rim"/><circle r=".17" class="hole"/></g>`).join("")}
      </svg>`;
    return `
    <div class="range">
      <div class="rules-note"><h3>Range rules</h3><ol>${m.rules.map(r => `<li>${t(r)}</li>`).join("")}</ol></div>
      <ul class="targets">
        ${m.targets.map((tg, i) => `
          <li class="tgt" style="--tilt:${[-2, 1.5, -1][i % 3]}deg">
            <button class="tgt-paper" type="button" aria-label="Look closer at the ${esc(tg.title)} target">${target(tg)}</button>
            <div class="tgt-tag">
              <b>${t(tg.title)}</b>
              <dl>
                <div><dt>Gear</dt><dd>${t(tg.gear) || "—"}</dd></div>
                <div><dt>Dist</dt><dd>${t(tg.distance) || "—"}</dd></div>
                <div><dt>Group</dt><dd>${t(tg.group) || "—"}</dd></div>
              </dl>
              ${tg.note ? `<p class="hand">${t(tg.note)}</p>` : ""}
              ${soon(tg)}
            </div>
          </li>`).join("")}
      </ul>
    </div>`;
  };

  const PARTS = {
    radar: `<rect x="10" y="44" width="60" height="26" rx="3" fill="#1f4fc4" stroke="#15202b" stroke-width="2"/><circle cx="26" cy="57" r="9" fill="#e9edf2" stroke="#15202b" stroke-width="2"/><circle cx="54" cy="57" r="9" fill="#e9edf2" stroke="#15202b" stroke-width="2"/><rect x="30" y="70" width="20" height="14" fill="#15202b"/><path d="M40 38 a26 26 0 0 1 0 -26 M40 38 a16 16 0 0 1 0 -16" fill="none" stroke="#ff5a1f" stroke-width="2.5" stroke-linecap="round"/>`,
    sensor: `<rect x="18" y="10" width="44" height="22" rx="3" fill="#ff5a1f" stroke="#15202b" stroke-width="2"/><rect x="24" y="15" width="14" height="6" fill="#ffc928"/><path d="M26 32 v42 l6 8 l6 -8 v-42 M42 32 v42 l6 8 l6 -8 v-42" fill="#ffc928" stroke="#15202b" stroke-width="2"/>`,
    radio: `<rect x="4" y="24" width="72" height="40" rx="5" fill="#15202b"/><rect x="11" y="30" width="40" height="15" rx="2" fill="#2b0d03"/><text x="14" y="41" font-size="8.5" fill="#ff5a1f" font-family="monospace">FM 98.5</text><circle cx="62" cy="44" r="8" fill="#3c4753" stroke="#fffdf8" stroke-width="1.5"/>${[0, 1, 2, 3].map(k => `<rect x="${12 + k * 10}" y="50" width="7" height="6" rx="1" fill="#4b5560"/>`).join("")}`,
    mystery: `<rect x="10" y="14" width="60" height="60" rx="8" fill="none" stroke="#15202b" stroke-width="2.5" stroke-dasharray="7 6"/><text x="40" y="57" text-anchor="middle" font-size="34" fill="#ff5a1f" font-family="Gochi Hand, cursive">?</text>`,
  };
  R.bench = m => `
    <div class="bench">
      <div class="graph">
        <div class="bb">
          <div class="rail" aria-hidden="true"></div>
          <ul class="leds" aria-hidden="true">${["#ff3b3b", "#ffb400", "#ffe600", "#33d17a", "#3b82ff", "#b14bff"].map((c, i) => `<li style="--c:${c};--i:${i}"></li>`).join("")}</ul>
          <div class="parts" role="listbox" tabindex="0" aria-label="Builds. Use the arrow keys to pick one.">
            ${m.builds.map((b, i) => `<div class="part" role="option" id="part-${i}" aria-selected="${i === 0}" data-i="${i}"><svg viewBox="0 0 80 90" aria-hidden="true">${PARTS[b.part] || PARTS.mystery}</svg><span>${t(b.title)}</span></div>`).join("")}
          </div>
          <div class="rail" aria-hidden="true"></div>
        </div>
        <p class="bench-hint">↑ tap a part to see what it is</p>
      </div>
      <article class="spec card" aria-live="polite"></article>
    </div>`;

  R.games = m => `
    <div class="games">
      ${pol(m.photo)}
      <div class="saves card">
        <h3>Save files</h3>
        <ol>
          ${m.slots.map((g, i) => `
            <li>
              <span class="box${g.soon ? "" : " done"}" aria-hidden="true"></span>
              <b>${t(g.title)}</b>
              <span class="meta">${[g.platform, g.hours && `${g.hours} hrs`].filter(Boolean).map(esc).join(" · ") || `slot ${i + 1}`}</span>
              <p class="take">${t(g.take)} ${soon(g, "soon")}</p>
            </li>`).join("")}
        </ol>
      </div>
    </div>`;

  R.shows = m => `
    <div class="shows">
      <div class="tv">
        <div class="tv-screen">
          <p class="tv-genre"></p><p class="tv-title"></p><p class="tv-ch"></p>
          <div class="tv-static" aria-hidden="true"></div>
        </div>
        <div class="tv-side">
          <button class="knob" type="button" aria-label="Change the channel"></button>
          <span class="knob-label">ch.</span>
          <span class="grille" aria-hidden="true"></span>
        </div>
      </div>
      <ol class="listing card">
        ${m.listings.map((s, i) => `<li><button type="button" data-i="${i}"><span class="ch">CH ${3 + i * 4}</span><b>${t(s.title)}</b><span class="st" aria-label="${s.stars} stars">${"★".repeat(s.stars)}</span><span class="nt">${t(s.genre)} · ${t(s.note)} ${soon(s, "soon")}</span></button></li>`).join("")}
      </ol>
    </div>`;

  R.late = m => `
    <div class="late">
      ${pol(m.photo)}
      <blockquote class="quote"><p>${t(m.quote.text)}</p><footer>${t(m.quote.by)}, my favorite quote</footer></blockquote>
    </div>
    <ul class="stickers" aria-label="Other things about me">
      ${m.stickers.map((s, i) => `
        <li class="stk" style="--r:${[-6, 4, -3, 7, -5, 3][i % 6]}deg;--c:${esc(s.color)}">
          <div class="stk-in">
            <button class="stk-front" type="button" aria-expanded="false">${t(s.front)}</button>
            <div class="stk-back">
              <p>${t(s.back)}</p>
              ${s.href ? `<a href="${esc(s.href)}">more on williamcain.net ↗</a>` : ""}
              <button class="stk-close" type="button" aria-label="Flip back">↺</button>
            </div>
          </div>
        </li>`).join("")}
    </ul>`;

  R.end = m => `
    <div class="end">
      <p class="zzz" aria-hidden="true"><span style="--k:0">z</span><span style="--k:1">z</span><span style="--k:2">Z</span></p>
      <p class="end-sign">${t(m.signoff)}</p>
      <div class="end-links">
        <a class="btn btn-orange" href="${esc(D.me.strava)}" target="_blank" rel="noopener">Strava ↗</a>
        <a class="btn" href="${esc(D.me.main)}">williamcain.net</a>
        <a class="btn btn-ink" href="mailto:${esc(D.me.email)}">${esc(D.me.email)}</a>
      </div>
      <p class="end-small">© ${new Date().getFullYear()} ${t(D.me.name)} · the professional side lives at <a href="${esc(D.me.main)}">williamcain.net</a></p>
    </div>`;

  /* ---------------- build the page ---------------- */
  const I = D.intro;
  $("#top").innerHTML = `
    <p class="hello">${t(I.hello)}</p>
    <h1 id="intro-h"><span>${t(D.me.first)},</span> off the clock</h1>
    <p class="intro-sub">${t(I.sub)} <b>6am → midnight</b></p>
    <p class="intro-aside">${t(I.aside)} <a href="${esc(D.me.main)}">williamcain.net</a> ↗</p>
    <div class="alarm" aria-hidden="true">
      <svg viewBox="0 0 200 220">
        <g class="ring">
          <path d="M40 40 a30 30 0 0 1 42 -8 M160 40 a30 30 0 0 0 -42 -8" fill="#ffc928" stroke="#15202b" stroke-width="5" stroke-linecap="round"/>
          <circle cx="100" cy="110" r="72" fill="#fffdf8" stroke="#15202b" stroke-width="6"/>
          ${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<line x1="${100 + 58 * Math.sin(a)}" y1="${110 - 58 * Math.cos(a)}" x2="${100 + 64 * Math.sin(a)}" y2="${110 - 64 * Math.cos(a)}" stroke="#15202b" stroke-width="${k % 3 ? 3 : 5}" stroke-linecap="round"/>`; }).join("")}
          <path d="M100 110 V66 M100 110 L130 110" stroke="#15202b" stroke-width="6" stroke-linecap="round"/>
          <circle cx="100" cy="110" r="6" fill="#ff5a1f"/>
          <path d="M58 172 l-14 18 M142 172 l14 18" stroke="#15202b" stroke-width="6" stroke-linecap="round"/>
        </g>
        <path d="M18 24 l-10 -8 M182 24 l10 -8 M10 52 l-10 0 M190 52 l10 0" stroke="#ff5a1f" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </div>
    <a class="start" href="#${esc(D.day[0].id)}">↓ start the day</a>`;

  const dayEl = $("#day");
  dayEl.innerHTML = D.day.map(m => {
    const [hm, ap] = fmt(toMin(m.time), true);
    const night = toMin(m.time) >= 1200 || toMin(m.time) < 360;
    return `
    <li class="moment m-${esc(m.kind)}" id="${esc(m.id)}" data-min="${toMin(m.time)}">
      <div class="m-time"><p class="m-clock"><span>${toMin(m.time) >= 1440 ? "12:00" : hm}</span><small>${toMin(m.time) >= 1440 ? "midnight" : ap}</small></p><span class="m-icon" aria-hidden="true">${night ? "☾" : "☀"}</span></div>
      <div class="m-body">
        <header class="m-head"><h2>${t(m.title)}</h2>${m.note ? `<p class="m-note">${t(m.note)}</p>` : ""}</header>
        ${(R[m.kind] || (() => ""))(m)}
      </div>
    </li>`;
  }).join("");

  /* ---------------- interactive bits ---------------- */

  // car stereo
  $$("[data-stereo]").forEach(hu => {
    const m = D.day.find(x => x.kind === "stereo"), recs = m.records;
    const list = $$(".tracklist button", hu.parentElement);
    let i = 0, playing = !REDUCED, sec = 0;
    const track = $(".hu-track span", hu), meta = $(".hu-meta", hu), playBtn = $('[data-act="play"]', hu);
    function show(n) {
      i = (n + recs.length) % recs.length; sec = 0;
      const line = `♪ ${smart(recs[i].album)} · ${smart(recs[i].artist)}`;
      track.textContent = line + "\u2003\u2003" + line + "\u2003\u2003";
      list.forEach((b, k) => b.classList.toggle("on", k === i));
      tick();
    }
    function tick() { meta.textContent = `DISC ${pad(i + 1)} · ${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`; }
    function setPlay(p) {
      playing = p; hu.classList.toggle("playing", p);
      playBtn.textContent = p ? "⏸" : "▶"; playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
    }
    $('[data-act="prev"]', hu).addEventListener("click", () => show(i - 1));
    $('[data-act="next"]', hu).addEventListener("click", () => show(i + 1));
    playBtn.addEventListener("click", () => setPlay(!playing));
    list.forEach(b => b.addEventListener("click", () => { show(+b.dataset.i); setPlay(true); }));
    setInterval(() => { if (playing && !document.hidden) { sec++; tick(); } }, 1000);
    show(0); setPlay(playing);
  });

  // elevation line draws itself
  $$(".elev").forEach(el => onView(el, () => el.classList.add("drawn")));

  // range targets: tap to look closer
  $$(".tgt-paper").forEach(b => b.addEventListener("click", () => {
    const li = b.closest(".tgt"), on = !li.classList.contains("zoom");
    $$(".tgt").forEach(x => x.classList.remove("zoom"));
    li.classList.toggle("zoom", on);
  }));

  // workbench parts and their spec cards
  $$(".bench").forEach(bench => {
    const m = D.day.find(x => x.kind === "bench"), B = m.builds;
    const parts = $$(".part", bench), list = $(".parts", bench), spec = $(".spec", bench);
    let sel = 0;
    function pick(n) {
      sel = (n + B.length) % B.length; const b = B[sel];
      parts.forEach((p, k) => { p.classList.toggle("on", k === sel); p.setAttribute("aria-selected", k === sel); });
      list.setAttribute("aria-activedescendant", "part-" + sel);
      spec.innerHTML = `
        <p class="label">Part ${sel + 1} of ${B.length}</p>
        <h3>${t(b.title)}</h3>
        <p class="spec-sub">${t(b.sub)}</p>
        <table>${b.specs.map(([k, v]) => `<tr><th>${t(k)}</th><td>${t(v)}</td></tr>`).join("")}</table>
        <p class="spec-note">${t(b.note)}</p>
        ${soon(b)}
        ${b.photos ? `<div class="spec-photos">${b.photos.map((p, k) => pol(p, "", `--tilt:${[-3, 2, -1][k % 3]}deg`)).join("")}</div>` : ""}
        ${b.href ? `<a class="spec-link" href="${esc(b.href)}">Full write-up on williamcain.net ↗</a>` : ""}`;
    }
    parts.forEach(p => p.addEventListener("click", () => pick(+p.dataset.i)));
    list.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(sel + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(sel - 1); }
    });
    pick(0);
    onView(bench, () => bench.classList.add("lit"));
  });

  // the TV
  $$(".shows").forEach(box => {
    const m = D.day.find(x => x.kind === "shows"), L = m.listings;
    const scr = $(".tv-screen", box), rows = $$(".listing button", box), knob = $(".knob", box);
    let sel = 0, turns = 0;
    function tune(n, quiet) {
      sel = (n + L.length) % L.length; const s = L[sel];
      scr.style.setProperty("--a", s.colors[0]); scr.style.setProperty("--b", s.colors[1]);
      $(".tv-title", box).innerHTML = t(s.title);
      $(".tv-genre", box).textContent = s.genre;
      $(".tv-ch", box).textContent = "CH " + (3 + sel * 4);
      rows.forEach((r, k) => r.classList.toggle("on", k === sel));
      if (!quiet && !REDUCED) { scr.classList.remove("tuning"); void scr.offsetWidth; scr.classList.add("tuning"); }
    }
    knob.addEventListener("click", () => { turns++; knob.style.setProperty("--turn", turns * 60 + "deg"); tune(sel + 1); });
    rows.forEach(r => r.addEventListener("click", () => tune(+r.dataset.i)));
    tune(0, true);
  });

  // stickers flip over
  $$(".stk").forEach(li => {
    const front = $(".stk-front", li), back = $(".stk-close", li);
    const flip = on => { li.classList.toggle("flipped", on); front.setAttribute("aria-expanded", on); (on ? back : front).focus({ preventScroll: true }); };
    front.addEventListener("click", () => flip(true));
    back.addEventListener("click", () => flip(false));
  });

  /* ---------------- the sky and the clock follow the time ---------------- */
  // [minute of the day, top colour, bottom colour]
  const SKY = [
    [330, "#c9b6e4", "#ffd2bd"],
    [360, "#ffc7b0", "#ffe7cf"],
    [450, "#b9dcff", "#ffeedd"],
    [540, "#9fd0ff", "#e4f2ff"],
    [720, "#7fbcff", "#d8ecff"],
    [900, "#8cc4ff", "#ffefd6"],
    [1020, "#ffbf7a", "#ffe6b3"],
    [1140, "#d27a8e", "#ffad7a"],
    [1260, "#2d3170", "#7d5394"],
    [1380, "#131a3c", "#283364"],
    [1440, "#0b1026", "#1b2249"],
  ];
  const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const mix = (a, b, f) => { const A = hex(a), B = hex(b); return "#" + A.map((v, k) => Math.round(v + (B[k] - v) * f).toString(16).padStart(2, "0")).join(""); };
  const lum = h => { const [r, g, b] = hex(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  function skyAt(min) {
    if (min <= SKY[0][0]) return [SKY[0][1], SKY[0][2]];
    for (let k = 1; k < SKY.length; k++) {
      if (min <= SKY[k][0]) {
        const [a, at, ab] = SKY[k - 1], [b, bt, bb] = SKY[k], f = (min - a) / (b - a);
        return [mix(at, bt, f), mix(ab, bb, f)];
      }
    }
    return [SKY.at(-1)[1], SKY.at(-1)[2]];
  }

  const root = document.documentElement, orb = $(".orb"), clockTime = $("#clockTime"), clockBtn = $("#clock");
  const moments = $$(".moment");
  const marks = () => [{ y: 0, min: 345 }, ...moments.map(el => ({ y: el.getBoundingClientRect().top + scrollY, min: +el.dataset.min }))];
  let M = marks(), lastShown = "", cur = 0;

  function timeNow() {
    const y = scrollY + 40;
    if (innerHeight + scrollY >= root.scrollHeight - 4) return M.at(-1).min;
    for (let k = M.length - 1; k >= 0; k--) {
      if (y >= M[k].y) {
        const next = M[k + 1];
        if (!next) return M[k].min;
        return M[k].min + (next.min - M[k].min) * Math.min(1, (y - M[k].y) / (next.y - M[k].y));
      }
    }
    return M[0].min;
  }

  let ticking = false;
  function update() {
    ticking = false;
    const min = timeNow();
    const [top, bot] = skyAt(min);
    root.style.setProperty("--sky-top", top);
    root.style.setProperty("--sky-bot", bot);
    const dark = lum(mix(top, bot, .5)) < .28;
    root.toggleAttribute("data-dark", dark);
    root.style.setProperty("--star", Math.max(0, Math.min(1, (min - 1200) / 140)).toFixed(2));
    // sun from 6am to 7:30pm, moon after that
    const sunF = (min - 360) / (1170 - 360), moonF = (min - 1170) / (1440 - 1170);
    const f = min < 1170 ? sunF : moonF;
    root.style.setProperty("--sun", min < 1170 ? Math.max(0, Math.min(1, (min - 345) / 40)).toFixed(2) : 0);   // rises just after 6
    root.style.setProperty("--moon", min < 1170 ? 0 : 1);
    orb.style.setProperty("--orb-x", (12 + Math.max(0, Math.min(1, f)) * 76) + "%");
    orb.style.setProperty("--orb-y", (62 - Math.sin(Math.PI * Math.max(0, Math.min(1, f))) * 44) + "%");
    // the clock
    const shown = min >= 1440 ? "12:00 am" : fmt(Math.round(min / 5) * 5);
    if (shown !== lastShown) { clockTime.textContent = shown; lastShown = shown; }
    clockBtn.style.setProperty("--hh", ((min / 60) % 12) * 30 + "deg");
    clockBtn.style.setProperty("--mh", (min % 60) * 6 + "deg");
    $('meta[name="theme-color"]').setAttribute("content", top);
    cur = moments.findLastIndex(el => +el.dataset.min <= min + .5);
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", () => { M = marks(); update(); });
  addEventListener("load", () => { M = marks(); update(); });
  update();

  /* ---------------- schedule ---------------- */
  const sched = $("#schedule"), schedList = $("#schedList");
  schedList.innerHTML = D.day.map(m => `<li><a href="#${esc(m.id)}"><span class="tm">${toMin(m.time) >= 1440 ? "12:00 am" : esc(fmt(toMin(m.time)))}</span><span class="tt">${t(m.title)}</span></a></li>`).join("");
  clockBtn.addEventListener("click", () => {
    $$("a", schedList).forEach((a, k) => a.toggleAttribute("aria-current", k === cur));
    sched.showModal();
    ($("a[aria-current]", schedList) || $("a", schedList)).focus({ preventScroll: true });
  });
  sched.addEventListener("click", e => {
    if (e.target === sched || e.target.closest("[data-close]")) return sched.close();
    const a = e.target.closest("a");
    if (a) {
      e.preventDefault(); sched.close();
      const id = a.getAttribute("href").slice(1);
      document.getElementById(id).scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
      history.replaceState(null, "", "#" + id);
    }
  });

  /* ---------------- photo viewer ---------------- */
  const viewer = $("#viewer"), vimg = $("#viewerImg");
  document.addEventListener("click", e => {
    const z = e.target.closest("[data-zoom]");
    if (!z) return;
    e.preventDefault();
    vimg.src = z.dataset.zoom; vimg.alt = z.querySelector("img")?.alt || "";
    viewer.showModal();
  });
  viewer.addEventListener("click", () => viewer.close());
})();
