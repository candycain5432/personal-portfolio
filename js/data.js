/* ============================================================================
   data.js: everything on the page comes from here.

   - Straight quotes are fine; the page curls them.
   - Anything with `soon: true` shows a little "filling this in soon" tag.
     Fill in the real details, then delete the `soon: true` line.
   - Photos: `src` is the one on the page, `full` (optional) opens when clicked.
     New phone photos: run tools/photo.py first (it strips the GPS location).
   ========================================================================== */

// Albums, games, shows and books. Cover art from the iTunes catalog, TVmaze and Open Library;
// game covers from Steam, the Xbox store and the Epic Games Store.
const ALBUMS = [
  { album: "All Eyez on Me", artist: "2Pac", year: "1996", cover: "assets/img/covers/album-all-eyez-on-me.webp" },
  { album: "Late Registration", artist: "Kanye West", year: "2005", cover: "assets/img/covers/album-late-registration.webp" },
  { album: "Absolution", artist: "Muse", year: "2003", cover: "assets/img/covers/album-absolution.webp" },
  { album: "Minutes to Midnight", artist: "Linkin Park", year: "2007", cover: "assets/img/covers/album-minutes-to-midnight.webp" },
  { album: "In Keeping Secrets of Silent Earth: 3", artist: "Coheed and Cambria", year: "2003", cover: "assets/img/covers/album-ikssoe3.webp" },
];
// tag: the little label on a game (optional)
const GAMES = [
  { title: "Portal 2", sub: "Valve", cover: "assets/img/covers/game-portal-2.webp" },
  { title: "Viewfinder", sub: "Sad Owl Studios", cover: "assets/img/covers/game-viewfinder.webp" },
  { title: "Portal", sub: "Valve", cover: "assets/img/covers/game-portal.webp" },
  { title: "F1 25", sub: "EA Sports", cover: "assets/img/covers/game-f1-25.webp", tag: "Better than you" },
  { title: "Vegas Infinite", sub: "PokerStars", cover: "assets/img/covers/game-vegas-infinite.webp", tag: "Casual" },
  { title: "Microsoft Flight Simulator", sub: "Asobo", cover: "assets/img/covers/game-flight-simulator.webp" },
  { title: "Doki Doki Literature Club", sub: "Team Salvato", cover: "assets/img/covers/game-doki-doki.webp" },
  { title: "MiSide", sub: "AIHASTO", cover: "assets/img/covers/game-miside.webp" },
  { title: "Genshin Impact", sub: "HoYoverse", cover: "assets/img/covers/game-genshin-impact.webp" },
];
const SHOWS = [
  { title: "Psych", genre: "Comedy", poster: "assets/img/covers/show-psych.webp" },
  { title: "The Office", genre: "Comedy", poster: "assets/img/covers/show-the-office.webp" },
  { title: "Jujutsu Kaisen", genre: "Anime", poster: "assets/img/covers/show-jujutsu-kaisen.webp" },
  { title: "Death Note", genre: "Anime", poster: "assets/img/covers/show-death-note.webp" },
];
const BOOKS = [
  { title: "The Anthropocene Reviewed", by: "John Green", cover: "assets/img/covers/book-anthropocene-reviewed.webp" },
  { title: "The Myth of Sisyphus", by: "Albert Camus", cover: "assets/img/covers/book-myth-of-sisyphus.webp" },
  { title: "Project Hail Mary", by: "Andy Weir", cover: "assets/img/covers/book-project-hail-mary.webp" },
  { title: "Where the Red Fern Grows", by: "Wilson Rawls", cover: "assets/img/covers/book-where-the-red-fern-grows.webp" },
];

// Range day. A clip is a photo with `clip:` (a short looping video, no sound): `src` is its
// first frame. tools/photo.py makes both from a GIF or a phone video.
const RANGE = [
  { src: "assets/img/range-standing.webp", clip: "assets/img/range-standing.mp4", caption: "range day", shape: "story",
    alt: "William firing a rifle standing up, then sitting in the grass, at an outdoor range in the woods" },
  { src: "assets/img/range-target.webp", full: "assets/img/range-target-full.webp", caption: "the target", shape: "tall",
    alt: "A red and black silhouette target with a tight group of bullet holes in the chest, some covered with tan pasters" },
  { src: "assets/img/range-rifle.webp", full: "assets/img/range-rifle-full.webp", caption: "set up", shape: "tall",
    alt: "A black rifle with a scope on a bipod, lying on a striped blanket on the sand" },
  { src: "assets/img/range-bench.webp", clip: "assets/img/range-bench.mp4", caption: "off the bench", shape: "cine",
    alt: "William shooting a rifle from a wooden bench at an outdoor range, wearing ear protection" },
  { src: "assets/img/range-ammo.webp", full: "assets/img/range-ammo-full.webp", caption: "ammo", shape: "tall",
    alt: "A hand holding brass rifle cartridges over an open box of ammunition" },
  { src: "assets/img/range-pistol.webp", full: "assets/img/range-pistol-full.webp", caption: "Glock 19 Gen 5", shape: "tall",
    alt: "A hand holding a black pistol with a red dot sight, over a wood floor" },
  { src: "assets/img/range-pistol-2.webp", full: "assets/img/range-pistol-2-full.webp", caption: "racked", shape: "tall",
    alt: "The same pistol with the red dot sight, from the other side" },
];

// Race results straight from Strava, used by both the plain site and the reviews.
// Add start / place / field for the "82nd → 31st" tag.
const RACES = [
  { name: "Browns Creek", date: "2026-03-01", mi: 9.64, ft: 518, start: 82, place: 31, field: 109 },
  { name: "Tryon", date: "2026-03-15", mi: 6.61, ft: 614 },
  { name: "Mayodan", date: "2026-03-29", mi: 9.05, ft: 522 },
  { name: "Dark Mountain", date: "2026-04-12", mi: 7.54, ft: 544, prs: 34 },
  { name: "Championship", date: "2026-05-10", mi: 10.87, ft: 869, prs: 17, champs: true },
];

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
      { src: "assets/img/suit-plane.webp", full: "assets/img/suit-plane-full.webp", caption: "suited up",
        alt: "William in a black suit and tie standing on the grass, with a passenger jet climbing out behind him" },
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
      races: RACES,
    },

    {
      id: "music", nav: "Music", kind: "music",
      title: "On repeat",
      note: "what's in my headphones",
      // cover: an album cover image (optional). Without one, a plain sleeve is drawn.
      records: ALBUMS,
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
      games: GAMES.map(g => ({ title: g.title, detail: g.tag || g.sub })),
    },

    {
      id: "shows", nav: "Shows", kind: "shows",
      title: "Watching",
      note: "one more episode",
      // poster: a poster image (optional).
      shows: SHOWS,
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
      // photos (and clips) from the range, shown next to the rules
      photos: RANGE,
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

  /* ==========================================================================
     THE REVIEWS (index.html and bend.html): every hobby gets a file, reviewed on a
     five-star scale, the way John Green reviews things in The Anthropocene
     Reviewed. Each review ends with "I give ___ N stars." automatically.

     DRAFTS: Claude wrote these from what it knew about William. Rewrite any
     line that isn't you, change the stars (half stars are fine: 3.5), then
     delete `draft: true` and the little "draft" tag goes away.

     Each review: id (used in links), nav (menu label), title, stars, review
     (paragraphs), it (the name in "I give ___", if it isn't just the title in
     lower case), and then any of: photos, layout ("mosaic" or "row"), races,
     covers { kind: album | book | poster | game, items }, targets + rules,
     list (projects), link { label, href }, videos { id, start, label, still }, code.
     ========================================================================== */
  reviewHero: {
    sub: "Everything I do when I'm not working, reviewed on a five-star scale. The idea comes from John Green's The Anthropocene Reviewed.",
  },

  reviews: [
    {
      id: "biking", nav: "Biking", title: "Mountain biking", stars: 4.5, draft: false,
      review: [
        "\"If you no longer go for a gap that exists, you are no longer a racing driver.\" —Ayrton Senna",
        "Mountain biking is a sport where the adrenaline high you get is worth the risk of injury. I race for NC NICA (National Interscholastic Cycling Association) for Wake Prep. I race in JV2, the third-highest category in the league. We race all around North Carolina and sometimes even past the border. I seriously recommend trying out the sport. It's definitely not for everyone, and I even think it's very rare for a person to be able to do a sport like this, but you'll never know if you don't try.",
        "At the end of a race, it's common to feel like you're going to pass out. For example, at Browns Creek I passed fifty-one people in one race. Safe to say I threw up after, which is why it's getting half a star off.",
      ],
      layout: "mosaic",
      photos: [
        { src: "assets/img/mtb-race.webp", caption: "race day, Championship", shape: "tall",
          alt: "William racing his mountain bike past the course tape, plate on the bars" },
        { src: "assets/img/send-it.webp", full: "assets/img/send-it-full.webp", caption: "send it", shape: "square",
          alt: "William launching off a dirt kicker between the trees" },
        { src: "assets/img/mtb-jump.webp", caption: "airtime", shape: "wide",
          alt: "William in the air off a wooden jump in the woods" },
        { src: "assets/img/ride-crew.webp", full: "assets/img/ride-crew-full.webp", caption: "party time", shape: "wide",
          alt: "Four friends sitting on a curb with their mountain bikes and drinks" },
        { src: "assets/img/chick-fil-a.webp", full: "assets/img/chick-fil-a-full.webp", caption: "post-ride Chick-fil-A", shape: "wide",
          alt: "Friends at a table covered in Chick-fil-A trays after a ride" },
      ],
      races: RACES,
    },
    {
      id: "f1", nav: "F1", title: "Formula 1", it: "Formula 1", stars: 3.5, draft: false,
      review: [
        "Sadly, I am a Ferrari fan. If you follow Formula 1, you understand my pain. If you don't, I would compare it to supporting the Dallas Cowboys. Formula 1 is sometimes called 'boring', and for most people it is. However, once you know the drivers and understand the strategies, it becomes 10x more entertaining.",
        "On a race weekend, you can bet you'll find me watching the race, either groaning or celebrating. Formula 1 loses one and a half stars for how aggravating Ferrari's strategy calls are.",
      ],
      photos: [
        { src: "assets/img/f1image.jpg", caption: "Charles Leclerc", shape: "wide",
          alt: "Charles Leclerc" },
      ],
      covers: { kind: "game", items: GAMES.filter(g => g.title === "F1 25") },
    },
    {
      id: "shooting", nav: "Shooting", title: "Shooting", stars: 4, draft: false,
      review: [
        "Shooting is definitely not a common sport, but it's no doubt a sport in my mind. Earlier I talked about the adrenaline in mountain biking, but that comes nowhere near the adrenaline you get from shooting. Shooting is a sport where discipline matters just as much as skill. The amount of focus needed is so immense that you can black out while trying to aim. This sport is incredibly dangerous, especially in the wrong hands, which is why there are strict rules at every range.",
        "You only get good at this sport once you stop forcing yourself to be perfect. The more you try, the harder it becomes. You must control your breathing and the pressure you put on the trigger, keep your hands steady, aim for the target, and block everything else out. It loses a star for the cost.",
      ],
      rules: [
        "Treat every firearm as if it's loaded",
        "Always point it in a safe direction",
        "Finger off the trigger until you're ready to shoot",
        "Know your target and what's beyond it",
      ],
      photos: RANGE,
    },
    {
      id: "animation", nav: "3D", title: "3D animation", stars: 4.5, draft: false,
      review: [
        "Drawing was too hard, so why not give 3D animation a shot? 3D animation is mostly waiting. You move something a little, you render, and then you repeat. I am VERY new to the animation scene; I was only two days in when I made this animation. It features Amber from Genshin Impact in Lewis Hamilton's Ferrari F1 car.",
        "Playing the full animation back for the first time, after hours of work, makes it all worth it. It loses half a star for being the first thing to push my GPU to 100%.",
      ],
      videos: [
        { id: "bQb5prJPHbs", label: "Watch The Animation", still: "assets/img/anim-cockpit.webp",
          alt: "A 3D-rendered anime character sitting in the cockpit of a white and red F1 car" },
        { id: "2WS8rFkJavA", label: "Behind the scenes", still: "assets/img/anim-car.webp",
          alt: "A 3D render of the anime character in the number 44 Ferrari F1 car, seen from the side" },
      ],
    },
    {
      id: "developing", nav: "Code", title: "Developing", stars: 5, draft: false,
      review: [
        "“Programming isn’t about what you know; it’s about what you can figure out.” —Chris Pine",
        "You already know I am a nerd, so what did you expect? Most days you will find me coding anything from games in Lua to firmware for Arduino projects, plus a tool that sorts photos so I don't have to. It's my version of creating something out of nothing.",
        "Most of what I make is on williamcain.net. Even though I have never been more mad than when watching my program fail for the 150th time, it still keeps all its stars.",
      ],
      // start: where the video starts, in seconds (optional)
      videos: [
        { id: "xupXCG6_o4E", start: 35, label: "Starting out", still: "assets/img/code-starting-out.webp",
          alt: "VS Code on a Windows desktop, building a product page for a clothing store, with the page open beside it" },
        { id: "pVtnyXKyhVU", label: "A year later", still: "assets/img/code-a-year-later.webp",
          alt: "Neovim and a git panel side by side on an Arch Linux desktop, editing the Python code for Cull" },
      ],
      list: [
        { title: "Pysino", detail: "a game engine in Python", href: "https://williamcain.net/#p-pysino" },
        { title: "Cull", detail: "sorts RAW photos and finds the duplicates", href: "https://williamcain.net/#p-cull" },
        { title: "Multi-Agent AI Debate", detail: "AI agents arguing, with a blinded moderator", href: "https://williamcain.net/#p-debate" },
        { title: "Daily Python Challenge", detail: "one small build a day", href: "https://williamcain.net/#p-daily-python" },
      ],
    },
    {
      id: "gaming", nav: "Games", title: "Gaming", stars: 4, draft: false,
      review: [
        "Of course, when I'm not staying up late coding, you might catch me on a game. Though it's rare, I do enjoy dabbling in video games. I like puzzle games like Portal and Viewfinder (the inspiration for this website) and games I can play with my friends.",
        "I mostly play games that are recommended to me, like Genshin and DDLC, though I will play games like Vegas Infinite and MSFS. The list below is nowhere near all the games I have played, just my most recent.",
        "I'm not playing Undertale.",
      ],
      covers: { kind: "game", items: GAMES },
      photos: [
        { src: "assets/img/friends.webp", full: "assets/img/friends-full.webp", caption: "the boys", shape: "wide",
          alt: "Four friends taking a selfie at night in front of tall hedges" },
        { src: "assets/img/tailgate.webp", full: "assets/img/tailgate-full.webp", caption: "tailgate crew", shape: "wide",
          alt: "William and three friends taking a selfie at night in front of an open car hatch" },
      ],
    },
    {
      id: "photography", nav: "Photos", title: "Photography", stars: 4.5, draft: false,
      review: [
        "\"Which of my photographs is my favorite? The one I'm going to take tomorrow.\" —Imogen Cunningham",
        "Ahh yes, photography, my favorite medium. I shoot mostly planes and places. Photography makes you see the world from a different perspective, always looking for different angles.",
        "If I had to name them, my favorite shots would be the ones from Arches National Park and from high up in the sky. Half a star comes off for the hours of sorting afterward, which is why I wrote a program to do it.",
      ],
      photos: [
        { src: "assets/img/arches-raw.webp", full: "assets/img/arches-raw-full.webp", caption: "Arches, shot in raw", shape: "tall",
          alt: "A tall, thin sandstone arch against a deep blue sky at Arches National Park" },
        { src: "assets/img/winglet.webp", full: "assets/img/winglet-full.webp", caption: "winglet view", shape: "square",
          alt: "An airplane winglet over a sea of clouds" },
        { src: "assets/img/turret-arch.webp", full: "assets/img/turret-arch-full.webp", caption: "Turret Arch", shape: "wide",
          alt: "Turret Arch, a red sandstone arch in Arches National Park, under a deep blue sky" },
        { src: "assets/img/overlook.webp", full: "assets/img/overlook-full.webp", caption: "up top", shape: "wide",
          alt: "Pine trees growing out of a rocky summit above a sea of green forested hills" },
        { src: "assets/img/window-seat.webp", full: "assets/img/window-seat-full.webp", caption: "window seat", shape: "tall",
          alt: "Mountains and clouds seen from an airplane window" },
        { src: "assets/img/arches-arch.webp", full: "assets/img/arches-arch-full.webp", caption: "golden hour at Arches", shape: "wide",
          alt: "A wide sandstone arch glowing orange in the sun at Arches National Park" },
      ],
    },
    {
      id: "planes", nav: "Planes", title: "Plane spotting", stars: 4.5, draft: false,
      review: [
        "Planes are a feat of engineering that deserves attention. The Antonov An-225 Mriya, the heaviest aircraft ever built, had a takeoff weight of 640 metric tons! That's roughly 400 CARS! We made that fly.",
        "I've shot American, Copa, Breeze, United, and anything else that shows up. It loses half a star because the best light is always behind the plane.",
      ],
      photos: [
        { src: "assets/img/american-737.jpg", caption: "American 737", shape: "wide",
          alt: "An American Airlines 737 climbing out over trees with fall colors" },
        { src: "assets/img/copa-737.jpg", caption: "Copa 737, wheels up", shape: "wide",
          alt: "A Copa Airlines 737 just after takeoff" },
        { src: "assets/img/breeze-a220.jpg", caption: "Breeze A220", shape: "wide",
          alt: "A Breeze Airways A220 against a blue sky" },
        { src: "assets/img/united-star-alliance.jpg", caption: "United in Star Alliance colors", shape: "wide",
          alt: "A United Airlines 737 in Star Alliance livery" },
      ],
      link: { label: "More planes on williamcain.net", href: "https://williamcain.net/#photos" },
    },
    {
      id: "flying", nav: "Flying", title: "Flying", stars: 5, draft: false,
      review: [
        "\"It is possible to fly without motors, but not without knowledge and skill.\" —Wilbur Wright",
        "I've had time at the controls of a Cessna 172, and I'm working toward my FAA pilot certificate. Flying is the most focused I have ever been. There's no room in your head for anything else. You will never understand the feeling unless you partake in it.",
        "Plane spotting is the cheap version of this. Five stars, and I've barely started.",
      ],
      photos: [
        { src: "assets/img/flying-cockpit.webp", full: "assets/img/flying-cockpit-full.webp", caption: "left seat", shape: "wide",
          alt: "William at the controls of a Cessna 172 in flight, wearing a headset, with farmland far below" },
        { src: "assets/img/flying-ramp.webp", full: "assets/img/flying-ramp-full.webp", caption: "me + a Cessna 172", shape: "tall",
          alt: "William standing on an airport ramp in front of a white Cessna 172" },
      ],
      videos: [
        { id: "mlVb7I5GNlI", label: "First A320neo flight in a year (in the sim)", still: "assets/img/fly-a320-sim.webp",
          alt: "The tablet in a Flight Simulator A320neo cockpit at Denver, setting up the pushback" },
      ],
    },
    {
      id: "engineering", nav: "Hardware", title: "Engineering", stars: 2.5, draft: false,
      review: [
        "\"What I cannot create, I do not understand.\" —Richard Feynman",
        "Electrical engineering: I love the hands-on aspect of it, but I hate the formulas. I've made multiple projects with an Arduino and some parts, all of which you can find on my main portfolio.",
        "Half a star off for every time I've wired something backwards and then stared at it for an hour.",
      ],
      list: [
        { title: "WALL·R", detail: "ultrasonic radar: a sensor on a servo, an OLED, a buzzer and a WiFi dashboard", href: "https://williamcain.net/#p-wall-r" },
        { title: "Plant Monitor", detail: "soil moisture and light on an UNO R4 WiFi, calibrated and saved to EEPROM", href: "https://williamcain.net/#p-plant-monitor" },
      ],
    },
    {
      id: "cars", nav: "Cars", title: "Working on cars", stars: 5, draft: false,
      review: [
        "I love everything about working on cars. I like to understand how everything works, so I know exactly what went wrong when something breaks. I believe that everyone should be more educated about cars. Below you can see one of my many projects for my car, where I replaced my stock head unit with a new one.",
        "Working on my own car makes me trust it more, and it makes me notice every rattle. It loses a star for trim clips, which only break when you're being careful.",
      ],
      layout: "row",
      photos: [
        { src: "assets/img/car-before.webp", full: "assets/img/car-before-full.webp", caption: "before", shape: "tall", alt: "The car's stock radio" },
        { src: "assets/img/car-during.webp", full: "assets/img/car-during-full.webp", caption: "during", shape: "tall", alt: "The dashboard taken apart with wires showing" },
        { src: "assets/img/car-after.webp", caption: "after", shape: "tall", alt: "The new Pioneer head unit installed in the dash" },
      ],
    },
    {
      id: "reading", nav: "Books", title: "Reading", stars: 5, draft: false,
      review: [
        "I don't read fast, but I remember what I read. These are the four I bring up the most.",
        "The Anthropocene Reviewed is the reason this site reviews things at all, and I highly recommend it even if you don't like essays. It talks about things like Mario Kart and Kentucky Bluegrass. (I have a signed copy, OFC.) The Myth of Sisyphus is the one that makes me question life. The other two are here because I keep thinking about them.",
      ],
      covers: { kind: "book", items: BOOKS.map(b => ({ src: b.cover, title: b.title, sub: b.by })) },
    },
    {
      id: "music", nav: "Music", title: "Music", stars: 5, draft: false,
      review: [
        "\"Without music, life would be a mistake.\" —Friedrich Nietzsche",
        "I listen to music for most of the day: riding, driving, coding, falling asleep. My taste goes from 2Pac to Coheed and Cambria, and I think that's a strength.",
        "These are the five albums I'd keep if I could only keep five.",
      ],
      covers: { kind: "album", items: ALBUMS.map(a => ({ src: a.cover, title: a.album, sub: `${a.artist}, ${a.year}` })) },
    },
    {
      id: "shows", nav: "Shows", title: "Shows", stars: 4, draft: false,
      review: [
        "I watch shows just about as much as I play video games: not a lot. When I do, I like a nice comedy. I HIGHLY recommend Psych, and The Office is a classic.",
        "I'm not that big into anime, but I watched JJK and it was amazing, and I'm halfway through Death Note.",
        "Shows lose a star for autoplay, which has never once let me go to bed.",
      ],
      covers: { kind: "poster", items: SHOWS.map(x => ({ src: x.poster, title: x.title, sub: x.genre })) },
    },
    {
      id: "poker", nav: "Poker", title: "Poker", stars: 3.5, draft: false,
      review: [
        "\"If you can't spot the sucker in your first half hour at the table, then you are the sucker.\" —Rounders",
        "Poker is the odd one out on this list, but boy is it fun. I love watching everyone and seeing how they change when the next card is flipped.",
        "I wouldn't say I'm amazing at poker, but I could beat you. It loses a star and a half because the cards don't care how good my read was.",
      ],
      covers: { kind: "game", items: GAMES.filter(g => g.title === "Vegas Infinite") },
    },
    {
      id: "redbull", nav: "Red Bull", title: "Red Bull", it: "Red Bull", stars: 5, draft: false,
      review: [
        "Red Bull has been there for race mornings, late nights, and the middle of most of the projects on my main site. Somehow people say it tastes like battery acid; if that's the case, then battery acid tastes amazing. My favorite flavor is the original, though I really like the Apple edition.",
        "It loses a star for what it costs me, in money and in sleep.",
      ],
      photos: [
        { src: "assets/img/red-bull.webp", full: "assets/img/red-bull-full.webp", caption: "refuel stop", shape: "tall",
          alt: "William and a friend taking a selfie, each holding up a can of Red Bull" },
        { src: "assets/img/essentials.webp", full: "assets/img/essentials-full.webp", caption: "the essentials", shape: "wide",
          alt: "A mountain bike leaning against a tree beside a table with a helmet and a can of Red Bull" },
      ],
    },
    {
      id: "arch", nav: "Arch", title: "Arch Linux", it: "Arch Linux", stars: 4.5, draft: true,
      review: [
        '"The upside to Linux is that you have full control; the downside is that you have full control."',
        "I use Arch, btw. It runs on LUKS-encrypted btrfs with a Hyprland setup I've spent more time tuning than I'd like to admit.",
        "Arch does exactly what you tell it to, which is great until you tell it the wrong thing. Half a star off for the update that broke something I didn't know I depended on.",
      ],
      code: "$ sudo pacman -Syu\n:: Synchronizing package databases...\n core is up to date\n extra is up to date\n:: Starting full system upgrade...\n there is nothing to do",
    },
    {
      id: "pets", nav: "Pets", title: "The pets", stars: 5, draft: false,
      review: [
        "My cat supervised my Kali Linux install from the desk. My puppy is very fluffy and very important. Neither of them has been asked to review anything, ever.",
        "Neither of them knows what a five-star scale is. Both of them get five stars.",
      ],
      layout: "row",
      photos: [
        { src: "assets/img/kali-cat.webp", full: "assets/img/kali-cat-full.webp", caption: "Paisley", shape: "square",
          alt: "A calico cat sitting in front of a screen showing the Kali Linux installer" },
        { src: "assets/img/puppy.webp", full: "assets/img/puppy-full.webp", caption: "Bosco", shape: "square",
          alt: "William holding a tiny black and white puppy" },
      ],
    },
  ],

  signoff: "Blue skies and tailwinds.",
};
