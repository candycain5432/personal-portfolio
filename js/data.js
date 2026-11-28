/* ============================================================================
   data.js: everything on the page comes from here.

   - Straight quotes are fine; the page curls them.
   - Anything with `soon: true` shows a little "filling this in soon" tag.
     Fill in the real details, then delete the `soon: true` line.
   - Photos go in assets/img/ (run tools/photo.py on phone photos first: it
     strips the GPS location and resizes them).
   ========================================================================== */

window.LIFE = {

  me: {
    name: "William Cain",
    first: "William",
    email: "contact@williamcain.net",
    main: "https://williamcain.net",
    strava: "https://www.strava.com/athletes/140245998",
    plate: "864",            // race plate number
  },

  /* ---------- 1. the front page (a newspaper) ---------- */
  front: {
    paper: "The Cain Gazette",
    edition: "Late edition",
    price: "One Red Bull",
    lead: {
      kicker: "Sports",
      headline: "Local rider passes 51 people in one race",
      deck: "Started 82nd at Browns Creek. Finished 31st. Full results on page 2.",
      href: "#nica",
    },
    photoCaption: "Pictured: the subject, standing near an airplane, as usual.",
    intro: [
      "Hi, I'm William. My other site, williamcain.net, is the serious one: code, gadgets, and projects.",
      "This one is everything else. The races, the music on repeat, the games, the shows, the fish that got away, the cards, the circuits, and the animals who run the house.",
    ],
    briefs: [
      { headline: "Cat supervises Linux install, asks for credit", href: "#pets" },
      { headline: "Breadboard lights up again; nobody is surprised", href: "#ee" },
      { headline: "Five cards dealt face down on page 8", href: "#poker" },
    ],
    forecast: "Blue skies and tailwinds",
    classified: "WANTED: people to ride, fish, or play cards with. Inquire on the last page.",
  },

  /* ---------- 2. NICA mountain bike racing ---------- */
  nica: {
    season: "2026",
    category: "JV2",
    // Numbers come straight from Strava. `place`/`start`/`field` are optional.
    races: [
      { name: "Browns Creek", where: "Elizabethtown, NC", date: "2026-03-01", mi: 9.64, ft: 518, top: 23.9,
        start: 82, place: 31, field: 109, laps: ["20:04", "20:00"], results: "https://my.raceresult.com/382942/" },
      { name: "Tryon", where: "Polk County, NC", date: "2026-03-15", mi: 6.61, ft: 614, top: 24.4 },
      { name: "Mayodan", where: "Mayodan, NC", date: "2026-03-29", mi: 9.05, ft: 522, top: 21.4 },
      { name: "Dark Mountain", where: "W. Kerr Scott Reservoir, NC", date: "2026-04-12", mi: 7.54, ft: 544, top: 24.2, prs: 34 },
      { name: "Championship", where: "Danville, VA", date: "2026-05-10", mi: 10.87, ft: 869, top: 33.3, prs: 17, champs: true },
    ],
    photos: [
      { src: "assets/img/mtb-race.webp", alt: "William racing his mountain bike past the course tape, plate on the bars" },
      { src: "assets/img/mtb-jump.webp", alt: "William in the air off a wooden jump in the woods" },
      { src: "assets/img/send-it.webp", full: "assets/img/send-it-full.webp", alt: "William launching off a dirt kicker between the trees" },
    ],
  },

  /* ---------- 3. music (a record store) ---------- */
  music: {
    // colors: [sleeve, accent]. note: the handwritten staff pick card.
    records: [
      { artist: "Artist", album: "Album on repeat", year: "", colors: ["#e8553a", "#f5d76e"], note: "The one I'd save in a fire.", soon: true },
      { artist: "Artist", album: "Riding playlist", year: "", colors: ["#1f6f8b", "#9be3ff"], note: "Goes in the headphones before every race.", soon: true },
      { artist: "Artist", album: "Late night pick", year: "", colors: ["#3b2a5a", "#ff8fd1"], note: "For coding at 1am.", soon: true },
      { artist: "Artist", album: "Car ride classic", year: "", colors: ["#2f6d3a", "#e7f59a"], note: "Sounds better through the new Pioneer.", soon: true },
      { artist: "Artist", album: "Guilty pleasure", year: "", colors: ["#c99a2e", "#2b2b2b"], note: "Don't judge.", soon: true },
    ],
  },

  /* ---------- 4. games (a save-select screen) ---------- */
  games: {
    // hours: rough hours played. rank: whatever fits the game.
    slots: [
      { title: "Roblox", platform: "PC", hours: "", rank: "Builder", take: "Where I learned Lua. I play it, and I make things in it.", genre: "Sandbox" },
      { title: "Game title", platform: "", hours: "", rank: "", take: "My most played game.", genre: "", soon: true },
      { title: "Game title", platform: "", hours: "", rank: "", take: "The one I keep coming back to.", genre: "", soon: true },
      { title: "Game title", platform: "", hours: "", rank: "", take: "Best one to play with friends.", genre: "", soon: true },
    ],
  },

  /* ---------- 5. shows (a TV channel guide) ---------- */
  shows: {
    listings: [
      { title: "Show title", genre: "Drama", stars: 5, note: "My all-time favorite.", colors: ["#ff7a00", "#ffd34d"], soon: true },
      { title: "Show title", genre: "Comedy", stars: 4, note: "Comfort show. Seen it more than once.", colors: ["#21a0a0", "#c8fff4"], soon: true },
      { title: "Show title", genre: "Sci-fi", stars: 4, note: "Watching this one right now.", colors: ["#6b3fa0", "#e0c3ff"], soon: true },
      { title: "Show title", genre: "Documentary", stars: 4, note: "Learned something every episode.", colors: ["#2d5d34", "#c6f0b5"], soon: true },
      { title: "Show title", genre: "Animated", stars: 5, note: "Rewatchable forever.", colors: ["#c0392b", "#ffd6cc"], soon: true },
    ],
  },

  /* ---------- 6. fishing (a catch log) ---------- */
  fishing: {
    biggest: { species: "Largemouth bass", inches: 0, where: "", soon: true },
    log: [
      { date: "", spot: "Local pond", species: "", bait: "", note: "Write the story here.", soon: true },
      { date: "", spot: "", species: "", bait: "", note: "", soon: true },
      { date: "", spot: "", species: "", bait: "", note: "", soon: true },
    ],
    // kind: spoon | crank | worm | popper | jig | spinner
    lures: [
      { kind: "worm", name: "Soft plastic worm", note: "Favorite lure goes here.", soon: true },
      { kind: "crank", name: "Crankbait", note: "", soon: true },
      { kind: "spinner", name: "Spinnerbait", note: "", soon: true },
      { kind: "popper", name: "Topwater popper", note: "", soon: true },
      { kind: "spoon", name: "Spoon", note: "", soon: true },
      { kind: "jig", name: "Jig", note: "", soon: true },
    ],
  },

  /* ---------- 7. shooting (range targets) ---------- */
  shooting: {
    rules: [
      "Treat every firearm as if it's loaded",
      "Always point it in a safe direction",
      "Finger off the trigger until you're ready to shoot",
      "Know your target and what's beyond it",
    ],
    // holes: [x, y] from the centre of the target, in rings (1 ring = 1 unit). Leave empty for a fresh target.
    targets: [
      { title: "Range day", gear: "Rifle / caliber", distance: "25 yd", group: "", note: "Best group so far.", holes: [[0.2, -0.1], [-0.3, 0.2], [0.1, 0.4], [0.5, 0.1], [-0.1, -0.4]], soon: true },
      { title: "Range day", gear: "Pistol / caliber", distance: "7 yd", group: "", note: "", holes: [[0.8, 0.6], [1.1, -0.4], [-0.6, 1.2], [0.2, 0.9], [-1.3, -0.2]], soon: true },
      { title: "Clays / other", gear: "Shotgun / gauge", distance: "", group: "", note: "", holes: [], soon: true },
    ],
  },

  /* ---------- 8. poker (five cards to flip) ---------- */
  poker: {
    game: "Texas hold'em",
    // r: rank, s: suit (♠ ♥ ♦ ♣)
    cards: [
      { r: "A", s: "♠", title: "Favorite hand", text: "Write it here.", soon: true },
      { r: "K", s: "♠", title: "Best story", text: "The hand everyone still talks about.", soon: true },
      { r: "Q", s: "♠", title: "House rule", text: "", soon: true },
      { r: "J", s: "♠", title: "Biggest bluff", text: "", soon: true },
      { r: "10", s: "♠", title: "Who I play with", text: "", soon: true },
    ],
  },

  /* ---------- 9. electrical engineering (a blueprint) ---------- */
  ee: {
    // part: what draws on the breadboard (radar | sensor | radio | mystery)
    builds: [
      { id: "wall-r", part: "radar", title: "WALL·R", sub: "Ultrasonic radar", status: "Built",
        specs: [["Board", "Arduino"], ["Sensor", "HC-SR04 on a servo"], ["Output", "OLED, buzzer, WiFi dashboard"], ["Docs", "Full engineering PDF"]],
        note: "Sweeps like a real radar and beeps when something gets close.", href: "https://williamcain.net/#p-wall-r" },
      { id: "plant", part: "sensor", title: "Plant Monitor", sub: "UNO R4 WiFi", status: "Built",
        specs: [["Board", "Arduino UNO R4 WiFi"], ["Sensors", "Soil moisture + light"], ["ADC", "14-bit, calibrated"], ["Memory", "Calibration in EEPROM"]],
        note: "Tells me when the plant is thirsty, before the plant tells me.", href: "https://williamcain.net/#p-plant-monitor" },
      { id: "radio", part: "radio", title: "Head unit swap", sub: "Car audio", status: "Installed",
        specs: [["Out", "Stock radio"], ["In", "Pioneer head unit"], ["Work", "Wiring harness, dash kit"], ["Result", "It works. Mostly on purpose."]],
        note: "Took the dash apart, wired in a Pioneer, put it all back together." },
      { id: "next", part: "mystery", title: "Next build", sub: "On the bench", status: "Planning",
        specs: [["Board", "?"], ["Parts", "?"]], note: "Whatever I'm building next goes here.", soon: true },
    ],
  },

  /* ---------- 10. pets (passports) ---------- */
  pets: [
    { name: "Name", species: "Cat", breed: "Calico", role: "Linux install supervisor",
      src: "assets/img/kali-cat.webp", full: "assets/img/kali-cat-full.webp", alt: "A calico cat sitting in front of a screen showing the Kali Linux installer",
      stats: [["Naps", 10], ["Supervision", 9], ["Laptop sitting", 10]], soon: true },
    { name: "Name", species: "Dog", breed: "Very fluffy", role: "Very important",
      src: "assets/img/puppy.webp", full: "assets/img/puppy-full.webp", alt: "William holding a tiny black and white puppy",
      stats: [["Zoomies", 10], ["Cuddles", 9], ["Shoe chewing", 7]], soon: true },
  ],

  /* ---------- 11. everything else (stickers on a cooler) ---------- */
  stickers: [
    { front: "Red Bull powered", style: "can", back: "Runs on Red Bull. The fridge has opinions about this." },
    { front: "RDU plane spotter", style: "round", back: "I take my camera to the airport and shoot planes on final.", href: "https://williamcain.net/#photos" },
    { front: "Future pilot", style: "wings", back: "Working toward my FAA pilot certificate, so I can fly the planes I photograph." },
    { front: "Arch btw", style: "arch", back: "Yes, I use Arch. Yes, I'm going to mention it." },
    { front: "The quieter you become…", style: "dark", back: "…the more you are able to hear. The Kali Linux motto, and my favorite quote." },
    { front: "Philosophy nerd", style: "oval", back: "Free will, ethics, and thought experiments.", href: "https://williamcain.net/#philosophy" },
    { front: "3D animation", style: "rect", back: "I animate in 3D, frame by frame.", href: "https://williamcain.net/#animation" },
    { front: "Arches NP", style: "badge", back: "Hiked Arches National Park. Shot it in raw." },
    { front: "Post-ride Chick-fil-A", style: "round", back: "The correct way to end a ride." },
  ],

  signoff: "Blue skies and tailwinds.",
};
