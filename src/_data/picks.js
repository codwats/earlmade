// Every app, game, book, show and podcast mentioned in a "State of my apps"
// post. A post shows one with {% pick "key" %}…{% endpick %} (see
// eleventy.config.js), so the same thing looks the same in every year's post.
//
// - name, url: required. `url` is where the card links.
// - by: optional, the maker. Shown small beside the name.
// - icon: an image URL (App Store icons come from mzstatic.com). The build
//   downloads it and serves its own copy.
// - glyph: a Font Awesome icon name, used when there's no `icon`.
//   Add `brand: true` for a Font Awesome brands icon.
// - movie, show or game: a title to fetch a portrait cover for, shown in place
//   of the glyph (see scripts/poster.js). Keep the glyph as the fallback.
//   `book`, `album` and `podcast` work too, and an Apple Books, Music or
//   Podcasts `url` gets its cover with none of these.
//
// To add one, find it on the App Store and copy its icon address, or give it a glyph.

const appStoreIcon = (path) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/256x256bb.png`;

export default {
  // --- Productivity ---------------------------------------------------------
  motion: {
    name: "Motion",
    by: "NexusBird",
    url: "https://www.usemotion.com",
    icon: appStoreIcon("Purple211/v4/27/01/61/2701613c-01e2-ca53-1430-a25f10f399f2/AppIcon-0-0-1x_U007ephone-0-1-85-220.png"),
  },
  structured: {
    name: "Structured",
    by: "unorderly",
    url: "https://apps.apple.com/ca/app/structured-daily-planner-todo/id1499198946",
    icon: appStoreIcon("Purple221/v4/fb/5d/bc/fb5dbc3a-ad8b-c4a2-9e19-02393073f1ed/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png"),
  },
  reminders: {
    name: "Apple Reminders",
    by: "Apple",
    url: "https://apps.apple.com/ca/app/reminders/id1108187841",
    icon: appStoreIcon("Purple211/v4/4b/b4/39/4bb43986-4714-adc7-459a-1b7c7aafff1d/remindersCalistoga-0-0-1x_U007epad-0-1-0-0-85-220.png"),
  },
  obsidian: {
    name: "Obsidian",
    url: "https://obsidian.md",
    icon: appStoreIcon("Purple221/v4/9f/6e/41/9f6e419e-d85c-d3b6-550b-40c51bf9ff26/AppIcon-0-0-1x_U007epad-0-1-85-220.png"),
  },
  "word-smith": {
    name: "Word-Smith",
    by: "Obsidian plugin",
    url: "https://community.obsidian.md/plugins/word-smith",
    glyph: "pen-nib",
  },
  toggl: {
    name: "Toggl Track",
    url: "https://toggl.com/track/",
    icon: appStoreIcon("Purple211/v4/30/1f/91/301f919b-d050-032b-7d33-0f35083cdfce/app-icon-0-0-1x_U007epad-0-1-sRGB-85-220.png"),
  },
  lookaway: {
    name: "LookAway",
    by: "Mystical Bits",
    url: "https://apps.apple.com/ca/app/lookaway-break-reminder/id6747192301",
    icon: appStoreIcon("Purple221/v4/f8/65/0f/f8650f84-ac6e-97dc-e248-54a995958c23/AppIcon-0-0-85-220-0-0-6-0-2x.png"),
  },
  inyourface: {
    name: "In Your Face",
    by: "Martin Hoeller",
    url: "https://apps.apple.com/ca/app/meeting-reminder-in-your-face/id1476964367",
    icon: appStoreIcon("Purple211/v4/d9/e3/b7/d9e3b7a5-a6ee-f788-6bf6-42a9dfcd1af7/iyf-0-0-1x_U007epad-0-1-85-220.png"),
  },
  aerospace: {
    name: "AeroSpace",
    by: "Nikita Bobko",
    url: "https://github.com/nikitabobko/AeroSpace",
    glyph: "table-columns",
  },
  sketchybar: {
    name: "SketchyBar",
    by: "Felix Kratz",
    url: "https://github.com/FelixKratz/SketchyBar",
    glyph: "bars-progress",
  },
  omniwm: {
    name: "OmniWM",
    by: "BarutSRB",
    url: "https://github.com/BarutSRB/OmniWM",
    glyph: "table-columns",
  },
  rex: {
    name: "Rex",
    by: "Superlogical",
    url: "https://www.superlogical.com/rex",
    icon: appStoreIcon("Purple211/v4/58/27/5a/58275a11-eb4d-327a-39cc-a5d73c1d0dd4/App_Icon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png"),
  },
  "rex-ios": {
    name: "Rex",
    by: "Superlogical",
    url: "https://apps.apple.com/ca/app/rex-by-superlogical/id6813649254",
    icon: appStoreIcon("Purple211/v4/58/27/5a/58275a11-eb4d-327a-39cc-a5d73c1d0dd4/App_Icon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-85-220.png"),
  },

  // --- Communications -------------------------------------------------------
  outlook: {
    name: "Outlook on the web",
    by: "Microsoft",
    url: "https://outlook.office.com",
    icon: appStoreIcon("Purple221/v4/e0/87/36/e08736f5-1004-4af4-9a2b-8b6e6603bea4/AppIcon-outlook.prod-0-0-1x_U007epad-0-1-0-0-0-85-220.png"),
  },
  m365: {
    name: "Microsoft 365",
    by: "Microsoft",
    url: "https://www.microsoft.com/microsoft-365",
    glyph: "briefcase",
  },

  // --- Writing, research, camera --------------------------------------------
  neovim: {
    name: "Neovim",
    url: "https://neovim.io",
    glyph: "terminal",
  },
  claude: {
    name: "Claude",
    by: "Anthropic",
    url: "https://claude.ai",
    icon: appStoreIcon("Purple221/v4/dd/20/d6/dd20d632-fc93-aa7f-ebfb-3ef74468496b/AppIcon-0-0-1x_U007epad-0-0-0-1-0-85-220.png"),
  },
  indigo: {
    name: "Project Indigo",
    by: "Adobe Labs",
    url: "https://apps.apple.com/ca/app/project-indigo/id6742591546",
    icon: appStoreIcon("Purple221/v4/97/c8/02/97c802b4-9011-75e9-f17c-a6c49c7f6fe7/release-0-0-1x_U007epad-0-0-0-8-0-0-85-220.png"),
  },
  lightroom: {
    name: "Lightroom",
    by: "Adobe",
    url: "https://apps.apple.com/ca/app/lightroom-photo-editor-video/id878783582",
    icon: appStoreIcon("Purple221/v4/40/10/e4/4010e41a-d86c-1a5c-8484-583ccf1436f7/AppIcon-0-0-1x_U007ephone-0-1-0-0-85-220.png"),
  },
  "final-cut-camera": {
    name: "Final Cut Camera",
    by: "Apple",
    url: "https://apps.apple.com/ca/app/final-cut-camera/id6469552837",
    icon: appStoreIcon("Purple211/v4/59/d0/30/59d03074-56ab-5757-c47e-845b795bb8ac/finalcutcamera-0-1x_U007ephone-0-0-0-1-0-0-P3-0-85-220-0.png"),
  },

  // --- Entertainment --------------------------------------------------------
  overcast: {
    name: "Overcast",
    by: "Marco Arment",
    url: "https://overcast.fm",
    icon: appStoreIcon("Purple221/v4/2e/d4/4a/2ed44a6e-ba84-ded6-5f77-9215863b8f3c/AppIcon-0-0-1x_U007epad-0-1-sRGB-85-220.png"),
  },
  reeder: {
    name: "Reeder",
    by: "Silvio Rizzi",
    url: "https://apps.apple.com/ca/app/reeder/id6475002485",
    icon: appStoreIcon("Purple221/v4/18/a1/f7/18a1f792-8607-2b18-c824-acee1d3790f7/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-P3-85-220.png"),
  },
  feeeed: {
    name: "feeeed",
    by: "James Parrott",
    url: "https://apps.apple.com/ca/app/feeeed-rss-reader-and-more/id1600187490",
    icon: appStoreIcon("Purple211/v4/90/ff/c4/90ffc4de-5274-ae6c-4133-410e11bfd64f/AppIcon-0-0-1x_U007epad-0-1-0-P3-85-220.png"),
  },
  freshrss: {
    name: "FreshRSS",
    url: "https://freshrss.org",
    glyph: "rss",
  },
  jellyfin: {
    name: "Jellyfin",
    url: "https://jellyfin.org",
    glyph: "server",
  },
  infuse: {
    name: "Infuse",
    by: "Firecore",
    url: "https://apps.apple.com/ca/app/infuse/id1136220934",
    icon: appStoreIcon("Purple221/v4/2b/e2/e2/2be2e23b-2c60-8dad-f30a-bc5c9f43a16d/AppIcon-0-0-1x_U007epad-0-11-0-0-0-0-85-220.png"),
  },
  bookplayer: {
    name: "BookPlayer",
    url: "https://apps.apple.com/ca/app/bookplayer/id1138219998",
    icon: appStoreIcon("Purple211/v4/17/c2/ea/17c2ea07-e829-5f24-c4b7-738405315445/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png"),
  },
  panels: {
    name: "Panels",
    by: "Produkt",
    url: "https://apps.apple.com/ca/app/panels-comic-reader/id1236567663",
    icon: appStoreIcon("Purple221/v4/c7/37/9e/c7379ef7-f702-5fab-2ba0-1fa47ee2b4c3/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png"),
  },
  kobalt: {
    name: "Kobalt",
    by: "Nico Verbruggen",
    url: "https://kobalt.nicoverbruggen.be",
    glyph: "book-open",
  },
  "steam-link": {
    name: "Steam Link",
    by: "Valve",
    url: "https://apps.apple.com/ca/app/steam-link/id1246969117",
    icon: appStoreIcon("Purple211/v4/8b/f1/60/8bf16027-4f91-3fdc-5bd3-e2cdbdce528f/AppIcon-0-0-1x_U007emarketing-0-5-85-220.png"),
  },
  "steam-deck": {
    name: "Steam Deck",
    by: "Valve",
    url: "https://store.steampowered.com/steamdeck",
    glyph: "steam",
    brand: true,
  },
  koala: {
    name: "Koala Sampler",
    by: "Mazbox",
    url: "https://apps.apple.com/ca/app/koala-sampler-beat-maker/id1449584007",
    icon: appStoreIcon("Purple211/v4/df/68/70/df6870e5-4fc5-15ea-c88b-195f18af1583/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png"),
  },
  chordbutter: {
    name: "ChordButter",
    url: "https://apps.apple.com/ca/app/chordbutter-easy-songwriting/id6471820796",
    icon: appStoreIcon("Purple211/v4/4c/49/8f/4c498fe7-9e00-78e9-93c0-8b365a3ee41a/ChordButterAppIconGlass-0-0-1x_U007epad-0-1-0-sRGB-85-220.png"),
  },

  // --- Health ---------------------------------------------------------------
  bevel: {
    name: "Bevel",
    url: "https://apps.apple.com/ca/app/bevel-ai-health-coach/id6456176249",
    icon: appStoreIcon("Purple211/v4/4f/6f/b0/4f6fb03f-aea1-d69e-4d66-52fff3bdd6d4/AppIconFlatAuto-0-0-1x_U007ephone-0-0-0-1-0-0-85-220.png"),
  },
  "fitness-plus": {
    name: "Fitness+",
    by: "Apple",
    url: "https://apps.apple.com/ca/app/apple-fitness/id1208224953",
    icon: appStoreIcon("Purple221/v4/5b/48/75/5b487566-14e4-804f-609b-1a57e7d69c78/fitnessCalistoga-0-0-1x_U007epad-0-1-0-sRGB-85-220.png"),
  },
  "one-deep-breath": {
    name: "One Deep Breath",
    url: "https://apps.apple.com/ca/app/one-deep-breath-box-breathing/id1529751090",
    icon: appStoreIcon("Purple221/v4/0a/9f/c0/0a9fc06d-8243-ed10-0bae-041561cd431b/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png"),
  },
  endel: {
    name: "Endel",
    url: "https://apps.apple.com/ca/app/endel-focus-sleep-relax/id1346247457",
    icon: appStoreIcon("Purple221/v4/d2/61/d0/d261d0fd-a022-20c1-78d5-08cc1beed71f/AppIcon-Original-0-0-1x_U007emarketing-0-11-0-85-220.png"),
  },
  bend: {
    name: "Bend",
    url: "https://apps.apple.com/ca/app/bend-stretching-flexibility/id1513988468",
    icon: appStoreIcon("Purple211/v4/1d/36/d0/1d36d0de-4280-1dc7-45e3-e02673137ce7/App-0-0-1x_U007epad-0-1-0-sRGB-85-220.png"),
  },

  // --- Games ----------------------------------------------------------------
  "expedition-33": {
    name: "Clair Obscur: Expedition 33",
    by: "Sandfall Interactive",
    url: "https://www.expedition33.com",
    glyph: "gamepad",
    game: "Clair Obscur: Expedition 33",
  },
  satisfactory: {
    name: "Satisfactory",
    by: "Coffee Stain Studios",
    url: "https://www.satisfactorygame.com",
    glyph: "gamepad",
    game: "Satisfactory",
  },
  bg3: {
    name: "Baldur's Gate 3",
    by: "Larian Studios",
    url: "https://baldursgate3.game",
    glyph: "gamepad",
    game: "Baldur's Gate III",
  },
  "big-walk": {
    name: "Big Walk",
    by: "House House",
    url: "https://bigwalk.game",
    glyph: "gamepad",
    game: "Big Walk",
  },
  "esoteric-ebb": {
    name: "Esoteric Ebb",
    url: "https://esotericebb.com",
    glyph: "gamepad",
    game: "Esoteric Ebb",
  },

  // --- Screen ---------------------------------------------------------------
  "wake-up-dead-man": {
    name: "Wake Up Dead Man",
    by: "Rian Johnson",
    url: "https://www.netflix.com/title/81458424",
    glyph: "film",
    movie: "Wake Up Dead Man",
  },
  "project-hail-mary": {
    name: "Project Hail Mary",
    by: "Phil Lord & Christopher Miller",
    url: "https://www.imdb.com/title/tt12042730/",
    glyph: "film",
    movie: "Project Hail Mary (2026)",
  },
  "the-diplomat-4": {
    name: "The Diplomat, season 4",
    by: "Netflix",
    url: "https://www.netflix.com/tudum/articles/the-diplomat-season-4-release-date-photos-news",
    glyph: "tv",
    show: "The Diplomat (2023)",
  },
  "andor-2": {
    name: "Andor, season 2",
    url: "https://en.wikipedia.org/wiki/Andor_(TV_series)",
    glyph: "tv",
    show: "Andor",
  },

  // --- Books ----------------------------------------------------------------
  burnout: {
    name: "Burnout: The Secret to Unlocking the Stress Cycle",
    by: "Emily Nagoski & Amelia Nagoski",
    url: "https://books.apple.com/ca/book/burnout/id1399987155",
    glyph: "book",
  },
  "demon-in-white": {
    name: "Demon in White (Sun Eater 3)",
    by: "Christopher Ruocchio",
    url: "https://books.apple.com/ca/book/demon-in-white/id6443395176",
    glyph: "book",
  },
  "brigands-and-breadknives": {
    name: "Brigands & Breadknives",
    by: "Travis Baldree",
    url: "https://books.apple.com/ca/book/brigands-breadknives/id6740775489",
    glyph: "book",
  },
  "isles-of-the-emberdark": {
    name: "Isles of the Emberdark",
    by: "Brandon Sanderson",
    url: "https://books.apple.com/ca/book/isles-of-the-emberdark/id6744427925",
    glyph: "book",
  },
  "big-baffling-behaviors": {
    name: "Raising Kids with Big, Baffling Behaviors",
    by: "Robyn Gobbel",
    url: "https://books.apple.com/ca/book/raising-kids-with-big-baffling-behaviors/id6740589077",
    glyph: "book",
  },
  "fires-of-december": {
    name: "The Fires of December",
    by: "Brandon Sanderson",
    url: "https://books.apple.com/ca/book/the-fires-of-december/id6762225585",
    glyph: "book",
  },

  // --- Blogs and podcasts ---------------------------------------------------
  "autistic-as-fxxk": {
    name: "Autistic As Fxxk",
    by: "Rachel Tan",
    url: "https://www.autisticasfxxk.com/blog/",
    glyph: "newspaper",
  },
  "complexity-edge": {
    name: "Complexity Edge",
    by: "Lindsey Mackereth",
    url: "https://lindseymackereth.substack.com/",
    glyph: "newspaper",
  },
  "divergent-conversations": {
    name: "Divergent Conversations",
    by: "Megan Anna Neff & Patrick Casale",
    url: "https://podcasts.apple.com/ca/podcast/divergent-conversations/id1662009631",
    glyph: "podcast",
  },
  "audhd-flourishing": {
    name: "AuDHD Flourishing",
    by: "Mattia Maurée",
    url: "https://podcasts.apple.com/ca/podcast/audhd-flourishing/id1684351915",
    glyph: "podcast",
  },
  "word-and-table": {
    name: "Word & Table",
    by: "Alex Wilgus & Stephen Gauthier",
    url: "https://podcasts.apple.com/ca/podcast/word-table/id1161203280",
    glyph: "podcast",
  },
  "drive-to-work": {
    name: "Drive to Work",
    by: "Mark Rosewater",
    url: "https://podcasts.apple.com/ca/podcast/magic-the-gathering-drive-to-work-podcast/id580709168",
    glyph: "podcast",
  },

  // --- Music ----------------------------------------------------------------
  "even-in-arcadia": {
    name: "Even In Arcadia",
    by: "Sleep Token",
    url: "https://music.apple.com/ca/album/even-in-arcadia/1800532611",
    glyph: "music",
  },
  "every-house-we-built": {
    name: "Every House We Built",
    by: "Exploring Birdsong",
    url: "https://music.apple.com/ca/album/every-house-we-built/1883016218",
    glyph: "music",
  },
  "kinda-hard": {
    name: "Kinda Hard",
    by: "Bilmuri",
    url: "https://music.apple.com/ca/album/kinda-hard/1871578103",
    glyph: "music",
  },
};
