# personal-portfolio

The personal side of William Cain, at [life.williamcain.net](https://life.williamcain.net).
The professional one is [williamcain.net](https://williamcain.net), and this site uses the same
look: the same colours, fonts, tape and polaroids.

## How it works

1. **The login.** The page opens as an Arch Linux terminal with a login prompt. A sticky note
   on the side has the username and password (tap the note and it types them in for you).
   Esc or "skip intro" goes straight to the site.
2. **Reality breaks.** After you log in, a loading bar runs, the terminal throws a
   "segmentation fault", shakes, and falls apart in strips. The site underneath shows up as raw
   terminal text, then glitches into paper, then real type, then full-colour photos.
3. **The site.** Normal sections like the main site, mostly photos: Racing, Music, Games,
   Shows, Range, Electronics, Pets, and a Camera roll.

Once you've logged in, the intro is skipped for the rest of that visit. The footer has a
"log out" button to watch it again. With reduced motion turned on, the breakdown is skipped.

Plain HTML, CSS and JavaScript. No build step, so it runs straight from GitHub Pages.

## Editing

Everything is in **`js/data.js`**. Straight quotes are fine there.

- `login`: the username and password (the sticky note shows whatever you put here).
- `hero`: the intro text and the three photos at the top.
- `sections`: one entry per section, in order. Each has an `id` (used in links), a `nav`
  label, a `title`, a handwritten `note`, and a `kind` that picks the layout.
- Anything with `soon: true` shows a small "filling this in soon" tag. Fill in the real
  details, then delete that line.
- **Music:** add a `cover` image to a record to replace the plain sleeve.
- **Shows:** add a `poster` image to replace the blank poster.
- **Racing:** Strava numbers per race. Add `start`, `place` and `field` for the
  "82nd → 31st" tag, like Browns Creek.
- **Range:** `holes` are `[x, y]` spots on the target, in rings from the centre.
- **Photos** anywhere: `src` (shown), `full` (opens when clicked), `caption`, `alt`, and a
  `shape` of `tall`, `wide` or `square`.

## Photos

Phone photos carry your GPS location. Run them through the tool first; it strips that,
fixes iPhone colours, and makes a small and a full-size copy in `assets/img/`:

```bash
pip install pillow pillow-heif
python3 tools/photo.py ~/Pictures/IMG_1234.HEIC fishing-trip --shape wide
```

Then point a `src` (and `full`) in `js/data.js` at the new files.

## Files

```
index.html        # the page shell: the terminal, the nav, and empty sections
css/styles.css    # the terminal, the glitch stages, and the site (main site colours and fonts)
js/data.js        # ← all the content
js/main.js        # builds the sections, runs the login and the breakdown
assets/fonts/     # Mona Sans, Source Serif 4, Gochi Hand, B612 Mono (SIL Open Font License)
assets/img/       # photos (mostly the same ones as the main site)
assets/logo.svg   # the WC logo from the main site
tools/photo.py    # gets a phone photo ready (and strips its location)
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Putting it live at life.williamcain.net

1. Merge into `main`.
2. In this repo: **Settings → Pages → Source: `main` / root**.
3. Wherever williamcain.net's DNS is managed, add a **CNAME** record: name `life`,
   value `candycain5432.github.io`.
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is ready.

The `CNAME` file in this repo already says `life.williamcain.net`.
