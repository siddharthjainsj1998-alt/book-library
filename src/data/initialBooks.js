export const GENRES = [
  'All',
  'Classic',
  'Romance',
  'Thriller',
  'Mystery',
  'Self-Help',
  'Dystopian',
  'Fantasy',
  'Science Fiction',
  'Adventure',
  'Horror'
];

export const COVER_THEMES = [
  { id: 'emerald', label: 'Deep Forest', bg: '#1D332B', accent: '#C6B07B', text: '#F2ECE1' },
  { id: 'crimson', label: 'Vintage Crimson', bg: '#5C1E22', accent: '#E5D3B3', text: '#F5EFE4' },
  { id: 'obsidian', label: 'Midnight Ink', bg: '#1C1E1B', accent: '#9DA98B', text: '#EFE9DE' },
  { id: 'parchment', label: 'Warm Linen', bg: '#E6DCCE', accent: '#4A553E', text: '#242620' },
  { id: 'slate', label: 'Storm Slate', bg: '#2B363C', accent: '#D9C8A9', text: '#F1ECE4' },
  { id: 'terracotta', label: 'Burnt Clay', bg: '#8B4A35', accent: '#F0DEC4', text: '#FAF3E8' },
  { id: 'sage', label: 'Dusty Sage', bg: '#6C7A5E', accent: '#EFE7DA', text: '#FAF6F0' },
  { id: 'plum', label: 'Twilight Plum', bg: '#55324C', accent: '#D6E7C3', text: '#FAF6F8' }
];

export const READING_MOMENTS = [
  {
    id: 'm1',
    title: 'Lost in the quiet lanes of Jimbocho bookshops',
    subtitle: 'Finished Days & More Days at the Morisaki Bookshop',
    tag: 'Cozy',
    motif: 'rain',
    bg: '#55324C',
    accent: '#D6E7C3',
    detail: 'Both volumes by Satoshi Yagisawa felt like sipping warm coffee behind a sunlit wooden counter in Tokyo.'
  },
  {
    id: 'm2',
    title: '23 books stamped across the personal shelf',
    subtitle: 'From Colleen Hoover & Ana Huang to Bhagat Singh',
    tag: 'Milestone',
    motif: 'laurel',
    bg: '#43243B',
    accent: '#E5F0D8',
    detail: 'A genuine mix of heart-tugging romance, gripping thrillers, fearless biographies, and practical self-growth reads.'
  },
  {
    id: 'm3',
    title: 'Currently reading You Only Live Once',
    subtitle: 'Next up: Crime and Punishment & 1984',
    tag: 'Active',
    motif: 'books',
    bg: '#6E4564',
    accent: '#F5EDF2',
    detail: 'Moving smoothly through Stuti Changle’s joyful adventure while classic Russian & dystopian masterpieces wait patiently on the queue.'
  },
  {
    id: 'm4',
    title: 'Late-night Twisted & Kings of Sin marathon',
    subtitle: 'All 8 Ana Huang favorites archived together',
    tag: 'Series',
    motif: 'quill',
    bg: '#5E3B56',
    accent: '#D6E7C3',
    detail: 'Every unforgettable trope, sharp banter, and dramatic turn preserved right inside your personal archive.'
  },
  {
    id: 'm5',
    title: 'Stories that spark courage & curiosity',
    subtitle: 'Wings of Fire · Why I Am an Atheist · Do Epic Shit',
    tag: 'Inspire',
    motif: 'star',
    bg: '#4B2B42',
    accent: '#DCEBC9',
    detail: 'Timeless words from A. P. J. Abdul Kalam, Bhagat Singh, James Clear, and Ankur Warikoo to revisit whenever you need a spark.'
  }
];

// Siddharth Jain's real personal reading library — fetched from free open sources (Open Library & public summaries)
export const INITIAL_BOOKS = [
  // ================= ALREADY READ (23 BOOKS) =================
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
    shelfGroup: 'Popular',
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
        reader: 'Siddharth',
        rating: 5,
        text: 'One of the gentlest, most restorative novels on my shelf. Made me want to spend an entire Sunday lost in secondhand bookshops.'
      },
      {
        reader: 'Reading Log',
        rating: 5,
        text: 'Quiet, atmospheric, and deeply healing. Takako and Uncle Satoru feel like lifelong friends over coffee.'
      },
      {
        reader: 'Margin Note',
        rating: 5,
        text: 'The Jimbocho neighborhood descriptions are pure magic — cozy rain, warm wooden counters, and timeless charm.'
      }
    ]
  },
  {
    id: 'more-days-morisaki',
    title: 'More Days at the Morisaki Bookshop',
    author: 'Satoshi Yagisawa',
    genre: 'Classic',
    status: 'read',
    rating: 5,
    pages: 176,
    year: 2024,
    finishedDate: 'Dec 2026',
    shelfGroup: 'Popular',
    coverStyle: 'floral',
    palette: { bg: '#3E657A', accent: '#E8D6B3', text: '#F5EFE4', secondary: '#243F4D' },
    summary: [
      'Returning to the cozy timber aisles of Jimbocho, Takako deepens her bond with the eccentric regulars, neighboring coffee shop owners, and her warm-hearted uncle Satoru and aunt Momoko.',
      'As seasons shift gently across Tokyo, old mysteries resurface, quiet goodbyes teach tenderness, and Takako discovers how much she has grown since that first rainy evening upstairs among dusty paperbacks.',
      'A serene, bittersweet sequel celebrating found family, unspoken devotion, and the enduring comfort of returning to familiar shelves.'
    ],
    quotes: [
      'Even when pages turn and seasons change, a beloved bookshop keeps its lantern lit for you.'
    ],
    notes: 'The perfect continuation — just as warm, soothing, and heartfelt as the first volume.'
  },
  {
    id: 'the-stationery-shop',
    coverImage: '/assets/covers/the-stationery-shop.jpg',
    title: 'The Stationery Shop',
    author: 'Marjan Kamali',
    genre: 'Romance',
    status: 'read',
    rating: 5,
    pages: 320,
    year: 2019,
    finishedDate: 'Nov 2026',
    shelfGroup: 'Popular',
    coverStyle: 'arch',
    palette: { bg: '#7A4252', accent: '#F2DFC6', text: '#FAF3F0', secondary: '#4A2430' },
    summary: [
      'In bustling 1953 Tehran, dreamy teenager Roya finds refuge inside Mr. Fakhri’s fragrant stationery shop filled with fountain pens, ink bottles, and poetry. There she meets Bahman — an idealistic boy with a passion for justice — and their shared love of literature sparks an unforgettable first love.',
      'On the eve of their engagement, sudden political upheaval tears them apart inside the crowded town square, sending Roya across the ocean to build a quiet new life in America while carrying one unanswered question for six decades.',
      'Spanning continents and generations, Kamali crafts an aching, luminous tale of memory, fate, and finding peace in the stories we never quite stopped writing.'
    ],
    quotes: [
      'Sometimes what feels like an ending is simply the bend in the road where life asks us to keep trusting.'
    ],
    notes: 'Deeply moving, fragrant with poetry and rosewater, and unforgettable right up to its final chapter.'
  },
  {
    id: 'november-9',
    coverImage: '/assets/covers/november-9.jpg',
    title: 'November 9',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 5,
    pages: 320,
    year: 2015,
    finishedDate: 'Nov 2026',
    shelfGroup: 'Popular',
    coverStyle: 'bloom',
    palette: { bg: '#2C3144', accent: '#E5B4A8', text: '#F6F1EE', secondary: '#1B1E2A' },
    summary: [
      'Fallon meets Ben, an aspiring novelist, on the very last day before she moves across the country from Los Angeles to New York. Their immediate chemistry turns one spontaneous farewell dinner into a promise: meet on November 9 once every year for five years, with zero contact in between.',
      'Across each fleeting autumn reunion, Fallon rebuilds her confidence and dreams while Ben quietly writes a novel inspired by their lives. Between laughter, timing, and tender honesty, the line between fiction and truth begins to blur.',
      'Emotional, clever, and impossible to put down once the final November arrives.'
    ],
    quotes: [
      'You’ll never be able to find yourself if you’re lost in someone else.'
    ],
    notes: 'That twist in the later chapters caught me completely off guard!'
  },
  {
    id: 'it-starts-with-us',
    coverImage: '/assets/covers/it-starts-with-us.jpg',
    title: 'It Starts with Us',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 344,
    year: 2022,
    finishedDate: 'Oct 2026',
    shelfGroup: 'Popular',
    coverStyle: 'floral',
    palette: { bg: '#3E5E72', accent: '#E8D6B3', text: '#F4F1EC', secondary: '#263C4A' },
    summary: [
      'Picking up directly after It Ends with Us, Lily and her ex-husband Ryle have settled into a steady co-parenting rhythm when Lily unexpectedly crosses paths again with her first love, Atlas Corrigan.',
      'Alternating gently between Lily’s and Atlas’s perspectives, the novel celebrates healing, second chances, and the quiet joy of finally being loved with safety, patience, and laughter.',
      'Tender, hopeful, and filled with the warmth fans wished for Atlas from the very beginning.'
    ],
    quotes: [
      'You are my favorite person to remember.'
    ],
    notes: 'Getting Atlas’s POV made this sequel feel like a warm exhale.'
  },
  {
    id: 'it-ends-with-us',
    coverImage: '/assets/covers/it-ends-with-us.jpg',
    title: 'It Ends with Us',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 376,
    year: 2016,
    finishedDate: 'Oct 2026',
    shelfGroup: 'Popular',
    coverStyle: 'bloom',
    palette: { bg: '#5B4558', accent: '#E8C5C8', text: '#F7F1F3', secondary: '#3E2E3C' },
    summary: [
      'Lily Bloom moves to Boston determined to build a life wholly different from her childhood, opening an eccentric floral shop. When she meets charismatic neurosurgeon Ryle Kincaid, everything sparkles with effortless promise.',
      'Yet beneath the charm surface painful fractures echoing her past. Interwoven with heartfelt journal letters to her teenage self and the return of first love Atlas Corrigan, Lily faces an agonizing choice between hope and self-preservation.',
      'Raw, compassionate, and deeply emotional — a story celebrating courage and breaking inherited patterns.'
    ],
    quotes: [
      'Just keep swimming.'
    ],
    notes: 'Unflinching and heartfelt — one of the most talked-about modern romances for a reason.'
  },
  {
    id: 'verity',
    coverImage: '/assets/covers/verity.jpg',
    title: 'Verity',
    author: 'Colleen Hoover',
    genre: 'Thriller',
    status: 'read',
    rating: 5,
    pages: 341,
    year: 2018,
    finishedDate: 'Sep 2026',
    shelfGroup: 'Popular',
    coverStyle: 'portal',
    palette: { bg: '#202226', accent: '#C8B08A', text: '#F4F1EC', secondary: '#141518' },
    summary: [
      'Struggling writer Lowen Ashleigh accepts the offer of a lifetime: finish the remaining books in a bestselling thriller series on behalf of injured author Verity Crawford. Arriving at the Crawford estate to sort through notes, Lowen uncovers a hidden, unpublished autobiography.',
      'Page by chilling page, the manuscript exposes shocking confessions about Verity’s marriage and family that were never meant to be read — pulling Lowen into a twisting labyrinth of obsession, deception, and impossible doubt.',
      'Dark, hypnotic, and endlessly debated for its haunting final letter.'
    ],
    quotes: [
      'Find what you love and let it kill you.'
    ],
    notes: 'Read in practically one sitting! Still can’t stop thinking about Team Letter vs Team Manuscript.'
  },
  {
    id: 'silent-patient',
    coverImage: '/assets/covers/silent-patient.jpg',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    genre: 'Thriller',
    status: 'read',
    rating: 5,
    pages: 336,
    year: 2019,
    finishedDate: 'Sep 2026',
    shelfGroup: 'Popular',
    coverStyle: 'minimal',
    palette: { bg: '#38464E', accent: '#D8CFC2', text: '#F5F2EE', secondary: '#222B30' },
    summary: [
      'Alicia Berenson’s life appears luminous until the evening she shoots her husband five times and never speaks another word. Her refusal to explain turns a domestic tragedy into a nationwide mystery — and lands her inside the Grove, a secure psychiatric unit.',
      'Years later, criminal psychotherapist Theo Faber becomes determined to make Alicia talk and unravel the cryptic painting titled Alcestis that she left behind.',
      'A razor-sharp psychological thriller building toward one of modern fiction’s most jaw-dropping twists.'
    ],
    quotes: [
      'Choosing a therapist is a bit like falling in love.'
    ],
    notes: 'Clean, tight pacing and an ending that genuinely floored me.'
  },
  {
    id: 'ugly-love',
    coverImage: '/assets/covers/ugly-love.jpg',
    title: 'Ugly Love',
    author: 'Colleen Hoover',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 344,
    year: 2014,
    finishedDate: 'Aug 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#2B2B30', accent: '#E2B4B8', text: '#F5EFEF', secondary: '#1B1B1F' },
    summary: [
      'When Tate Collins meets airline pilot Miles Archer, it is anything but love at first sight — yet their undeniable pull quickly becomes an agreement bound by just two strict rules: never ask about the past, and never expect a future.',
      'Told through alternating timelines between present tension and Miles’s heartbreaking memories, Ugly Love examines how grief locks the heart away and how vulnerability slowly unlocks it again.',
      'Intense, aching, and deeply memorable.'
    ],
    quotes: [
      'Hearts get broken. People die. Love fades. That’s the ugly side of love.'
    ],
    notes: 'Miles’s past chapters hit right in the chest.'
  },
  {
    id: 'twisted-love',
    coverImage: '/assets/covers/twisted-love.jpg',
    title: 'Twisted Love',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 358,
    year: 2021,
    finishedDate: 'Aug 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'deco',
    palette: { bg: '#6E2027', accent: '#F0D5B8', text: '#FAF2EC', secondary: '#451217' },
    summary: [
      'Alex Volkov is brilliant, cold, and haunted by a tragedy from his past — driven solely by success and vengeance. Ava Chen is bright, free-spirited, and determined to see beauty even in the shadows.',
      'When Ava’s brother asks Alex to watch over her before moving abroad, an icy protector and a radiant sunshine collide into a dramatic, slow-burn romance filled with hidden secrets and high-stakes devotion.',
      'The thrilling opener to Ana Huang’s wildly popular Twisted series.'
    ],
    quotes: [
      'I’d burn the world for you, and I’d enjoy every second of it.'
    ],
    notes: 'Addictive banter and classic grumpy-x-sunshine energy.'
  },
  {
    id: 'twisted-games',
    coverImage: '/assets/covers/twisted-games.jpg',
    title: 'Twisted Games',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 5,
    pages: 454,
    year: 2021,
    finishedDate: 'Jul 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'crest',
    palette: { bg: '#202B48', accent: '#DEC286', text: '#F5EFE4', secondary: '#141A2E' },
    summary: [
      'Stoic, razor-disciplined bodyguard Rhys Larsen lives by two unbreakable rules: protect his clients at all costs, and never become emotionally involved. Then he is assigned to Princess Bridget von Ascheberg — spirited, stubborn, and destined for a throne she never expected to inherit.',
      'Across royal palaces, forbidden hallways, and impossible duties, their fierce slow-burn attraction tests the boundary between crown, honor, and heart.',
      'Widely loved as the emotional crown jewel of the Twisted series.'
    ],
    quotes: [
      'Crawl to me, Princess.'
    ],
    notes: 'Easily my favorite of the entire Twisted quartet!'
  },
  {
    id: 'twisted-hate',
    coverImage: '/assets/covers/twisted-hate.jpg',
    title: 'Twisted Hate',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 520,
    year: 2022,
    finishedDate: 'Jul 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'deco',
    palette: { bg: '#4E1F2A', accent: '#E8B8A2', text: '#F7EFEA', secondary: '#311119' },
    summary: [
      'Sharp-tongued doctor Josh Chen and ambitious law student Jules Ambrose have despised each other since the very first day they met — until a fiery night turns their bitter rivalry into a tense enemies-with-benefits truce.',
      'As Jules fights to outrun the ghosts of her past and Josh confronts cracks beneath his charming facade, pride and vulnerability collide in dramatic fashion.',
      'Witty, intense, and packed with unforgettable tension.'
    ],
    quotes: [
      'If I’m going to fall, I’d rather fall with you.'
    ],
    notes: 'The enemies-to-lovers banter in this one kept me smiling.'
  },
  {
    id: 'twisted-lies',
    coverImage: '/assets/covers/twisted-lies.jpg',
    title: 'Twisted Lies',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 576,
    year: 2022,
    finishedDate: 'Jun 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#1F3B34', accent: '#DFC592', text: '#F5F0E6', secondary: '#13241F' },
    summary: [
      'Charming, dangerous Christian Harper builds empires behind polished smiles — until he becomes fascinated by the sweet, guarded influencer living one floor below: Stella Alonso.',
      'When a sudden stalker threat forces Stella to need protection, a fake-dating arrangement blurs rapidly into obsession, fierce loyalty, and buried truths that could shatter everything.',
      'The glittering, suspenseful finale wrapping up the Twisted series.'
    ],
    quotes: [
      'She wasn’t my weakness. She was my ruin and my salvation.'
    ],
    notes: 'Loved seeing the whole friend group come full circle.'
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
    finishedDate: 'Jun 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#EDE7DC', accent: '#4A553E', text: '#22241E', secondary: '#D6CEBF' },
    summary: [
      'Rather than chasing sweeping overnight transformations, James Clear champions the compounding power of tiny one-percent improvements. Drawing on behavioral psychology, he demonstrates how friction-free systems reliably reshape identity over time.',
      'Through the Four Laws of Behavior Change — make it obvious, attractive, easy, and satisfying — every daily habit becomes legible and gently redesignable.',
      'Practical, crystal-clear, and endlessly re-readable.'
    ],
    quotes: [
      'You do not rise to the level of your goals. You fall to the level of your systems.'
    ],
    notes: 'Literally helped build my daily reading streak.'
  },
  {
    id: 'master-your-emotions',
    coverImage: '/assets/covers/master-your-emotions.jpg',
    title: 'Master Your Emotions',
    author: 'Thibaut Meurisse',
    genre: 'Self-Help',
    status: 'read',
    rating: 4,
    pages: 169,
    year: 2018,
    finishedDate: 'May 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#2C4256', accent: '#E8D5A8', text: '#F4F1EA', secondary: '#1B2A38' },
    summary: [
      'A crisp, approachable guide to understanding how thoughts, physiology, and stories shape everyday feelings. Thibaut Meurisse breaks down emotional triggers into simple, actionable exercises you can practice immediately.',
      'Instead of suppressing negativity, the book teaches readers how to observe emotions gently, shift unhelpful narratives, and build calm resilience day by day.'
    ],
    quotes: [
      'Your emotions are messengers, not your masters.'
    ],
    notes: 'Quick, structured read with practical mental frameworks.'
  },
  {
    id: 'king-of-wrath',
    coverImage: '/assets/covers/king-of-wrath.jpg',
    title: 'King of Wrath',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 416,
    year: 2022,
    finishedDate: 'May 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'crest',
    palette: { bg: '#1E2A38', accent: '#D9BC84', text: '#F5EFE6', secondary: '#131A24' },
    summary: [
      'Ruthless billionaire Dante Russo never intended to marry — until blackmail forces him into an arranged engagement with poised jewelry heiress Vivian Lau. Neither wants a marriage forged by power plays, yet sparks fly beneath icy exteriors.',
      'A dramatic, high-glamour kickoff to the Kings of Sin series.'
    ],
    quotes: [
      'I don’t share what’s mine.'
    ],
    notes: 'Dante and Vivian’s slow shift from cold duty to fierce devotion was great.'
  },
  {
    id: 'king-of-pride',
    coverImage: '/assets/covers/king-of-pride.jpg',
    title: 'King of Pride',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 448,
    year: 2023,
    finishedDate: 'Apr 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'crest',
    palette: { bg: '#55324C', accent: '#D6E7C3', text: '#FAF6F8', secondary: '#361E30' },
    summary: [
      'Reserved, buttoned-up CEO Kai Young is determined to win his family’s media empire — and impulsive bartender Isabella Valencia is the exact distraction he swore to avoid. Yet behind late-night bookshop chats and club rooftops, opposites spark irresistibly.',
      'A warm, tender opposites-attract entry in the Kings of Sin saga.'
    ],
    quotes: [
      'You make me forget every rule I ever wrote.'
    ],
    notes: 'Loved the library/bookish vibe inside Kai’s world!'
  },
  {
    id: 'king-of-greed',
    coverImage: '/assets/covers/king-of-greed.jpg',
    title: 'King of Greed',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 341,
    year: 2023,
    finishedDate: 'Apr 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'deco',
    palette: { bg: '#21382D', accent: '#DFC487', text: '#F5EFE6', secondary: '#14241C' },
    summary: [
      'Dominic Davenport built an empire from nothing — yet in chasing endless wealth, he neglected the very woman who stood beside him from the beginning. When Alessandra decides she finally deserves more, Dominic must learn whether love can be rebuilt from the ashes of ambition.',
      'A compelling groveling second-chance marriage drama.'
    ],
    quotes: [
      'You can’t buy back the time you broke someone’s heart.'
    ],
    notes: 'Dominic really had to earn every inch of forgiveness!'
  },
  {
    id: 'king-of-sloth',
    coverImage: '/assets/covers/king-of-sloth.jpg',
    title: 'King of Sloth',
    author: 'Ana Huang',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 440,
    year: 2024,
    finishedDate: 'Mar 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#4A2B36', accent: '#E8CFC4', text: '#F7EFEA', secondary: '#2E1921' },
    summary: [
      'Charming, effortlessly wealthy Xavier Castillo coasts through life hiding behind effortless wit, while fierce publicist Sloane Kensington refuses to play his games. Forced to work side by side after a family crisis, layers melt away into something unexpectedly vulnerable.',
      'Sharp banter wrapped around quiet loyalty and surprising heart.'
    ],
    quotes: [
      'She was the only person who looked past the shine and saw the cracks.'
    ],
    notes: 'Sloane and Xavier have awesome chemistry.'
  },
  {
    id: 'do-epic-shit',
    coverImage: '/assets/covers/do-epic-shit.jpg',
    title: 'Do Epic Shit',
    author: 'Ankur Warikoo',
    genre: 'Self-Help',
    status: 'read',
    rating: 4,
    pages: 312,
    year: 2021,
    finishedDate: 'Mar 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#1D2C4D', accent: '#E8D5A8', text: '#F5F2EB', secondary: '#111A30' },
    summary: [
      'Written as a punchy, candid collection of reflections, hard-earned lessons, and honest failures, Ankur Warikoo shares practical thoughts on money, career, habits, relationships, and taking bold leaps without waiting for perfection.',
      'Easy to dip into anytime you need clarity, perspective, or a gentle nudge toward action.'
    ],
    quotes: [
      'Awareness is the greatest superpower you will ever possess.'
    ],
    notes: 'Highlighted half a dozen simple reminders worth revisiting yearly.'
  },
  {
    id: 'wings-of-fire',
    coverImage: '/assets/covers/wings-of-fire.jpg',
    title: 'Wings of Fire',
    author: 'A. P. J. Abdul Kalam',
    genre: 'Classic',
    status: 'read',
    rating: 5,
    pages: 180,
    year: 1999,
    finishedDate: 'Feb 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'dunes',
    palette: { bg: '#7A3E24', accent: '#F2D6A2', text: '#FAF2E6', secondary: '#4A2414' },
    summary: [
      'The inspiring autobiography of Dr. A. P. J. Abdul Kalam — tracing his humble childhood in Rameswaram through decades of perseverance, teamwork, and vision that helped shape India’s space and missile programs.',
      'Humble, deeply patriotic, and full of enduring wisdom for dreamers, students, and builders of every generation.'
    ],
    quotes: [
      'Dream is not that which you see while sleeping; it is something that does not let you sleep.'
    ],
    notes: 'A timeless classic every Indian reader carries close to the heart.'
  },
  {
    id: 'why-i-am-an-atheist',
    coverImage: '/assets/covers/why-i-am-an-atheist.jpg',
    title: 'Why I Am an Atheist',
    author: 'Bhagat Singh',
    genre: 'Classic',
    status: 'read',
    rating: 5,
    pages: 30,
    year: 1930,
    finishedDate: 'Feb 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'minimal',
    palette: { bg: '#5C1E22', accent: '#EFE0C6', text: '#FAF4EB', secondary: '#3A1215' },
    summary: [
      'Written inside Lahore Central Jail in 1930, Bhagat Singh’s landmark essay calmly and lucidly explains his turn toward rationalism, humanism, and independent thought during the height of India’s freedom struggle.',
      'Brief yet astonishingly fearless — a vivid testament to the intellectual clarity and courage of a young revolutionary.'
    ],
    quotes: [
      'Criticism and independent thinking are the two indispensable qualities of a revolutionary.'
    ],
    notes: 'Only 30 pages, yet it stays echoing in your mind for years.'
  },
  {
    id: 'i-died-too-early',
    title: 'I Died Too Early',
    author: 'Sumitra Manda',
    genre: 'Romance',
    status: 'read',
    rating: 4,
    pages: 184,
    year: 2023,
    finishedDate: 'Jan 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'floral',
    palette: { bg: '#4E3144', accent: '#E8C6C8', text: '#FAF2F3', secondary: '#301C29' },
    summary: [
      'A poignant collection of contemporary poetry, prose, and quiet reflections giving voice to emotional exhaustion, heartbreak, growing up too quickly, and loving deeply even when it hurts.',
      'At its heart, it is a tender reminder that healing is slow, non-linear, and begins in small everyday moments of self-acceptance.'
    ],
    quotes: [
      'I died in pieces. But the day I started loving myself, the broken parts began blooming again.'
    ],
    notes: 'Soft, honest verses that feel like a late-night journal entry.'
  },

  // ================= CURRENTLY READING (1 BOOK) =================
  {
    id: 'you-only-live-once',
    coverImage: '/assets/covers/you-only-live-once.jpg',
    title: 'You Only Live Once',
    author: 'Stuti Changle',
    genre: 'Adventure',
    status: 'reading',
    currentPage: 96,
    rating: 0,
    pages: 256,
    year: 2021,
    addedDate: 'Dec 2026',
    shelfGroup: 'New Reads',
    coverStyle: 'dunes',
    palette: { bg: '#2C5E6B', accent: '#F2D99B', text: '#FAF6EE', secondary: '#1B3D47' },
    summary: [
      'Three complete strangers longing to escape the predictable rhythms of everyday life cross paths at a beachside café in Goa — embarking on a spontaneous journey of friendship, laughter, and self-discovery.',
      'A joyful, feel-good celebration of second chances, chasing joy, and saying yes to the moment right in front of you.'
    ],
    quotes: [
      'Find your tribe, follow your compass, and don’t postpone your life.'
    ],
    notes: 'Loving the breezy travel vibe so far!'
  },

  // ================= QUEUE TO BE READ (5 BOOKS) =================
  {
    id: 'crime-and-punishment',
    coverImage: '/assets/covers/crime-and-punishment.jpg',
    title: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    genre: 'Classic',
    status: 'to-read',
    rating: 0,
    pages: 581,
    year: 1866,
    priority: 'High',
    addedDate: 'Dec 2026',
    coverStyle: 'portrait',
    palette: { bg: '#2B2220', accent: '#C8A96E', text: '#F5EFE4', secondary: '#181210' },
    summary: [
      'In feverish, rain-soaked St. Petersburg, impoverished student Rodion Raskolnikov formulates a daring theory dividing humanity into ordinary and extraordinary souls — leading him to commit a terrible crime and plunge into an unforgettable duel with his own conscience.',
      'One of world literature’s crowning psychological masterpieces.'
    ],
    quotes: [
      'Pain and suffering are always inevitable for a large intelligence and a deep heart.'
    ],
    notes: 'Queued up right after finishing You Only Live Once.'
  },
  {
    id: '1984',
    coverImage: '/assets/covers/1984.jpg',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    status: 'to-read',
    rating: 0,
    pages: 328,
    year: 1949,
    priority: 'High',
    addedDate: 'Dec 2026',
    coverStyle: 'eye',
    palette: { bg: '#6E1E1E', accent: '#F0D9B5', text: '#FAF3E7', secondary: '#3D1111' },
    summary: [
      'In the soot-grey ruins of Airstrip One, Winston Smith rewrites history inside the Ministry of Truth beneath the ever-watchful gaze of Big Brother — until he dares to start a secret diary and pursue forbidden freedom.',
      'Orwell’s razor-sharp meditation on truth, language, and power.'
    ],
    quotes: [
      'Who controls the past controls the future.'
    ],
    notes: 'Essential classic sitting at the very top of my wishlist.'
  },
  {
    id: 'murder-of-roger-ackroyd',
    coverImage: '/assets/covers/murder-of-roger-ackroyd.jpg',
    title: 'The Murder of Roger Ackroyd',
    author: 'Agatha Christie',
    genre: 'Mystery',
    status: 'to-read',
    rating: 0,
    pages: 256,
    year: 1926,
    priority: 'High',
    addedDate: 'Dec 2026',
    coverStyle: 'deco',
    palette: { bg: '#302A24', accent: '#C8A96E', text: '#F5EFE4', secondary: '#1B1714' },
    summary: [
      'In the quiet English village of King’s Abbot, wealthy Roger Ackroyd dies inside his locked study just after learning a scandalous secret. Retired neighbor Hercule Poirot emerges from tending vegetable marrows to investigate one of the most ingeniously plotted mysteries ever written.'
    ],
    quotes: [
      'The truth, however ugly in itself, is always curious and beautiful to seekers after it.'
    ],
    notes: 'Heard the twist changed detective fiction forever — avoiding all spoilers!'
  },
  {
    id: 'tolstoy-short-stories',
    coverImage: '/assets/covers/tolstoy-short-stories.jpg',
    title: 'Greatest Short Stories of Leo Tolstoy',
    author: 'Leo Tolstoy',
    genre: 'Classic',
    status: 'to-read',
    rating: 0,
    pages: 384,
    year: 2009,
    priority: 'Medium',
    addedDate: 'Dec 2026',
    coverStyle: 'arch',
    palette: { bg: '#4E4438', accent: '#E5D3B3', text: '#FAF4EA', secondary: '#302921' },
    summary: [
      'A timeless treasury of Leo Tolstoy’s most celebrated shorter works — exploring human longing, forgiveness, greed, mortality, and quiet moral grace with unmatched clarity and compassion.'
    ],
    quotes: [
      'Everyone thinks of changing the world, but no one thinks of changing himself.'
    ],
    notes: 'Perfect companion for slow weekend mornings.'
  },
  {
    id: 'i-know-how-you-feel-stranger',
    coverImage: '/assets/covers/i-know-how-you-feel-stranger.jpg',
    title: 'Dear Stranger, I Know How You Feel',
    author: 'Ashish Bagrecha',
    genre: 'Self-Help',
    status: 'to-read',
    rating: 0,
    pages: 198,
    year: 2019,
    priority: 'Medium',
    addedDate: 'Dec 2026',
    coverStyle: 'floral',
    palette: { bg: '#3E5763', accent: '#E8D8BE', text: '#F6F2EC', secondary: '#24343C' },
    summary: [
      'Structured as thirty warm, poetic letters and reminders — one for each day of the month — written like a comforting hug from a friend who genuinely understands loneliness, anxiety, self-forgiveness, and the quiet strength of healing one day at a time.'
    ],
    quotes: [
      'It is okay not to be okay. Take it one gentle day at a time.'
    ],
    notes: 'Saving this to read one letter per morning.'
  }
];
