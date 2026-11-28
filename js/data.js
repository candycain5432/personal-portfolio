/* ============================================================================
   data.js: everything on the page comes from here.

   - Straight quotes are fine; the page curls them.
   - Anything with `soon: true` shows a little "filling this in soon" tag.
     Fill in the real details, then delete the `soon: true` line.
   - Photos: `src` is the one on the page, `full` (optional) opens when clicked.
     New phone photos: run tools/photo.py first (it strips the GPS location).
   ========================================================================== */

window.LIFE = {

  me: {
    name: "William Cain",
    first: "William",
    email: "contact@williamcain.net",
    main: "https://williamcain.net",
    strava: "https://www.strava.com/athletes/140245998",
    plate: "864",
  },

  // the terminal you log into first. The sticky note shows these.
  login: {
    host: "life",
    user: "william",
    pass: "redbull",
  },

  hero: {
    hello: "hey! this is",
    title: "William, off the clock",
    sub: "Everything that isn't on GitHub: races, music, games, the range, the workbench, and the animals who run the house.",
    aside: "the code & projects live on",
    photos: [
      { src: "assets/img/coke.webp", full: "assets/img/coke-full.webp", caption: "summer + glass-bottle Coke",
        alt: "William and a friend holding glass bottles of Coke under a blue sky" },
      { src: "assets/img/overlook.webp", full: "assets/img/overlook-full.webp", caption: "up top",
        alt: "Pine trees growing out of a rocky summit above a sea of green forested hills" },
      { src: "assets/img/red-bull.webp", full: "assets/img/red-bull-full.webp", caption: "refuel stop",
        alt: "William and a friend taking a selfie, each holding up a can of Red Bull" },
    ],
  },

  sections: [
    {
      id: "racing", nav: "Racing", kind: "racing",
      title: "Race day",
      note: "NICA mountain biking, JV2, plate #864",
      // big photo first. shape: tall | wide | square
      photos: [
        { src: "assets/img/mtb-race.webp", caption: "race day, #864", shape: "tall",
          alt: "William racing his mountain bike past the course tape, plate on the bars" },
        { src: "assets/img/send-it.webp", full: "assets/img/send-it-full.webp", caption: "send it", shape: "square",
          alt: "William launching off a dirt kicker between the trees" },
        { src: "assets/img/mtb-jump.webp", caption: "airtime", shape: "wide",
          alt: "William in the air off a wooden jump in the woods" },
        { src: "assets/img/ride-crew.webp", full: "assets/img/ride-crew-full.webp", caption: "the ride crew", shape: "wide",
          alt: "Four friends sitting on a curb with their mountain bikes and drinks" },
        { src: "assets/img/bike-rack.webp", full: "assets/img/bike-rack-full.webp", caption: "loaded up", shape: "wide",
          alt: "Three mountain bikes on a rack on the back of a black hatchback" },
      ],
      // Numbers come straight from Strava. Add start / place / field for the "+places" tag.
      races: [
        { name: "Browns Creek", date: "2026-03-01", mi: 9.64, ft: 518, start: 82, place: 31, field: 109 },
        { name: "Tryon", date: "2026-03-15", mi: 6.61, ft: 614 },
        { name: "Mayodan", date: "2026-03-29", mi: 9.05, ft: 522 },
        { name: "Dark Mountain", date: "2026-04-12", mi: 7.54, ft: 544, prs: 34 },
        { name: "Championship", date: "2026-05-10", mi: 10.87, ft: 869, prs: 17, champs: true },
      ],
    },

    {
      id: "music", nav: "Music", kind: "music",
      title: "On repeat",
      note: "what's in my headphones",
      // cover: an album cover image (optional). Without one, a plain sleeve is drawn.
      records: [
        { album: "Album title", artist: "Artist", cover: "", color: "#ff5a1f", soon: true },
        { album: "Album title", artist: "Artist", cover: "", color: "#1f4fc4", soon: true },
        { album: "Album title", artist: "Artist", cover: "", color: "#ffc928", soon: true },
        { album: "Album title", artist: "Artist", cover: "", color: "#13703a", soon: true },
        { album: "Album title", artist: "Artist", cover: "", color: "#15202b", soon: true },
      ],
    },

    {
      id: "games", nav: "Games", kind: "games",
      title: "Save files",
      note: "what I'm playing, usually with these guys",
      photos: [
        { src: "assets/img/friends.webp", full: "assets/img/friends-full.webp", caption: "the crew",
          alt: "Four friends taking a selfie at night in front of tall hedges" },
        { src: "assets/img/tailgate.webp", full: "assets/img/tailgate-full.webp", caption: "tailgate crew",
          alt: "William and three friends taking a selfie at night in front of an open car hatch" },
      ],
      games: [
        { title: "Roblox", detail: "where I learned Lua. I play it and I build in it." },
        { title: "Game title", detail: "most played", soon: true },
        { title: "Game title", detail: "the one I keep coming back to", soon: true },
        { title: "Game title", detail: "best with friends", soon: true },
      ],
    },

    {
      id: "shows", nav: "Shows", kind: "shows",
      title: "Watching",
      note: "one more episode",
      // poster: a poster image (optional). stars: out of 5.
      shows: [
        { title: "Show title", genre: "Drama", stars: 5, poster: "", color: "#e4dbff", soon: true },
        { title: "Show title", genre: "Comedy", stars: 4, poster: "", color: "#cfe5ff", soon: true },
        { title: "Show title", genre: "Sci-fi", stars: 4, poster: "", color: "#c8f0da", soon: true },
        { title: "Show title", genre: "Documentary", stars: 4, poster: "", color: "#ffd9bf", soon: true },
      ],
    },

    {
      id: "range", nav: "Range", kind: "range",
      title: "Range day",
      note: "slow breathing, tight groups",
      rules: [
        "Treat every firearm as if it's loaded",
        "Always point it in a safe direction",
        "Finger off the trigger until you're ready to shoot",
        "Know your target and what's beyond it",
      ],
      // holes: [x, y] from the centre of the target, in rings. Leave empty for a fresh target.
      targets: [
        { title: "Rifle", detail: "Rifle, 25 yd", note: "best group so far", holes: [[0.2, -0.1], [-0.3, 0.2], [0.1, 0.4], [0.5, 0.1], [-0.1, -0.4]], soon: true },
        { title: "Pistol", detail: "Pistol, 7 yd", note: "", holes: [[0.8, 0.6], [1.1, -0.4], [-0.6, 1.2], [0.2, 0.9], [-1.3, -0.2]], soon: true },
      ],
    },

    {
      id: "bench", nav: "Electronics", kind: "bench",
      title: "On the bench",
      note: "solder, flash, repeat",
      // the head unit swap, start to finish
      photos: [
        { src: "assets/img/car-before.webp", full: "assets/img/car-before-full.webp", caption: "before",
          alt: "The car's stock radio" },
        { src: "assets/img/car-during.webp", full: "assets/img/car-during-full.webp", caption: "during",
          alt: "The dashboard taken apart with wires showing" },
        { src: "assets/img/car-after.webp", caption: "after: a Pioneer I wired in myself",
          alt: "The new Pioneer head unit installed in the dash" },
      ],
      builds: [
        { title: "WALL·R", detail: "Ultrasonic radar on an Arduino, with an OLED, a buzzer and a WiFi dashboard.", href: "https://williamcain.net/#p-wall-r" },
        { title: "Plant Monitor", detail: "Soil moisture and light on an UNO R4 WiFi, calibrated and saved to EEPROM.", href: "https://williamcain.net/#p-plant-monitor" },
        { title: "Head unit swap", detail: "Stock radio out, Pioneer in. Wiring harness, dash kit, and a lot of trim clips." },
        { title: "Next build", detail: "Whatever I'm building next.", soon: true },
      ],
    },

    {
      id: "pets", nav: "Pets", kind: "pets",
      title: "The crew",
      note: "the ones who actually run the house",
      pets: [
        { name: "Name", about: "Calico. Linux install supervisor.",
          src: "assets/img/kali-cat.webp", full: "assets/img/kali-cat-full.webp",
          alt: "A calico cat sitting in front of a screen showing the Kali Linux installer", soon: true },
        { name: "Name", about: "Very fluffy. Very important.",
          src: "assets/img/puppy.webp", full: "assets/img/puppy-full.webp",
          alt: "William holding a tiny black and white puppy", soon: true },
      ],
    },

    {
      id: "roll", nav: "Photos", kind: "roll",
      title: "Camera roll",
      note: "everything else",
      photos: [
        { src: "assets/img/arches-raw.webp", full: "assets/img/arches-raw-full.webp", caption: "Arches National Park, shot in raw", shape: "tall",
          alt: "A tall, thin sandstone arch against a deep blue sky at Arches National Park" },
        { src: "assets/img/chick-fil-a.webp", full: "assets/img/chick-fil-a-full.webp", caption: "post-ride Chick-fil-A", shape: "wide",
          alt: "Friends at a table covered in Chick-fil-A trays, with a mountain bike parked outside the window" },
        { src: "assets/img/winglet.webp", full: "assets/img/winglet-full.webp", caption: "winglet view", shape: "square",
          alt: "An airplane winglet over a sea of clouds" },
        { src: "assets/img/essentials.webp", full: "assets/img/essentials-full.webp", caption: "the essentials", shape: "wide",
          alt: "A mountain bike leaning against a tree beside a table with a helmet and a can of Red Bull" },
        { src: "assets/img/window-seat.webp", full: "assets/img/window-seat-full.webp", caption: "window seat", shape: "tall",
          alt: "Mountains and clouds seen from an airplane window" },
        { src: "assets/img/turret-arch.webp", full: "assets/img/turret-arch-full.webp", caption: "Turret Arch", shape: "wide",
          alt: "Turret Arch, a red sandstone arch in Arches National Park, under a deep blue sky" },
        { src: "assets/img/red-rock.webp", full: "assets/img/red-rock-full.webp", caption: "Arches National Park", shape: "tall",
          alt: "Tall red rock formations in Arches National Park against a bright blue sky" },
        { src: "assets/img/arches-arch.webp", full: "assets/img/arches-arch-full.webp", caption: "golden hour at Arches", shape: "wide",
          alt: "A wide sandstone arch glowing orange in the sun at Arches National Park" },
        { src: "assets/img/pysino.webp", full: "assets/img/pysino-full.webp", caption: "11pm, mid-build", shape: "wide",
          alt: "A monitor in a dark room showing code in an editor next to a terminal" },
      ],
    },
  ],

  signoff: "Blue skies and tailwinds.",
};
