# personal-portfolio

The personal side of William Cain, at [life.williamcain.net](https://life.williamcain.net).
The professional one is [williamcain.net](https://williamcain.net).

Every section is its own little world with its own look, and the bar at the top dresses up
as whichever one you're in:

| # | Section | Looks like | Try |
|---|---|---|---|
| 1 | Front page | a newspaper, *The Cain Gazette* | the headlines and index link to each section |
| 2 | Racing | a NICA race-day poster with a number plate per race | stats come from Strava |
| 3 | Music | a record store crate and a turntable | arrows, swipe, or click a sleeve |
| 4 | Games | an arcade save-select screen | pick a save slot |
| 5 | Shows | a 90s cable channel guide | click a listing to change the channel |
| 6 | Fishing | a lake at dawn, a catch log, a tackle box | open the tackle box, pick a lure |
| 7 | Range | paper targets on a plywood board | tap a target to look closer |
| 8 | Poker | a felt table | flip all five cards |
| 9 | Electronics | a blueprint with a breadboard | tap a part for its spec sheet |
| 10 | Pets | pet passports | |
| 11 | Everything else | stickers on a cooler | tap a sticker to flip it |
| 12 | Sign-off | | |

Plain HTML, CSS and JavaScript. No build step, so it runs straight from GitHub Pages.

## Editing

Everything you'd want to change is in **`js/data.js`**. Straight quotes are fine there.

- Anything with `soon: true` shows a small "filling this in soon" tag. Fill in the real
  details, then delete that line.
- **Music:** each record has `artist`, `album`, `year`, two `colors` for the sleeve art, and
  a `note` for the handwritten staff-pick card.
- **Games:** `title`, `platform`, `hours`, `rank`, `genre`, and a one-line `take`.
- **Shows:** `title`, `genre`, `stars` (out of 5), a `note`, and two `colors` for the TV screen.
- **Racing:** each race has its Strava numbers. Add `start`, `place` and `field` to show
  the "+places" stamp, like Browns Creek.
- **Fishing:** `biggest.inches` sizes the fish on the tape measure (out of 30).
- **Range:** `holes` are `[x, y]` spots on the target, measured in rings from the centre.
- **Poker:** five cards, each with a rank, suit, title and text.
- **Electronics:** each build has a `part` (radar, sensor, radio, or mystery) for the drawing.
- **Pets:** name, species, breed, role, photo, and three silly stats out of 10.

## Photos

Phone photos carry your GPS location. Run them through the tool first; it strips that,
fixes iPhone colours, and makes a small and a full-size copy in `assets/img/`:

```bash
pip install pillow pillow-heif
python3 tools/photo.py ~/Pictures/IMG_1234.HEIC fishing-trip --shape wide
```

## Files

```
index.html              # the empty sections; the JS fills them in
css/base.css            # fonts, the shared bar, the sections menu, the photo viewer
css/<section>.css       # one stylesheet per section, so each look stays separate
js/data.js              # ← all the content
js/main.js              # shared helpers, the bar that changes per section, the menu
js/worlds/<section>.js  # each section's markup and interaction
assets/fonts/           # all self-hosted, SIL Open Font License
assets/img/             # photos
tools/photo.py          # gets a phone photo ready (and strips its location)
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

## Fonts

UnifrakturMaguntia, Anton, Old Standard TT, Big Shoulders, Big Shoulders Stencil,
Press Start 2P, VT323, Shrikhand, Caveat, Limelight, Architects Daughter, Fredoka,
Mona Sans, Gochi Hand and B612 Mono. All are under the SIL Open Font License.
