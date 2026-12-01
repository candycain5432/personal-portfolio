/* ============================================================================
   main.js
   1. builds the site from data.js
   2. the login terminal, the loading bar, and the site "breaking through"
   ========================================================================== */

(function () {
  "use strict";

  const D = window.LIFE;
  // the classified version (index.html): the terminal opens case files, and the site is the reviews
  const CLASSIFIED = document.body.dataset.mode === "classified";
  // the site is the reviews in the classified version, and anywhere the page asks for them (bend.html)
  const REVIEWS = (CLASSIFIED || document.body.dataset.site === "reviews") && !!D.reviews;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const smart = s => String(s ?? "")
    .replace(/(^|[\s(\[{"“])'/g, "$1‘").replace(/'/g, "’")
    .replace(/(^|[\s(\[{‘])"/g, "$1“").replace(/"/g, "”");
  const t = s => esc(smart(s));
  const soon = (item, label = "filling this in soon") => item && item.soon ? ` <span class="soon">${esc(label)}</span>` : "";
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // a clip (p.clip) is a short muted video that loops, with a button to pause it.
  // With "reduce motion" on, it waits on its first frame until someone presses play.
  const clip = p => `
      <video src="${esc(p.clip)}" poster="${esc(p.src)}" data-clip="${esc(p.clip)}" muted loop playsinline preload="auto"${REDUCED ? "" : " autoplay"} aria-label="${esc(p.alt || "")}"></video>
      <button class="live-btn" type="button" aria-label="${REDUCED ? "Play" : "Pause"} the clip"></button>`;
  const pol = (p, extra = "") => `
    <figure class="pol ${esc(p.shape || "")}${p.caption ? "" : " blank"}${p.clip ? ` live${REDUCED ? " held" : ""}` : ""} ${extra}">
      ${p.full ? `<a href="${esc(p.full)}" data-zoom="${esc(p.full)}" aria-label="${esc(p.alt)} (opens larger)">` : ""}
      ${p.clip ? clip(p) : `<img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy">`}
      ${p.full ? "</a>" : ""}
      ${p.caption ? `<figcaption>${t(p.caption)}</figcaption>` : ""}
    </figure>`;

  /* =========================================================================
     1. THE SITE
     ========================================================================= */
  const H = D.hero;
  $("#top").innerHTML = `
    <div class="wrap">
      <div>
        <p class="hello">${t(H.hello)}</p>
        <h1 id="hero-h" tabindex="-1"><span>${t(D.me.first)},</span>off the clock</h1>
        <p class="hero-sub">${t(REVIEWS && D.reviewHero ? D.reviewHero.sub : H.sub)}</p>
        <p class="hero-aside">${t(H.aside)} <a href="${esc(D.me.main)}">williamcain.net</a> ↗</p>
      </div>
      <div class="hero-photos">${H.photos.map(p => pol(p)).join("")}</div>
    </div>`;

  const R = {};
  const races = rs => {
    const miles = rs.reduce((a, r) => a + r.mi, 0), feet = rs.reduce((a, r) => a + r.ft, 0);
    const best = rs.filter(r => r.start && r.place).map(r => r.start - r.place).sort((a, b) => b - a)[0];
    const ord = n => { const x = ["th", "st", "nd", "rd"], v = n % 100; return n + (x[(v - 20) % 10] || x[v] || x[0]); };
    const day = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return `
      <p class="race-sum">The 2026 season: ${rs.length} races, ${miles.toFixed(1)} miles, ${feet.toLocaleString()} feet of climbing${best ? `, and <b>${best} riders passed</b> in one race` : ""}.</p>
      <ol class="plates" aria-label="Races">
        ${rs.map((r, i) => `
          <li class="plate${r.champs ? " champs" : ""}">
            <div class="plate-card" style="--tilt:${[-2, 1.5, -1, 2, -1.5][i % 5]}deg">
              <p class="plate-race">${t(r.champs ? "Championship" : r.name)}</p>
              <p class="plate-no">${esc(D.me.plate)}</p>
              <p class="plate-meta">${esc(day(r.date))} · ${r.mi.toFixed(1)} mi</p>
              ${r.place ? `<p class="plate-tag hot" title="Started ${ord(r.start)}, finished ${ord(r.place)} of ${r.field}">${ord(r.start)} → ${ord(r.place)}</p>` : r.prs ? `<p class="plate-tag">${r.prs} PRs</p>` : ""}
            </div>
          </li>`).join("")}
      </ol>
      <div class="sec-cta">
        <a class="btn btn-orange" href="${esc(D.me.strava)}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 17.9 13.3 13.8h-3.1L15.4 24l5.1-10.2h-3.1M10.4 0 3.5 13.8h4.1l2.8-5.5 2.8 5.5h4.1"/></svg>
          Follow me on Strava <span aria-hidden="true">↗</span>
        </a>
        <p class="hand">numbers from Strava</p>
      </div>`;
  };
  R.racing = s => `<div class="mosaic">${s.photos.map(p => pol(p)).join("")}</div>${races(s.races)}`;

  R.music = s => `
    <ul class="records">
      ${s.records.map((r, i) => `
        <li class="rec">
          <div class="sleeve" style="--c:${esc(r.color || "#15202b")};--tilt:${[-2, 1.5, -1, 2, -1.5][i % 5]}deg">
            ${r.cover ? `<img src="${esc(r.cover)}" alt="${esc(r.album)} cover" loading="lazy">` : `<span class="sleeve-blank" aria-hidden="true"></span>`}
          </div>
          <b>${t(r.album)}</b>
          <span>${t(r.artist)}${soon(r, "soon")}</span>
        </li>`).join("")}
    </ul>`;

  R.games = s => `
    <div class="split">
      <div class="duo">${s.photos.map(p => pol(p)).join("")}</div>
      <ul class="list">${s.games.map(g => `<li><b>${t(g.title)}</b><span>${t(g.detail)}${soon(g, "soon")}</span></li>`).join("")}</ul>
    </div>`;

  R.shows = s => `
    <ul class="posters">
      ${s.shows.map(x => `
        <li class="poster">
          <div class="poster-img" style="--c:${esc(x.color || "#cfe5ff")}">
            ${x.poster ? `<img src="${esc(x.poster)}" alt="${esc(x.title)} poster" loading="lazy">` : `<span class="ph" aria-hidden="true">poster</span>`}
          </div>
          <b>${t(x.title)}${soon(x, "soon")}</b>
          <span class="meta">${t(x.genre)}${x.stars ? ` · <span class="stars" aria-label="${x.stars} out of 5">${"★".repeat(x.stars)}</span>` : ""}</span>
        </li>`).join("")}
    </ul>`;

  const rulesCard = rules => `<div class="rules"><h3>Range rules</h3><ol>${rules.map(r => `<li>${t(r)}</li>`).join("")}</ol></div>`;
  // photos of the range (or, without any, drawn targets) next to the rules
  const range = (targets, rules, photos) => {
    const target = tg => `
      <svg viewBox="-6 -6 12 12" aria-hidden="true">
        ${[5, 4, 3, 2, 1].map(r => `<circle r="${r}" class="${r <= 2 ? "ring-in" : "ring"}"/>`).join("")}
        <circle r=".35" class="xring"/><path d="M-5.6 0 H5.6 M0 -5.6 V5.6" class="cross"/>
        ${(tg.holes || []).map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r=".26" class="hole-rim"/><circle r=".17" class="hole"/></g>`).join("")}
      </svg>`;
    if (photos && photos.length) return `<div class="range">${photoSet(photos)}${rulesCard(rules)}</div>`;
    return `
      <div class="range">
        <div class="targets">
          ${targets.map((tg, i) => `
            <figure class="tgt" style="--tilt:${i % 2 ? 2 : -2}deg">
              <div class="tgt-paper">${target(tg)}</div>
              <figcaption><b>${t(tg.detail)}</b>${tg.note ? `<span>${t(tg.note)}</span>` : ""}${soon(tg, "soon")}</figcaption>
            </figure>`).join("")}
        </div>
        ${rulesCard(rules)}
      </div>`;
  };
  R.range = s => range(s.targets || [], s.rules, s.photos);

  R.bench = s => `
    <p class="sub">The head unit swap, start to finish</p>
    <div class="trio">${s.photos.map(p => pol(p)).join("")}</div>
    <ul class="builds">
      ${s.builds.map(b => `<li><b>${t(b.title)}</b><p>${t(b.detail)}${soon(b, "soon")}</p>${b.href ? `<a href="${esc(b.href)}">Write-up on williamcain.net ↗</a>` : ""}</li>`).join("")}
    </ul>`;

  R.pets = s => `
    <div class="pets">
      ${s.pets.map(p => `<div class="pet">${pol(p)}<div class="pet-tag"><b>${t(p.name)}${soon(p, "name soon")}</b><p>${t(p.about)}</p></div></div>`).join("")}
    </div>`;

  R.roll = s => `<div class="roll">${s.photos.map(p => pol(p)).join("")}</div>`;

  /* ---- the reviews (index.html and bend.html): every hobby reviewed on a five-star scale ---- */
  const WORDS = ["zero", "one", "two", "three", "four", "five"];
  const starWords = n => {
    const w = Math.floor(n), half = n - w >= .5;
    if (!w && half) return "half a star";
    return `${WORDS[w]}${half ? " and a half" : ""} star${w === 1 && !half ? "" : "s"}`;
  };
  const stars = (n, cls = "") => `<span class="stars ${cls}" style="--r:${+n || 0}" aria-hidden="true">★★★★★</span>`;
  const covers = ({ kind, items }) => `
    <ul class="covers covers-${esc(kind)}${items.length === 1 ? " one" : ""}" style="--n:${items.length}">
      ${items.map((c, i) => `
        <li class="cv" style="--tilt:${[-2, 1.5, -1, 2, -1.5][i % 5]}deg">
          <div class="cv-pic">
            <div class="cv-art"><img src="${esc(c.src || c.cover)}" alt="${esc(c.title)} cover" loading="lazy"></div>
            ${c.tag ? `<span class="cv-tag">${t(c.tag)}</span>` : ""}
          </div>
          <b>${t(c.title)}</b><span class="cv-sub">${t(c.sub)}</span>
        </li>`).join("")}
    </ul>`;
  const photoSet = (ps, layout) => {
    const kind = layout === "mosaic" ? "mosaic" : ps.length === 1 ? "solo" : ps.length === 2 ? "duo" : ps.length === 3 ? "trio" : ps.length === 4 ? "strip" : "roll";
    return `<div class="${kind}">${ps.map(p => pol(p)).join("")}</div>`;
  };
  const videos = vs => `
    <div class="duo vids${vs.length === 1 ? " one" : ""}">
      ${vs.map(v => `
        <figure class="pol cine vid">
          <a href="https://www.youtube.com/watch?v=${esc(v.id)}${v.start ? `&amp;t=${+v.start}s` : ""}" target="_blank" rel="noopener">
            <img src="${esc(v.still)}" alt="${esc(v.alt)}" loading="lazy"><span class="play" aria-hidden="true"></span>
          </a>
          <figcaption>${t(v.label)} ↗</figcaption>
        </figure>`).join("")}
    </div>`;
  const projects = ls => `
    <ul class="builds" style="--n:${Math.min(ls.length, 4)}">
      ${ls.map(b => `<li><b>${t(b.title)}</b><p>${t(b.detail)}</p>${b.href ? `<a href="${esc(b.href)}">On williamcain.net ↗</a>` : ""}</li>`).join("")}
    </ul>`;

  function review(s, i) {
    const n = s.photos ? s.photos.length : 0;
    // small things sit next to the writing; big things go underneath it
    const side = [], below = [];
    if (n) (n <= 2 && s.layout !== "row" ? side : below).push(photoSet(s.photos, s.layout));
    if (s.covers) (s.covers.items.length === 1 ? side : below).push(covers(s.covers));
    if (s.code) side.push(`<pre class="code" aria-label="Terminal"><code>${esc(s.code)}</code></pre>`);
    if (s.races) below.push(races(s.races));
    if (s.targets) below.push(range(s.targets, s.rules || []));
    else if (s.rules) side.push(rulesCard(s.rules));
    if (s.videos) below.push(videos(s.videos));
    if (s.list) below.push(projects(s.list));
    if (s.link) below.push(`<div class="sec-cta"><a class="btn" href="${esc(s.link.href)}">${t(s.link.label)} <span aria-hidden="true">↗</span></a></div>`);
    const it = s.it || s.title.charAt(0).toLowerCase() + s.title.slice(1);
    return `
    <section class="sec rev" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-h">
      <div class="wrap">
        <header class="rev-head">
          <p class="rev-no">${esc(D.me.plate)}-${String(i + 2).padStart(2, "0")}</p>
          <h2 id="${esc(s.id)}-h">${t(s.title)}</h2>
          <p class="rev-rating">${stars(s.stars)}<span class="sr">${esc(s.stars)} out of 5 stars</span>${s.draft ? `<span class="soon">draft</span>` : ""}</p>
        </header>
        <div class="rev-top${side.length ? "" : " solo-text"}">
          <div class="rev-text">
            ${s.review.map(p => `<p>${t(p)}</p>`).join("")}
            <p class="verdict">I give ${t(it)} ${starWords(s.stars)}.</p>
          </div>
          ${side.length ? `<div class="rev-side${side.length === 2 && s.covers ? " pair" : ""}">${side.join("")}</div>` : ""}
        </div>
        ${below.length ? `<div class="rev-more">${below.join("")}</div>` : ""}
      </div>
    </section>`;
  }

  const SECS = REVIEWS ? D.reviews : D.sections;
  $("#sections").innerHTML = REVIEWS ? D.reviews.map(review).join("") : D.sections.map(s => `
    <section class="sec sec-${esc(s.kind)}" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-h">
      <div class="wrap">
        <header class="sec-head"><h2 id="${esc(s.id)}-h">${t(s.title)}</h2>${s.note ? `<p class="note-line">${t(s.note)}</p>` : ""}</header>
        ${(R[s.kind] || (() => ""))(s)}
      </div>
    </section>`).join("");

  $("#navLinks").innerHTML = SECS.map(s => `<a href="#${esc(s.id)}">${t(s.nav || s.title)}</a>`).join("");

  $("#foot").innerHTML = `
    <div class="wrap">
      <p class="foot-sign">${t(D.signoff)}</p>
      <div class="foot-links">
        <a class="btn btn-orange" href="${esc(D.me.strava)}" target="_blank" rel="noopener">Strava ↗</a>
        <a class="btn" href="${esc(D.me.main)}">williamcain.net</a>
        <a class="btn btn-ghost" href="mailto:${esc(D.me.email)}">${esc(D.me.email)}</a>
      </div>
      <p class="foot-small">© ${new Date().getFullYear()} ${t(D.me.name)} · <button type="button" id="logout">log out and watch the intro again</button></p>
    </div>`;

  // nav: highlight the section you're in
  const links = $$("#navLinks a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$(".sec").forEach(s => io.observe(s));
  }

  // photo viewer
  const viewer = $("#viewer"), vimg = $("#viewerImg");
  document.addEventListener("click", e => {
    const z = e.target.closest("[data-zoom]");
    if (!z) return;
    e.preventDefault();
    vimg.src = z.dataset.zoom; vimg.alt = z.querySelector("img")?.alt || "";
    viewer.showModal();
  });
  viewer.addEventListener("click", () => viewer.close());

  // clips: the button pauses and plays. "held" means someone paused it, so nothing restarts it.
  document.addEventListener("click", e => {
    const b = e.target.closest(".live-btn");
    if (!b) return;
    const fig = b.closest(".live"), v = $("video", fig), hold = !fig.classList.contains("held");
    fig.classList.toggle("held", hold);
    b.setAttribute("aria-label", `${hold ? "Play" : "Pause"} the clip`);
    if (hold) v.pause(); else v.play().catch(() => {});
  });

  /* =========================================================================
     2. THE LOGIN TERMINAL
     ========================================================================= */
  const root = document.documentElement, gate = $("#gate");
  const L = D.login;
  const outside = [$("#site"), $("#nav"), $("#foot"), $("#table")].filter(Boolean);
  const landTheme = CLASSIFIED ? "#1d2023" : "#d9ecff";
  const theme = c => $('meta[name="theme-color"]').setAttribute("content", c);

  // "log out": forget the login and start over from the terminal
  $$("#logout, [data-logout]").forEach(b => b.addEventListener("click", () => {
    try { sessionStorage.removeItem("life-in"); } catch (e) {}
    history.replaceState(null, "", location.pathname);
    location.reload();
  }));

  if (!root.classList.contains("locked")) { theme(landTheme); return; }   // already logged in this visit

  outside.forEach(el => el.inert = true);
  $("#noteUser").textContent = L.user;
  $("#notePass").textContent = L.pass;

  const out = $("#termOut"), form = $("#termForm"), input = $("#termInput"), prompt = $("#termPrompt"), note = $("#note");
  const line = (html = "") => { const p = document.createElement("p"); p.innerHTML = html; out.appendChild(p); $("#term").scrollTop = 1e6; return p; };
  const fast = REDUCED ? 0 : 1;
  let stage = "user", username = "", busy = false, fails = 0, finished = false;

  async function typeInto(p, text, prefix = "", speed = 45) {
    const cur = CLASSIFIED ? '<span class="cursor"></span>' : "";
    for (let i = 1; i <= text.length; i++) {
      p.innerHTML = prefix + esc(text.slice(0, i)) + cur;
      await sleep(speed * fast * (CLASSIFIED ? .45 + Math.random() * 1.1 : 1));
    }
  }

  // the classified version: a plain Arch console. A block cursor that follows what you type,
  // and nothing shown while typing the password, like a real tty.
  if (CLASSIFIED) {
    const size = () => { input.style.width = (stage === "pass" ? 0 : input.value.length) + "ch"; };
    input.addEventListener("input", size);
    new MutationObserver(size).observe(input, { attributes: true, attributeFilter: ["type"] });
    size();
  }

  async function bootClassified() {
    const early = [
      ":: running early hook [udev]",
      "Starting systemd-udevd version 256.7-1-arch",
      ":: running hook [udev]",
      ":: Triggering uevents...",
      ":: performing fsck on '/dev/nvme0n1p2'",
      "/dev/nvme0n1p2: clean, 412318/15269888 files, 8211936/61049344 blocks",
      ":: mounting '/dev/nvme0n1p2' on real root",
      ":: running cleanup hook [udev]",
    ];
    for (const l of early) { line(esc(l)); await sleep(45 * fast); }
    line("");
    line(`Welcome to <span class="cyan">Arch Linux</span>!`);
    line("");
    const units = [
      ["Created slice", "Slice /system/getty"], ["Started", "Journal Service"],
      ["Started", "Rule-based Manager for Device Events and Files"], ["Reached target", "Local File Systems"],
      ["Started", "Network Manager"], ["Reached target", "Network"], ["Started", "User Login Management"],
      ["Started", "Getty on tty1"], ["Reached target", "Multi-User System"],
    ];
    for (const [verb, what] of units) {
      line(`[  <span class="ok">OK</span>  ] ${esc(verb)} <span class="bold">${esc(what)}</span>.`);
      await sleep(60 * fast);
    }
    line("");
    line("Arch Linux 6.12.1-arch1-1 (tty1)");
    line("");
    form.hidden = false;
    input.focus({ preventScroll: true });
  }

  async function boot() {
    if (CLASSIFIED) return bootClassified();
    const lines = [
      `<span class="dim">:: running early hook [udev]</span>`,
      `[  <span class="ok">OK</span>  ] Started <span class="bold">Journal Service</span>.`,
      `[  <span class="ok">OK</span>  ] Mounted <span class="bold">/home/${esc(L.user)}</span>.`,
      `[  <span class="ok">OK</span>  ] Started <span class="bold">Red Bull Daemon</span>.`,
      `[  <span class="ok">OK</span>  ] Started <span class="bold">Strava Sync</span>.`,
      `[  <span class="ok">OK</span>  ] Reached target <span class="bold">Off The Clock</span>.`,
      ``,
      `Arch Linux 6.12.1-arch1-1 (tty1)`,
      ``,
    ];
    for (const l of lines) { line(l); await sleep(110 * fast); }
    form.hidden = false;
    input.focus({ preventScroll: true });
  }

  function ask(which) {
    stage = which;
    prompt.textContent = which === "user" ? `${L.host} login:` : "Password:";
    input.type = which === "user" ? "text" : "password";
    input.value = "";
    input.setAttribute("aria-label", which === "user" ? "Username" : "Password");
    input.focus({ preventScroll: true });
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (busy) return;
    const v = input.value.trim();
    if (stage === "user") {
      line(`${esc(L.host)} login: ${esc(v)}`);
      username = v;
      return ask("pass");
    }
    line("Password:");
    busy = true; form.hidden = true;
    await sleep(500 * fast);
    if (username.toLowerCase() === L.user.toLowerCase() && v === L.pass) return enter();
    fails++;
    line(""); line(`<span class="red">Login incorrect</span>`); line("");
    note.classList.remove("nudge"); void note.offsetWidth; note.classList.add("nudge");
    if (fails >= 2) line(`<span class="dim">hint: check the sticky note</span>`);
    busy = false; form.hidden = false; ask("user");
  });

  // tapping the sticky note types the login in for you
  let autofilling = false;
  note.addEventListener("click", async () => {
    if (autofilling || busy || form.hidden) return;
    autofilling = true;
    if (stage === "user") {
      input.value = ""; for (const c of L.user) { input.value += c; await sleep(70 * fast); }
      form.requestSubmit();
      await sleep(300 * fast);
    }
    input.value = ""; for (let i = 0; i < L.pass.length; i++) { input.value += L.pass[i]; await sleep(70 * fast); }
    form.requestSubmit();
    autofilling = false;
  });

  // tapping anywhere on the terminal brings the keyboard up
  $("#term").addEventListener("click", () => { if (!form.hidden) input.focus({ preventScroll: true }); });
  $("#skipIntro").addEventListener("click", () => finish());
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("locked")) finish(); });

  // after logging in: list the files, try to open them, and the terminal gives out
  async function enterClassified(ps1) {
    const ls = ["front-page"].concat(SECS.map(x => x.id)).map(n => n + ".pdf").sort();
    const cmd = line();
    await typeInto(cmd, "ls classified/", ps1, 70);
    await sleep(380 * fast);
    cmd.innerHTML = ps1 + "ls classified/";
    const probe = line("0000000000"), range = document.createRange();
    range.selectNodeContents(probe);
    const chW = range.getBoundingClientRect().width / 10;
    probe.remove();
    const w = Math.max(...ls.map(n => n.length)) + 2;
    const cols = Math.max(1, Math.floor((out.clientWidth / (chW || 9) + 2) / w)), rows = Math.ceil(ls.length / cols);
    for (let r = 0; r < rows; r++) {
      let row = "";
      for (let c = 0; c < cols; c++) { const n = ls[c * rows + r]; if (n) row += n.padEnd(w); }
      line(esc(row.trimEnd()));
    }
    await sleep(700 * fast);
    const cmd2 = line();
    await typeInto(cmd2, "xdg-open classified/", ps1, 70);
    await sleep(420 * fast);
    cmd2.innerHTML = ps1 + "xdg-open classified/";
    await sleep(900 * fast);
    line("Segmentation fault (core dumped)");
    await sleep(500 * fast);
  }

  async function enter() {
    const when = new Date().toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
    if (CLASSIFIED) {
      const d = new Date(Date.now() - 1000 * 60 * 60 * 19), two = n => String(n).padStart(2, "0");
      const day = d.toLocaleDateString("en-US", { weekday: "short" }), mon = d.toLocaleDateString("en-US", { month: "short" });
      line(`Last login: ${day} ${mon} ${String(d.getDate()).padStart(2)} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())} on tty1`);
    } else { line(""); line(`Last login: ${esc(when)} on tty1`); }
    const cmd = line();
    const ps1 = CLASSIFIED ? `[${esc(L.user)}@${esc(L.host)} ~]$ ` : `[<span class="ok">${esc(L.user)}@${esc(L.host)}</span> <span class="blue">~</span>]$ `;
    await sleep((CLASSIFIED ? 900 : 400) * fast);
    if (CLASSIFIED) {
      cmd.remove();
      await enterClassified(ps1);
      if (REDUCED) return finish();
      gate.classList.add("shake");
      await sleep(700);
      return shatter();
    }
    await typeInto(cmd, "startx --reality", ps1, 55);
    await sleep(350 * fast);

    const bar = line(), log = [
      "mounting /home/william/races", "syncing strava: 5 races", "dusting off the record player", "loading save files",
      "finding the remote", "reading the range rules", "heating up the soldering iron", "feeding the crew", "importing the camera roll",
    ];
    const W = 24;
    for (let k = 0; k <= 100; k += 4) {
      const n = Math.round(k / 100 * W);
      bar.innerHTML = `<span class="bar-line">loading reality [${"#".repeat(n)}${"·".repeat(W - n)}] ${String(k).padStart(3)}%</span>`;
      if (k % 12 === 0 && log.length) line(`  <span class="dim">${esc(log.shift())} ...</span> <span class="ok">ok</span>`);
      await sleep(70 * fast);
    }
    await sleep(300 * fast);
    line(""); line(`<span class="red">reality.sys: segmentation fault (core dumped)</span>`);
    line(`<span class="red">kernel panic: can't keep pretending this is a terminal</span>`);
    await sleep(250 * fast);
    if (REDUCED) return finish();
    gate.classList.add("shake");
    await sleep(700);
    await shatter();
  }

  /* ---- reality breaking: the terminal falls apart, the site comes through ---- */
  function tear() {
    const d = document.createElement("div");
    d.className = "tear";
    Object.assign(d.style, { left: Math.random() * 70 + "vw", top: Math.random() * 100 + "vh", width: 20 + Math.random() * 60 + "vw", height: 8 + Math.random() * 60 + "px" });
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 90 + Math.random() * 120);
  }
  async function glitch(n = 3) {
    for (let i = 0; i < n && !finished; i++) {
      root.classList.add("glitch"); tear(); tear();
      await sleep(70 + Math.random() * 90);
      root.classList.remove("glitch");
      await sleep(40 + Math.random() * 120);
    }
  }

  async function shatter() {
    root.classList.add("s0");
    theme("#0b0f14");
    const N = innerWidth < 700 ? 10 : 16, shards = [];
    const term = $("#term"), scroll = term.scrollTop;
    for (let i = 0; i < N; i++) {
      const sh = document.createElement("div");
      sh.className = "shard";
      sh.setAttribute("aria-hidden", "true");
      const a = (i / N) * 100, b = ((i + 1) / N) * 100;
      sh.style.clipPath = `inset(${a}% 0 ${100 - b}% 0)`;
      const tc = term.cloneNode(true), nc = note.cloneNode(true);
      [tc, nc, ...tc.querySelectorAll("[id]"), ...nc.querySelectorAll("[id]")].forEach(el => el.removeAttribute("id"));
      sh.append(tc, nc);
      document.body.appendChild(sh);
      tc.scrollTop = scroll;
      shards.push(sh);
    }
    gate.style.visibility = "hidden";
    const anims = shards.map((sh, i) => {
      const dx = (Math.random() - .5) * 120, rot = (Math.random() - .5) * 16, delay = Math.random() * 700 + (i % 3) * 90;
      return sh.animate([
        { transform: "translate(0, 0)" },
        { transform: `translate(${dx}px, 0)`, offset: .25 },
        { transform: `translate(${-dx * .4}px, 3vh)`, offset: .4 },
        { transform: `translate(${dx * .3}px, 115vh) rotate(${rot}deg)` },
      ], { duration: 1100 + Math.random() * 500, delay, easing: "cubic-bezier(.55, 0, .8, .4)", fill: "forwards" }).finished;
    });
    glitch(6);
    await Promise.all(anims).catch(() => {});
    shards.forEach(s => s.remove());
    if (finished) return;

    // the site settles: raw text, then paper, then type, then colour
    await sleep(350);
    await glitch(2); root.classList.replace("s0", "s1"); theme(CLASSIFIED ? "#1d2023" : "#fffdf8");
    await sleep(550);
    await glitch(2); root.classList.replace("s1", "s2");
    await sleep(550);
    await glitch(3); root.classList.remove("s2");
    finish();
  }

  function finish() {
    if (finished) return;
    finished = true;
    $$(".shard, .tear").forEach(el => el.remove());
    root.classList.remove("locked", "s0", "s1", "s2", "glitch");
    gate.classList.remove("shake");
    outside.forEach(el => el.inert = false);
    theme(landTheme);
    try { sessionStorage.setItem("life-in", "1"); } catch (e) {}
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && !CLASSIFIED) target.scrollIntoView();
    else ($("#table h1") || $("#hero-h")).focus({ preventScroll: true });
  }

  boot();
})();
