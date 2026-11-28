/* ============================================================================
   data.js: everything on the page comes from here.

   The page is one day, 6am to midnight. Each entry in `day` is a moment:
     time   "HH:MM" on a 24-hour clock (the sky and the clock follow it)
     id     used in links, e.g. life.williamcain.net/#race
     title  the big heading
     note   the handwritten line next to it
     kind   which kind of card to draw (pets, stereo, race, snap, planes,
            range, bench, games, shows, late, end)
   and then whatever that kind of card needs.

   - Straight quotes are fine; the page curls them.
   - Anything with `soon: true` shows a little "filling this in soon" tag.
     Fill in the real details, then delete the `soon: true` line.
   - New photos: run tools/photo.py on them first (it strips the GPS location).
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

  intro: {
    hello: "hey! this is",
    title: "William, off the clock",
    sub: "one day in my life,",        // followed by "6am → midnight"
    aside: "the code & projects live on", // followed by a link to williamcain.net
  },

  day: [
    {
      time: "06:00", id: "wake", kind: "pets",
      title: "Wake-up crew",
      note: "they eat before I do",
      pets: [
        { name: "Name", species: "Cat", breed: "Calico", role: "Linux install supervisor",
          src: "assets/img/kali-cat.webp", full: "assets/img/kali-cat-full.webp",
          alt: "A calico cat sitting in front of a screen showing the Kali Linux installer", soon: true },
        { name: "Name", species: "Dog", breed: "Very fluffy", role: "Very important",
          src: "assets/img/puppy.webp", full: "assets/img/puppy-full.webp",
          alt: "William holding a tiny black and white puppy", soon: true },
      ],
      fuel: { src: "assets/img/red-bull.webp", full: "assets/img/red-bull-full.webp", caption: "Red Bull #1",
        alt: "William and a friend taking a selfie, each holding up a can of Red Bull" },
    },

    {
      time: "07:30", id: "drive", kind: "stereo",
      title: "Load up, turn it up",
      note: "bikes on the rack, music on the Pioneer I installed myself",
      photo: { src: "assets/img/bike-rack.webp", full: "assets/img/bike-rack-full.webp", caption: "loaded up",
        alt: "Mountain bikes on a rack on the back of a car in a parking lot" },
      // the car stereo plays these. note: a line about each one.
      records: [
        { artist: "Artist", album: "Album on repeat", note: "The one I'd save in a fire.", soon: true },
        { artist: "Artist", album: "Pre-race hype", note: "Goes on before every race.", soon: true },
        { artist: "Artist", album: "Late night coding", note: "For 1am bug hunts.", soon: true },
        { artist: "Artist", album: "Road trip classic", note: "Windows down.", soon: true },
        { artist: "Artist", album: "Guilty pleasure", note: "Don't judge.", soon: true },
      ],
    },

    {
      time: "09:00", id: "race", kind: "race",
      title: "Race day",
      note: "NICA mountain biking, JV2, plate #864",
      season: "2026",
      category: "JV2",
      // Numbers come straight from Strava. Add start / place / field for the "+places" stamp.
      races: [
        { name: "Browns Creek", where: "Elizabethtown, NC", date: "2026-03-01", mi: 9.64, ft: 518, top: 23.9,
          start: 82, place: 31, field: 109, laps: ["20:04", "20:00"], results: "https://my.raceresult.com/382942/" },
        { name: "Tryon", where: "Polk County, NC", date: "2026-03-15", mi: 6.61, ft: 614, top: 24.4 },
        { name: "Mayodan", where: "Mayodan, NC", date: "2026-03-29", mi: 9.05, ft: 522, top: 21.4 },
        { name: "Dark Mountain", where: "W. Kerr Scott Reservoir, NC", date: "2026-04-12", mi: 7.54, ft: 544, top: 24.2, prs: 34 },
        { name: "Championship", where: "Danville, VA", date: "2026-05-10", mi: 10.87, ft: 869, top: 33.3, prs: 17, champs: true },
      ],
      photos: [
        { src: "assets/img/mtb-race.webp", caption: "race day, #864", alt: "William racing his mountain bike past the course tape, plate on the bars" },
        { src: "assets/img/send-it.webp", full: "assets/img/send-it-full.webp", caption: "send it", alt: "William launching off a dirt kicker between the trees" },
        { src: "assets/img/mtb-jump.webp", caption: "airtime", alt: "William in the air off a wooden jump in the woods" },
        { src: "assets/img/ride-crew.webp", full: "assets/img/ride-crew-full.webp", caption: "the ride crew", alt: "William and three friends on a curb with their bikes, holding drinks" },
      ],
    },

    {
      time: "11:30", id: "lunch", kind: "snap",
      title: "Refuel",
      note: "the correct way to end a ride",
      photo: { src: "assets/img/chick-fil-a.webp", full: "assets/img/chick-fil-a-full.webp", caption: "post-ride Chick-fil-A",
        alt: "Friends at a table covered in Chick-fil-A trays after a ride" },
    },

    {
      time: "13:00", id: "planes", kind: "planes",
      title: "Plane spotting",
      note: "camera out, watching the approach at RDU",
      photos: [
        { src: "assets/img/american-737.jpg", caption: "American 737", alt: "An American Airlines 737 climbing out over trees with fall colors" },
        { src: "assets/img/copa-737.jpg", caption: "Copa 737, wheels up", alt: "A Copa Airlines 737 just after takeoff" },
        { src: "assets/img/breeze-a220.jpg", caption: "Breeze A220", alt: "A Breeze Airways A220 against a blue sky" },
      ],
      more: { label: "the whole photo wall", href: "https://williamcain.net/#photos" },
    },

    {
      time: "15:00", id: "range", kind: "range",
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
        { title: "Rifle", gear: "Rifle / caliber", distance: "25 yd", group: "", note: "best group so far", holes: [[0.2, -0.1], [-0.3, 0.2], [0.1, 0.4], [0.5, 0.1], [-0.1, -0.4]], soon: true },
        { title: "Pistol", gear: "Pistol / caliber", distance: "7 yd", group: "", note: "", holes: [[0.8, 0.6], [1.1, -0.4], [-0.6, 1.2], [0.2, 0.9], [-1.3, -0.2]], soon: true },
        { title: "Next time", gear: "", distance: "", group: "", note: "fresh target", holes: [], soon: true },
      ],
    },

    {
      time: "17:00", id: "bench", kind: "bench",
      title: "Workbench",
      note: "solder, flash, repeat",
      // part: what gets drawn on the breadboard (radar | sensor | radio | mystery)
      builds: [
        { part: "radar", title: "WALL·R", sub: "Ultrasonic radar",
          specs: [["Board", "Arduino"], ["Sensor", "HC-SR04 on a servo"], ["Output", "OLED, buzzer, WiFi dashboard"], ["Docs", "Full engineering PDF"]],
          note: "Sweeps like a real radar and beeps when something gets close.", href: "https://williamcain.net/#p-wall-r" },
        { part: "sensor", title: "Plant Monitor", sub: "UNO R4 WiFi",
          specs: [["Board", "Arduino UNO R4 WiFi"], ["Sensors", "Soil moisture + light"], ["ADC", "14-bit, calibrated"], ["Memory", "Calibration in EEPROM"]],
          note: "Tells me when the plant is thirsty, before the plant does.", href: "https://williamcain.net/#p-plant-monitor" },
        { part: "radio", title: "Head unit swap", sub: "Car audio",
          specs: [["Out", "Stock radio"], ["In", "Pioneer head unit"], ["Work", "Wiring harness, dash kit"]],
          note: "Took the dash apart, wired in a Pioneer, put it all back together.",
          photos: [
            { src: "assets/img/car-before.webp", full: "assets/img/car-before-full.webp", caption: "before", alt: "The car's stock radio" },
            { src: "assets/img/car-during.webp", full: "assets/img/car-during-full.webp", caption: "during", alt: "The dashboard taken apart with wires showing" },
            { src: "assets/img/car-after.webp", caption: "after", alt: "The new Pioneer head unit installed in the dash" },
          ] },
        { part: "mystery", title: "Next build", sub: "On the bench",
          specs: [["Board", "?"], ["Parts", "?"]], note: "Whatever I build next goes here.", soon: true },
      ],
    },

    {
      time: "19:00", id: "games", kind: "games",
      title: "Squad up",
      note: "load a save, call the group chat",
      photo: { src: "assets/img/friends.webp", full: "assets/img/friends-full.webp", caption: "the squad",
        alt: "William and three friends posing at night in front of some trees" },
      // hours: rough hours played
      slots: [
        { title: "Roblox", platform: "PC", hours: "", take: "Where I learned Lua. I play it, and I build in it." },
        { title: "Game title", platform: "", hours: "", take: "My most played game.", soon: true },
        { title: "Game title", platform: "", hours: "", take: "The one I keep coming back to.", soon: true },
        { title: "Game title", platform: "", hours: "", take: "Best one to play with friends.", soon: true },
      ],
    },

    {
      time: "21:00", id: "shows", kind: "shows",
      title: "One more episode",
      note: "couch, blanket, puppy on my lap",
      // colors: the TV screen for that show
      listings: [
        { title: "Show title", genre: "Drama", stars: 5, note: "My all-time favorite.", colors: ["#ff5a1f", "#ffc928"], soon: true },
        { title: "Show title", genre: "Comedy", stars: 4, note: "Comfort show. Seen it more than once.", colors: ["#1f4fc4", "#cfe5ff"], soon: true },
        { title: "Show title", genre: "Sci-fi", stars: 4, note: "Watching this one right now.", colors: ["#6b3fa0", "#e4dbff"], soon: true },
        { title: "Show title", genre: "Documentary", stars: 4, note: "Learned something every episode.", colors: ["#13703a", "#c8f0da"], soon: true },
      ],
    },

    {
      time: "23:00", id: "late", kind: "late",
      title: "Still up",
      note: "one more bug, then bed. probably.",
      photo: { src: "assets/img/pysino.webp", full: "assets/img/pysino-full.webp", caption: "11pm, mid-build",
        alt: "A monitor full of code late at night" },
      quote: { text: "The quieter you become, the more you are able to hear.", by: "Kali Linux motto" },
      stickers: [
        { front: "Arch btw", color: "#cfe5ff", back: "Yes, I use Arch. Yes, I'm going to mention it." },
        { front: "Philosophy nerd", color: "#e4dbff", back: "Free will, ethics, thought experiments.", href: "https://williamcain.net/#philosophy" },
        { front: "3D animation", color: "#c8f0da", back: "I animate in 3D, frame by frame.", href: "https://williamcain.net/#animation" },
        { front: "Future pilot", color: "#fff0a6", back: "Working toward my FAA pilot certificate." },
        { front: "Arches NP", color: "#ffd9bf", back: "Hiked Arches National Park. Shot it in raw." },
        { front: "Red Bull powered", color: "#ffd0d1", back: "Can #3 of the day. Don't tell anyone." },
      ],
    },

    {
      time: "24:00", id: "out", kind: "end",
      title: "Lights out",
      note: "same time tomorrow",
      signoff: "Blue skies and tailwinds.",
    },
  ],
};
