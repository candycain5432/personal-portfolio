# personal-portfolio

The personal side of William Cain, at [life.williamcain.net](https://life.williamcain.net).
The professional one is [williamcain.net](https://williamcain.net), and this site uses the same
look: the same colours, fonts, tape, polaroids and stickers.

## The idea

The page is **one day, 6am to midnight**. Each hobby shows up at its time of day, the sky
behind the page goes from sunrise to night as you scroll, and the clock in the corner keeps
time. Tap the clock for "Today's schedule" to jump to any part of the day.

| Time | Moment | Try |
|---|---|---|
| 6:00 am | Wake-up crew (the pets, Red Bull #1) | |
| 7:30 am | Load up: the car stereo plays the albums | ⏮ ⏯ ⏭ or tap a track |
| 9:00 am | Race day: NICA plates from Strava | the Strava button |
| 11:30 am | Refuel | |
| 1:00 pm | Plane spotting | |
| 3:00 pm | Range day | tap a target to look closer |
| 5:00 pm | Workbench | tap a part on the breadboard |
| 7:00 pm | Squad up: games | |
| 9:00 pm | One more episode: shows | turn the TV knob or tap a show |
| 11:00 pm | Still up: the Kali quote and stickers | tap a sticker to flip it |
| 12:00 am | Lights out | |

Plain HTML, CSS and JavaScript. No build step, so it runs straight from GitHub Pages.

## Editing

Everything is in **`js/data.js`**. Straight quotes are fine there.

- `day` is the list of moments. Each has a `time` (24-hour, `"HH:MM"`), an `id` for links,
  a `title`, a handwritten `note`, and a `kind` that picks the card. Change the times and the
  sky and clock follow.
- Anything with `soon: true` shows a small "filling this in soon" tag. Fill in the real
  details, then delete that line.
- **Music** (the 7:30 car stereo): `album`, `artist` and a `note` for each record.
- **Races:** Strava numbers per race. Add `start`, `place` and `field` to show the "+places"
  pill, like Browns Creek.
- **Range:** `holes` are `[x, y]` spots on the target, in rings from the centre.
- **Workbench:** each build has a `part` (radar, sensor, radio, or mystery) for the drawing,
  and can have `photos`.
- **Games**, **shows** and **pets** are lists you can add to.
- **Stickers** (11pm): `front`, `back`, a pastel `color`, and an optional `href`.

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
index.html        # the page shell; the JS fills in the day
css/styles.css    # everything, using williamcain.net's colours and fonts
js/data.js        # ← all the content
js/main.js        # builds the day, moves the sky and clock, runs the interactive bits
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
