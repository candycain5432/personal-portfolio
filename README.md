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

### The other version: bend reality (`bend.html`)

A second front door to the same site, kept next to the terminal one to compare:

- You land on a table of polaroids. Each one is a live photo of a part of the site (the front
  page, racing, music, games, shows, the range, electronics, pets, the camera roll).
- Open one and it shows up like the photo viewer on the main site, with arrows and a caption,
  plus a **Bend reality** button.
- Press it and the photo zooms in until it fills the screen, and then it simply *is* the page.
  The photo is an exact copy of that spot, so there's no visible switch; it's as if the site was
  always there. Scroll and click around as normal.
- "Back to the photos" (bottom of the screen, or in the footer) does the reverse: the screen
  becomes a photo of exactly what you were looking at and zooms back out into the viewer.

The photos are made from the real page as it loads, so they always match `js/data.js`.
To make this version the main one, rename `bend.html` to `index.html` (and the current
`index.html` to something else).

### The combined version: classified (`classified.html`)

Both ideas in one, start to finish:

1. **The login.** A plain Arch Linux console: the real boot log, `life login:`, a blinking
   block cursor, and nothing shown while you type the password. Same sticky note. Once you're in,
   it runs `ls classified/` and `xdg-open classified/`, which segfaults.
2. **The glitch.** The terminal shakes and falls apart, and the files come through: first as raw
   green text, then paper, then full colour.
3. **The files.** A manila folder for every hobby, with a typed tab (`864-02  MOUNTAIN BIKING`),
   a paperclip, one CLASSIFIED stamp, its star rating, and a photo of that page of the site.
4. **Bend reality.** Open a file, press Bend reality, and the photo zooms in and cuts to the live
   site, the same as `bend.html`. "Back to the files" goes back the same way.
5. **The reviews.** In this version the site is a set of reviews, like John Green's
   *The Anthropocene Reviewed*: every hobby gets a short review and a rating out of five, ending
   with "I give mountain biking four and a half stars." Eighteen of them: mountain biking, F1,
   shooting, 3D animation, developing, gaming, photography, plane spotting, flying, engineering,
   working on cars, reading, music, shows, poker, Red Bull, Arch Linux and the pets.

To watch the whole intro again, press **log out** (top right of the files, or in the site's
footer), or just close the tab and open the link again.

Plain HTML, CSS and JavaScript. No build step, so it runs straight from GitHub Pages.

## Editing

Everything is in **`js/data.js`**. Straight quotes are fine there.

- `login`: the username and password (the sticky note shows whatever you put here).
- `hero`: the intro text and the three photos at the top.
- `sections`: one entry per section, in order (the terminal and bend versions). Each has an
  `id` (used in links), a `nav` label, a `title`, a handwritten `note`, and a `kind` that
  picks the layout.
- `reviews`: the reviews (the classified version). Each has an `id`, `nav`, `title`, `stars`
  (half stars are fine: `3.5`), and `review` (a list of paragraphs). The last line, "I give ___
  N stars.", is written for you; set `it` if the name in it should be something other than the
  title in lower case. Then add any of `photos`, `covers`, `races`, `targets` + `rules`,
  `videos`, `list` (projects), `link` or `code`, and the layout sorts itself out.
- **The reviews are drafts.** Claude wrote them from what it knew; each one has
  `draft: true`, which shows a small "draft" tag. Rewrite it in your words, fix the stars, then
  delete `draft: true`.
- `ALBUMS`, `GAMES`, `SHOWS`, `BOOKS` (top of the file): the covers, shared by both lists. A
  game's `tag` puts a sticker on its cover ("Better than you").
- Anything with `soon: true` shows a small "filling this in soon" tag. Fill in the real
  details, then delete that line.
- **Racing:** Strava numbers per race. Add `start`, `place` and `field` for the
  "82nd → 31st" tag, like Browns Creek.
- **Range:** `holes` are `[x, y]` spots on the target, in rings from the centre.
- **Photos** anywhere: `src` (shown), `full` (opens when clicked), `caption`, `alt`, and a
  `shape` of `tall`, `wide`, `square`, `story` (a tall phone video) or `cine` (16:9).
- **Clips:** a photo with `clip: "assets/img/….mp4"` is a short looping video with no sound
  (`src` is its first frame). It has a pause button, and stays paused for anyone with
  "reduce motion" turned on. In the bend versions, a photo of the page shows the clip's frame,
  and bending into it carries on from that frame.
- **Videos** (YouTube): `id`, `label`, a `still` image, and an optional `start` in seconds.

## Photos

Phone photos carry your GPS location. Run them through the tool first; it strips that,
fixes iPhone colours, and makes a small and a full-size copy in `assets/img/`:

```bash
pip install pillow pillow-heif
python3 tools/photo.py ~/Pictures/IMG_1234.HEIC fishing-trip --shape wide
```

Then point a `src` (and `full`) in `js/data.js` at the new files.

GIFs and short phone videos work the same way and come out as a clip (an MP4 of about 2 MB at
most, with no sound and no location, plus its first frame as a `.webp`). That needs ffmpeg:

```bash
python3 tools/photo.py ~/Downloads/range.gif range-day
```

## Files

```
index.html        # the terminal version: the login, the nav, and empty sections
bend.html         # the bend-reality version (same content)
classified.html   # the combined version: terminal → case files → bend reality
css/styles.css    # the terminal, the glitch stages, and the site (main site colours and fonts)
css/bend.css      # the photo table, the viewer, and the bend
css/classified.css  # the plain console and the files
js/data.js        # ← all the content
js/main.js        # builds the sections, runs the login and the breakdown
js/bend.js        # the photo table and bending into the site
assets/fonts/     # Mona Sans, Source Serif 4, Gochi Hand, B612 Mono, Courier Prime (SIL Open Font License)
assets/img/       # photos (mostly the same ones as the main site)
assets/img/covers/  # covers: albums (iTunes), books (Open Library), shows (TVmaze), games (Steam, Xbox, Epic)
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
