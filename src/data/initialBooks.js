export const GENRES = [
  'All',
  'Fantasy',
  'Science Fiction',
  'Dystopian',
  'Classic',
  'Mystery',
  'Self-Help',
  'Romance',
  'Adventure',
  'Horror',
  'Thriller'
];

export const COVER_THEMES = [
  { id: 'emerald', label: 'Deep Forest', bg: '#1D332B', accent: '#C6B07B', text: '#F2ECE1' },
  { id: 'crimson', label: 'Vintage Crimson', bg: '#5C1E22', accent: '#E5D3B3', text: '#F5EFE4' },
  { id: 'obsidian', label: 'Midnight Ink', bg: '#1C1E1B', accent: '#9DA98B', text: '#EFE9DE' },
  { id: 'parchment', label: 'Warm Linen', bg: '#E6DCCE', accent: '#6B775C', text: '#242620' },
  { id: 'slate', label: 'Storm Slate', bg: '#2B363C', accent: '#D9C8A9', text: '#F1ECE4' },
  { id: 'terracotta', label: 'Burnt Clay', bg: '#8B4A35', accent: '#F0DEC4', text: '#FAF3E8' },
  { id: 'sage', label: 'Dusty Sage', bg: '#6C7A5E', accent: '#EFE7DA', text: '#FAF6F0' },
  { id: 'plum', label: 'Twilight Plum', bg: '#3B2C42', accent: '#D9C2A3', text: '#F5EFE8' }
];

export const READING_MOMENTS = [
  {
    id: 'm1',
    title: 'Midnight reading session by the rain-streaked window',
    subtitle: 'Finished 3 chapters of Piranesi',
    tag: 'Journal',
    motif: 'rain',
    bg: '#55324C',
    accent: '#D6E7C3',
    detail: 'There is something uniquely quiet about reading labyrinthine halls while soft rain taps against the glass. Every page slowed the evening down.'
  },
  {
    id: 'm2',
    title: 'Spring reading challenge reached 12 completed books',
    subtitle: 'Halfway to the annual shelf goal',
    tag: 'Milestone',
    motif: 'laurel',
    bg: '#43243B',
    accent: '#E5F0D8',
    detail: 'Twelve thoughtfully annotated volumes read so far this year — spanning classic dystopias, lyrical fantasy, and quiet reflective nonfiction.'
  },
  {
    id: 'm3',
    title: 'Curated a weekend shelf for slow atmospheric classics',
    subtitle: 'Dorian Gray, Rebecca & Fahrenheit 451',
    tag: 'Collection',
    motif: 'books',
    bg: '#6E4564',
    accent: '#F5EDF2',
    detail: 'Candlelit mysteries and gothic portraits paired with warm sage tea. These three share unforgettable prose and lingering final chapters.'
  },
  {
    id: 'm4',
    title: 'New margin notes added to my personal favorites archive',
    subtitle: '28 highlighted passages preserved',
    tag: 'Notes',
    motif: 'quill',
    bg: '#5E3B56',
    accent: '#D6E7C3',
    detail: 'Every book in this library opens from the center to preserve its summary, favorite lines, and why it mattered at the time of reading.'
  },
  {
    id: 'm5',
    title: 'Evening bookstore walk brought home two future reads',
    subtitle: 'Added The Shadow of the Wind & Circe',
    tag: 'Haul',
    motif: 'star',
    bg: '#4B2B42',
    accent: '#DCEBC9',
    detail: 'Tucked carefully into the Future Library shelf until the next quiet Sunday afternoon calls for a brand new world.'
  }
];

export const INITIAL_BOOKS = [
  // ================= ALREADY READ (Featured & Main Screen Shelf) =================
  {
    id: 'morisaki-bookshop',
    coverImage: '/assets/covers/morisaki-bookshop.jpg',
    title: 'Days at the Morisaki Bookshop',
    author: 'Satoshi Yagisawa',
    genre: 'Classic',
    status: 'read',
    featured: true,
    rating: 5,
    pages: 160,
    year: 2022,
    finishedDate: 'Dec 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'arch',
    palette: { bg: '#2B4A5B', accent: '#E8D6B3', text: '#F5EFE4', secondary: '#1B303C' },
    shortTag: 'Featured · Cozy Japanese Fiction',
    summary: [
      'Hidden along the quiet book-lined lanes of Tokyo’s Jimbocho district sits the Morisaki Bookshop — a tiny, sunlit sanctuary piled high with secondhand novels and decades of whispered stories. When twenty-five-year-old Takako’s heart is quietly broken, she accepts an unexpected offer from her eccentric uncle Satoru to move into the narrow room upstairs.',
      'Arriving with no plans and little love for reading, Takako slowly sheds the weight of past disappointments among dust motes, pour-over coffee, and late-night conversations with neighborhood regulars. Every afternoon behind the wooden counter introduces her to a new writer, a gentler pace, and the comforting rhythm of starting over.',
      'Warm, unhurried, and deeply tender, Yagisawa’s beloved novel is a love letter to independent bookshops — reminding every reader that sometimes the quietest rooms hold the very words we needed to heal.'
    ],
    quotes: [
      'When you’re sad, you should always go somewhere where books are waiting for you.',
      'No matter how far apart we might be, or how much time passes, we can always meet again inside a story.'
    ],
    notes: 'Like wrapping up beside a warm Tokyo café window on a rainy afternoon. Short, luminous, and endlessly comforting.',
    reviews: [
      {
        reader: 'Personal Note',
        rating: 5,
        text: 'One of the gentlest, most restorative novels I have ever read. Made me want to spend an entire Sunday lost in secondhand shelves.'
      },
      {
        reader: 'Reading Club',
        rating: 5,
        text: 'Quiet, atmospheric, and deeply healing. Takako and Uncle Satoru feel like people you would genuinely love to share coffee with.'
      },
      {
        reader: 'Margin Log',
        rating: 5,
        text: 'The Jimbocho neighborhood descriptions are pure magic — cozy rain, warm wooden counters, and timeless bookshop charm.'
      }
    ]
  },
  {
    id: 'november-9',
    coverImage: '/assets/covers/november-9.jpg',
    title: 'November 9',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 320,
    year: 2015,
    finishedDate: 'Nov 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'bloom',
    palette: { bg: '#2C3144', accent: '#E5B4A8', text: '#F6F1EE', secondary: '#1B1E2A' },
    summary: [
      'Fallon meets Ben, an aspiring novelist, on the very last day before she moves across the country from Los Angeles to New York. Their immediate chemistry turns one spontaneous farewell dinner into an unforgettable promise: they will meet on the exact same date — November 9 — once every year for five years, with zero contact in between.',
      'Over each fleeting autumn reunion, Fallon rebuilds her confidence and dreams while Ben quietly writes a novel inspired by their unfolding lives. Between laughter, timing, and tender honesty, the gap between fiction and memory begins to blur in surprising ways.',
      'Emotional, clever, and impossible to put down once the final November arrives, it captures how one single day a year can quietly reshape an entire heart.'
    ],
    quotes: [
      'You’ll never be able to find yourself if you’re lost in someone else.',
      'When you find love, you take it. You grab it with both hands and you do everything in your power not to let it go.'
    ],
    notes: 'That twist in the later chapters caught me completely off guard! A crisp, heartfelt page-turner perfect for an autumn weekend.',
    reviews: []
  },
  {
    id: '1984',
    coverImage: '/assets/covers/1984.jpg',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    status: 'read',
    rating: 5,
    pages: 328,
    year: 1949,
    finishedDate: 'Nov 2026',
    shelfGroup: 'Popular',
    coverStyle: 'eye',
    palette: { bg: '#6E1E1E', accent: '#F0D9B5', text: '#FAF3E7', secondary: '#3D1111' },
    summary: [
      'In the soot-grey ruins of Airstrip One, Winston Smith works quietly inside the Ministry of Truth, rewriting history so that the Party is always infallibly right. Outside every window and within every wall watches Big Brother — a presence felt in every whispered sentence and guarded glance.',
      'Haunted by half-remembered fragments of a freer past, Winston begins a secret diary and drifts toward forbidden rebellion alongside Julia, finding fragile human warmth inside an upstairs room that feels suspended outside time. Through stolen afternoons and banned pages, he dares to imagine a world where two plus two remains four.',
      'Orwell’s chilling meditation on language, memory, and power accelerates toward an unforgettable reckoning. Even decades after publication, its crystalline prose reminds every reader how delicate truth becomes when fear writes the vocabulary of everyday life.'
    ],
    quotes: [
      'Who controls the past controls the future. Who controls the present controls the past.',
      'Perhaps one did not want to be loved so much as to be understood.'
    ],
    notes: 'Sharp, haunting, and impossible to rush. The opening diary entry still gives me chills every time.',
    reviews: []
  },
  {
    id: 'orient-express',
    coverImage: '/assets/covers/orient-express.jpg',
    title: 'Murder on the Orient Express',
    author: 'Agatha Christie',
    genre: 'Mystery',
    status: 'read',
    rating: 5,
    pages: 256,
    year: 1934,
    finishedDate: 'Sep 2026',
    shelfGroup: 'Popular',
    coverStyle: 'deco',
    palette: { bg: '#2A2322', accent: '#C8A96E', text: '#F5EFE4', secondary: '#8E2F34' },
    summary: [
      'Just after midnight, a fierce snowdrift halts the opulent Orient Express somewhere across the frost-bound Balkans. By morning, an American passenger lies dead inside a compartment locked from within, and the twelve strangers aboard each carry impeccable alibis and quiet secrets.',
      'Fortunately, celebrated Belgian detective Hercule Poirot happens to be travelling in the Calais coach. Turning the dining car into a hushed salon of deduction, Poirot examines torn scraps of charred paper, a monogrammed handkerchief, stopped watches, and delicate contradictions buried in polite testimony.',
      'As the storm deepens outside the brass-rimmed windows, Christie arranges one of the finest moral puzzles in detective fiction — culminating in a double-edged revelation that lingers long after the final carriage pulls into station.'
    ],
    quotes: [
      'The impossible could not have happened, therefore the impossible must be possible in spite of appearances.',
      'It is the brain, the little grey cells on which one must rely.'
    ],
    notes: 'Pure winter perfection. Read the second half in one sitting with Earl Grey tea and zero interruptions.',
    reviews: []
  },
  {
    id: 'dorian-gray',
    coverImage: '/assets/covers/dorian-gray.jpg',
    title: 'The Picture of Dorian Gray',
    author: 'Oscar Wilde',
    genre: 'Classic',
    status: 'read',
    rating: 5,
    pages: 272,
    year: 1890,
    finishedDate: 'Aug 2026',
    shelfGroup: 'Popular',
    coverStyle: 'portrait',
    palette: { bg: '#262019', accent: '#B89763', text: '#EFE6D5', secondary: '#4A3A28' },
    summary: [
      'In the sunlit London studio of painter Basil Hallward, young Dorian Gray sits for a portrait of astonishing grace. Dazzled by the gilded epigrams of Lord Henry Wotton, Dorian makes a reckless wish: that the painted canvas should bear the weight of time while he remains forever untouched by age.',
      'Years pass in a velvet haze of salons, operas, perfume, and quiet cruelty. While Dorian’s face retains its luminous youth, the hidden portrait locked inside his attic room subtly shifts — gathering every trace of vanity, callousness, and remorse upon its gilded surface.',
      'Wilde weaves glittering wit with gothic tragedy, crafting a luminous fable about conscience, beauty, and the quiet cost of turning one’s soul into a spectacle.'
    ],
    quotes: [
      'There is only one thing in the world worse than being talked about, and that is not being talked about.',
      'We are each our own devil, and we make this world our hell.'
    ],
    notes: 'Every single page contains a sentence worth underlining in pencil. Decadent, melancholic, and razor-sharp.',
    reviews: []
  },
  {
    id: 'looking-for-alaska',
    coverImage: '/assets/covers/looking-for-alaska.jpg',
    title: 'Looking for Alaska',
    author: 'John Green',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 221,
    year: 2005,
    finishedDate: 'Jul 2026',
    shelfGroup: 'Popular',
    coverStyle: 'floral',
    palette: { bg: '#161714', accent: '#EFEAE0', text: '#F4F1EA', secondary: '#C9B349' },
    summary: [
      'Tired of safe routines and predictable afternoons, Miles Halter leaves Florida for Culver Creek boarding school in search of what poet François Rabelais called the “Great Perhaps.” What he finds is a tight-knit circle of pranksters, late-night thinkers, and a fiercely luminous girl named Alaska Young.',
      'Structured as a countdown divided cleanly into “Before” and “After,” the novel captures the dizzying tenderness of youth — borrowed paperbacks, starry lake conversations, clumsy courage, and the sudden silence left behind when grief arrives without warning.',
      'Tender and achingly honest, it explores how we navigate the labyrinth of suffering when clean answers refuse to appear, learning instead to forgive both the living and the lost.'
    ],
    quotes: [
      'I go to seek a Great Perhaps.',
      'The only way out of the labyrinth of suffering is to forgive.'
    ],
    notes: 'That quiet shift from Before to After stays with you for weeks. Bittersweet nostalgia at its finest.',
    reviews: []
  },
  {
    id: 'fahrenheit-451',
    coverImage: '/assets/covers/fahrenheit-451.jpg',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    genre: 'Science Fiction',
    status: 'read',
    rating: 5,
    pages: 249,
    year: 1953,
    finishedDate: 'Jun 2026',
    shelfGroup: 'Popular',
    coverStyle: 'flame',
    palette: { bg: '#1E1D1B', accent: '#E06238', text: '#FAF0DC', secondary: '#12110F' },
    summary: [
      'In a restless future flickering with wall-sized parlour screens, Guy Montag wears the insignia of a fireman — though his task is not to extinguish flames, but to ignite them. Books are forbidden, hidden volumes reduced to ash at precisely the temperature paper begins to curl and blacken.',
      'Yet one evening walk home beside curious neighbor Clarisse McClellan plants a single unsettling question: “Are you happy?” Soon Montag begins smuggling pages inside his coat, awakening to the ache of independent thought and the quiet bravery of people willing to memorize entire libraries.',
      'Bradbury’s lyric prose glows like embers against night air — a fierce, poetic love letter to memory, curiosity, and the irrepressible endurance of printed words.'
    ],
    quotes: [
      'Stuff your eyes with wonder, live as if you’d drop dead in ten seconds.',
      'You don’t have to burn books to destroy a culture. Just get people to stop reading them.'
    ],
    notes: 'Short enough for a single Sunday, bright enough to illuminate a whole season. A mandatory classic for every book lover.',
    reviews: []
  },
  {
    id: 'witcher-last-wish',
    coverImage: '/assets/covers/witcher-last-wish.jpg',
    title: 'The Witcher: The Last Wish',
    author: 'Andrzej Sapkowski',
    genre: 'Fantasy',
    status: 'read',
    rating: 4,
    pages: 288,
    year: 1993,
    finishedDate: 'May 2026',
    shelfGroup: 'Popular',
    coverStyle: 'medallion',
    palette: { bg: '#2B1618', accent: '#D4B77E', text: '#F4ECE2', secondary: '#612529' },
    summary: [
      'Geralt of Rivia is a wandering monster hunter shaped by alchemy and solitude, roaming coin-by-coin through folkloric kingdoms where humans are frequently far crueler than the beasts lurking in the pines.',
      'Framed as Geralt recovers at the serene Temple of Melitele, these interwoven stories subvert classic fairy tales with wry humor, steel-edged duels, and aching moral ambiguity — from cursed princesses and sharp-witted bards to the fate-bound djinn that ties Geralt forever to the sorceress Yennefer.',
      'Atmospheric, crisp, and steeped in Slavic myth, it is the ideal doorway into one of modern fantasy’s most richly textured worlds.'
    ],
    quotes: [
      'Evil is evil. Lesser, greater, middling… makes no difference.',
      'People like to invent monsters and monstrosities.'
    ],
    notes: 'Loved the short-story cadence! Feels like listening to campfire folklore after a long autumn hike.',
    reviews: []
  },
  {
    id: 'atomic-habits',
    coverImage: '/assets/covers/atomic-habits.jpg',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    status: 'read',
    rating: 5,
    pages: 320,
    year: 2018,
    finishedDate: 'Apr 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#EDE7DC', accent: '#9A8254', text: '#22241E', secondary: '#6C7A5E' },
    summary: [
      'Rather than chasing sweeping overnight transformations, James Clear champions the quiet compounding power of one-percent improvements. Drawing on behavioral psychology and real-world craft, he shows how small, friction-free systems reliably reshape identity over months and years.',
      'Through the Four Laws of Behavior Change — make it obvious, make it attractive, make it easy, and make it satisfying — every habit loop becomes legible and gently redesignable. Whether building a daily reading ritual or softening stubborn distractions, environment matters far more than raw willpower.',
      'Warm, lucid, and delightfully practical, this is the rare nonfiction guide you can open to any random chapter and immediately apply before the day ends.'
    ],
    quotes: [
      'You do not rise to the level of your goals. You fall to the level of your systems.',
      'Every action you take is a vote for the type of person you wish to become.'
    ],
    notes: 'Literally the reason my evening 20-minute reading habit finally stuck this year.',
    reviews: []
  },
  {
    id: 'where-crawdads-sing',
    coverImage: '/assets/covers/where-crawdads-sing.jpg',
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    genre: 'Mystery',
    status: 'read',
    rating: 5,
    pages: 384,
    year: 2018,
    finishedDate: 'Mar 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'marsh',
    palette: { bg: '#2C3D39', accent: '#C8B994', text: '#F4EFE4', secondary: '#557068' },
    summary: [
      'Out among the salt marshes and swaying palmettos of North Carolina, young Kya Clark learns to read the tides, gulls, and quiet languages of the wild after her family leaves one by one. Known to wary townsfolk as the “Marsh Girl,” she survives through fierce independence, shells, and watercolor sketches.',
      'Across twin timelines, Kya’s lyrical coming-of-age intertwines with the sudden death of Chase Andrews beneath an old fire tower. As suspicion drifts toward the solitary woman living beyond the edge of town, tenderness, prejudice, and wild devotion collide inside a gripping courtroom mystery.',
      'Soaked in golden marsh light and natural wonder, Owens’s novel sings with longing for belonging — and offers an ending as quiet and unforgettable as a feather drifting over water.'
    ],
    quotes: [
      'I wasn’t aware that words could hold so much. I didn’t know a sentence could be so full.',
      'Sometimes she heard night-sounds she didn’t know or jumped from lightning too close, but whenever she stumbled, it was the land who caught her.'
    ],
    notes: 'The sensory descriptions of the marsh made me feel like I could smell pine salt and river mist.',
    reviews: []
  },
  {
    id: 'it-ends-with-us',
    coverImage: '/assets/covers/it-ends-with-us.jpg',
    title: 'It Ends With Us',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 376,
    year: 2016,
    finishedDate: 'Feb 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'bloom',
    palette: { bg: '#5B4558', accent: '#E8C5C8', text: '#F7F1F3', secondary: '#8E6D86' },
    summary: [
      'Lily Bloom moves to Boston determined to build a life wholly different from the storms of her childhood, opening an eccentric floral shop from a sunlit brick storefront. When she meets charismatic neurosurgeon Ryle Kincaid, everything sparkles with effortless promise.',
      'Yet beneath the effortless charm surface fragile fractures that echo painful memories from her past. Interwoven with heartfelt journal letters written to her teenage self and the unexpected return of her first love Atlas Corrigan, Lily faces an agonizing choice between hope and self-preservation.',
      'Raw, compassionate, and deeply emotional, this story celebrates quiet strength and the courage required to break inherited patterns for good.'
    ],
    quotes: [
      'There is no such thing as bad people. We’re all just people who sometimes do bad things.',
      'Just keep swimming.'
    ],
    notes: 'Unflinching and heartfelt. The florist shop chapters were especially lovely.',
    reviews: []
  },
  {
    id: 'fairy-tale-king',
    coverImage: '/assets/covers/fairy-tale-king.jpg',
    title: 'Fairy Tale',
    author: 'Stephen King',
    genre: 'Horror',
    status: 'read',
    rating: 4,
    pages: 608,
    year: 2022,
    finishedDate: 'Jan 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'portal',
    palette: { bg: '#1D2939', accent: '#C8A96E', text: '#F3ECE0', secondary: '#456484' },
    summary: [
      'Seventeen-year-old Charlie Reade appears to be an ordinary high school kid carrying an unusually quiet grief — until he befriends reclusive old Howard Bowditch and his loyal aging dog Radar. Inside the locked backyard shed lies a spiraling stone staircase plunging straight into a decaying parallel realm.',
      'Empis, a twilight kingdom struck by mysterious blight, is haunted by vanished royalty, sundials that bend time, and ancient terrors humming beneath palace ruins. Driven by fierce love for Radar, Charlie descends into a sprawling adventure equal parts Grimm fairy tale and dark mythic quest.',
      'Generous, suspenseful, and brimming with classic storytelling warmth, King turns a dusty garden shed into an unforgettable doorway to another world.'
    ],
    quotes: [
      'Courage is not the absence of fear, but the mastery of it.',
      'The world keeps turning, and we keep walking into the dark with our lanterns lit.'
    ],
    notes: 'The bond between Charlie and Radar is pure gold. Cozy dread with a massive heart.',
    reviews: []
  },
  {
    id: 'piranesi',
    coverImage: '/assets/covers/piranesi.jpg',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    genre: 'Adventure',
    status: 'read',
    rating: 5,
    pages: 272,
    year: 2020,
    finishedDate: 'Dec 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'arch',
    palette: { bg: '#6C7A5E', accent: '#F0E6D6', text: '#FAF6EE', secondary: '#4D5942' },
    summary: [
      'Piranesi lives gently inside the House — an infinite labyrinth of classical marble halls where oceans surge across lower staircases, clouds drift under vaulted ceilings, and thousands of serene statues keep quiet watch. He maps the tides faithfully and records every albatross flight in neatly indexed journals.',
      'Only fifteen people have ever existed in the House, and Piranesi knows only one other living soul: the polished, secretive scholar called the Other. Yet when faint chalk messages begin appearing across neglected corridors and torn journal pages surface, Piranesi realizes a forgotten crime has quietly reshaped his entire world.',
      'Luminous, gentle, and astonishingly inventive, Clarke crafts a puzzle box filled with reverence, wonder, and quiet solace.'
    ],
    quotes: [
      'The Beauty of the House is immeasurable; its Kindness infinite.',
      'I realized that the search for the Knowledge had encouraged me to think of the House as if it were a sort of riddle to be unraveled.'
    ],
    notes: 'Possibly the most serene, transportive book on my entire shelf. Reads like wandering a sunlit marble museum beside the sea.',
    reviews: []
  },

  // ================= FUTURE READING LIST (To Read) =================
  {
    id: 'dune',
    coverImage: '/assets/covers/dune.jpg',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science Fiction',
    status: 'to-read',
    rating: 0,
    pages: 688,
    year: 1965,
    priority: 'High',
    addedDate: 'Dec 2026',
    coverStyle: 'dunes',
    palette: { bg: '#8C5432', accent: '#F0D5A8', text: '#FAF3E7', secondary: '#4E2E1D' },
    summary: [
      'Set on the sweeping desert planet Arrakis — the sole source of the precious spice melange — Dune follows young Paul Atreides as his noble family accepts stewardship of a dazzling, treacherous world of shifting sands, giant sandworms, and whispered prophecy.',
      'Planned as my winter centerpiece read: slow, immersive, political, and mythological.'
    ],
    quotes: ['I must not fear. Fear is the mind-killer.'],
    notes: 'Saving this for the holiday week so I can read it uninterrupted with a pot of spiced chai.'
  },
  {
    id: 'song-of-achilles',
    coverImage: '/assets/covers/song-of-achilles.jpg',
    title: 'The Song of Achilles',
    author: 'Madeline Miller',
    genre: 'Fantasy',
    status: 'to-read',
    rating: 0,
    pages: 416,
    year: 2011,
    priority: 'High',
    addedDate: 'Nov 2026',
    coverStyle: 'crest',
    palette: { bg: '#3E5247', accent: '#DFC58C', text: '#F7F1E4', secondary: '#293830' },
    summary: [
      'A lyrical retelling of the Trojan War seen through the eyes of exiled prince Patroclus, tracing the luminous friendship and fierce devotion between him and golden Achilles from sunlit boyhood to legend.',
      'Recommended by three different friends for its shimmering poetic prose.'
    ],
    quotes: ['I could recognize him by touch alone, by smell; I would know him blind.'],
    notes: 'Pack tissues before opening the final third, everyone warns.'
  },
  {
    id: 'shadow-of-the-wind',
    coverImage: '/assets/covers/shadow-of-the-wind.jpg',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    genre: 'Thriller',
    status: 'to-read',
    rating: 0,
    pages: 487,
    year: 2001,
    priority: 'Medium',
    addedDate: 'Nov 2026',
    coverStyle: 'arch',
    palette: { bg: '#2C313A', accent: '#CBB187', text: '#F3ECE0', secondary: '#4C5361' },
    summary: [
      'In misty 1945 Barcelona, a bookseller brings his ten-year-old son Daniel to the secret Cemetery of Forgotten Books and lets him choose a single volume. That night sets Daniel on a gothic quest to protect a mysterious author whose other works are being systematically hunted and burned.',
      'A love letter to old bookshops, fog-lit alleys, and enduring stories.'
    ],
    quotes: ['Every book, every volume you see here, has a soul.'],
    notes: 'Found a gorgeous clothbound edition at the corner shop.'
  },
  {
    id: 'circe',
    coverImage: '/assets/covers/circe.jpg',
    title: 'Circe',
    author: 'Madeline Miller',
    genre: 'Adventure',
    status: 'to-read',
    rating: 0,
    pages: 393,
    year: 2018,
    priority: 'Medium',
    addedDate: 'Oct 2026',
    coverStyle: 'floral',
    palette: { bg: '#5D6C52', accent: '#DFBE7E', text: '#FAF5EB', secondary: '#3E4936' },
    summary: [
      'Banished to the fragrant island of Aiaia for discovering her own quiet witchcraft, immortal daughter of Helios Circe hones her craft among lions, herbs, and wandering sailors — forging an unforgettable path apart from Olympus.',
      'Excited to pair this with botanical tea on a slow spring weekend.'
    ],
    quotes: ['Humbling women seems to me a chief pastime of poets.'],
    notes: 'Will read right after The Song of Achilles.'
  },
  {
    id: 'silent-patient',
    coverImage: '/assets/covers/silent-patient.jpg',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    genre: 'Thriller',
    status: 'to-read',
    rating: 0,
    pages: 336,
    year: 2019,
    priority: 'Normal',
    addedDate: 'Oct 2026',
    coverStyle: 'minimal',
    palette: { bg: '#E1D6C5', accent: '#75332E', text: '#242320', secondary: '#556149' },
    summary: [
      'Alicia Berenson’s life appears luminous until the evening she shoots her husband five times and never speaks another word. Years later, criminal psychotherapist Theo Faber becomes determined to unravel the silent painting she left behind.',
      'Picked up for a crisp, fast-paced weekend mystery.'
    ],
    quotes: ['We are all crazy, I believe, just in different ways.'],
    notes: 'Avoiding all spoilers online until I finish!'
  }
];
