// Free, open, zero-key metadata lookup using Open Library (Internet Archive)
// and Wikipedia REST API (Creative Commons fallback for descriptions).

const GENRE_KEYWORDS = [
  { genre: 'Science Fiction', keys: ['science fiction', 'sci-fi', 'space', 'cyberpunk', 'dystopia', 'time travel', 'robots', 'alien', 'arrakis', 'future'] },
  { genre: 'Dystopian', keys: ['dystopian', 'totalitarian', 'surveillance', 'apocalyptic', 'post-apocalyptic', 'big brother'] },
  { genre: 'Fantasy', keys: ['fantasy', 'magic', 'wizard', 'dragon', 'mythology', 'witch', 'fairies', 'sorcery', 'epic'] },
  { genre: 'Mystery', keys: ['mystery', 'detective', 'whodunit', 'crime', 'murder', 'investigation', 'poirot', 'clue'] },
  { genre: 'Thriller', keys: ['thriller', 'suspense', 'psychological', 'espionage', 'noir', 'conspiracy'] },
  { genre: 'Horror', keys: ['horror', 'ghost', 'gothic', 'vampire', 'supernatural', 'haunted', 'terror'] },
  { genre: 'Romance', keys: ['romance', 'love story', 'contemporary romance', 'relationship', 'love'] },
  { genre: 'Self-Help', keys: ['self-help', 'habits', 'productivity', 'psychology', 'personal development', 'motivation', 'mindfulness', 'business'] },
  { genre: 'Adventure', keys: ['adventure', 'quest', 'journey', 'survival', 'expedition', 'sea', 'islands'] },
  { genre: 'Classic', keys: ['classic', 'classics', 'literature', '19th century', 'victorian', 'modernist', 'tragedy'] }
];

const FALLBACK_PALETTES = [
  { bg: '#55324C', accent: '#D6E7C3', text: '#FAF6F8', secondary: '#3A2033' },
  { bg: '#1D332B', accent: '#CBB17A', text: '#F4EDE0', secondary: '#14241E' },
  { bg: '#2B363C', accent: '#D9C8A9', text: '#F1ECE4', secondary: '#1D2529' },
  { bg: '#5C1E22', accent: '#E5D3B3', text: '#F5EFE4', secondary: '#3E1215' },
  { bg: '#3B2C42', accent: '#D9C2A3', text: '#F5EFE8', secondary: '#271C2C' }
];

const FALLBACK_STYLES = ['arch', 'crest', 'floral', 'deco', 'portal', 'minimal'];

function mapGenre(subjects = []) {
  const joined = subjects.join(' ').toLowerCase();
  for (const item of GENRE_KEYWORDS) {
    if (item.keys.some((k) => joined.includes(k))) {
      return item.genre;
    }
  }
  return 'Classic';
}

function cleanDescriptionText(raw) {
  if (!raw) return '';
  let text = typeof raw === 'string' ? raw : raw.value || '';
  // Strip common markdown links/formatting artifacts from Open Library descriptions
  text = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/(^|\s)_([^_]+)_(?=$|[\s.,;:!?])/g, '$1$2')
    .replace(/_/g, '')
    .replace(/--+/g, '—')
    .replace(/\(Source:[^)]+\)/gi, '')
    .replace(/\s*Contains[\s\S]*$/i, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return text;
}

function splitIntoParagraphs(text) {
  if (!text) return [];
  const rawParas = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 20);
  if (rawParas.length >= 2) return rawParas.slice(0, 4);

  // Break one long paragraph gracefully into 2-3 readable paragraphs
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  if (sentences.length <= 3) return [text];
  const chunkSize = Math.ceil(sentences.length / 2);
  const first = sentences.slice(0, chunkSize).join(' ').trim();
  const second = sentences.slice(chunkSize).join(' ').trim();
  return [first, second].filter(Boolean);
}

/**
 * Search free Open Library catalog by book name only.
 * Returns up to 5 clean candidate records for instant selection.
 */
export async function searchBooksByName(query, signal) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(trimmed)}&fields=key,title,author_name,first_publish_year,number_of_pages_median,cover_i,subject,first_sentence,edition_count&limit=12`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Open Library search failed');
  const data = await res.json();

  const normQuery = trimmed.toLowerCase();
  const docs = data.docs || [];
  // Prioritize widely read editions with exact title match + cover image
  const sorted = [...docs].sort((a, b) => {
    const exactA = (a.title || '').trim().toLowerCase() === normQuery ? 120 : 0;
    const exactB = (b.title || '').trim().toLowerCase() === normQuery ? 120 : 0;
    const edA = Math.min(a.edition_count || 0, 200);
    const edB = Math.min(b.edition_count || 0, 200);
    const covA = a.cover_i ? 60 : 0;
    const covB = b.cover_i ? 60 : 0;
    return (exactB + edB + covB) - (exactA + edA + covA);
  });

  // Deduplicate by normalized title + first author
  const seen = new Set();
  const results = [];
  for (const doc of sorted) {
    const title = (doc.title || '').trim();
    const author = doc.author_name?.[0] || 'Unknown Author';
    const dedupeKey = `${title.toLowerCase()}::${author.toLowerCase()}`;
    if (!title || seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const paletteIdx = results.length % FALLBACK_PALETTES.length;
    results.push({
      workKey: doc.key || null,
      title,
      author,
      year: doc.first_publish_year || new Date().getFullYear(),
      pages: doc.number_of_pages_median || 280,
      genre: mapGenre(doc.subject || []),
      coverImage: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg?default=false` : null,
      coverThumb: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg?default=false` : null,
      firstSentence: Array.isArray(doc.first_sentence)
        ? doc.first_sentence[0]
        : doc.first_sentence || '',
      palette: FALLBACK_PALETTES[paletteIdx],
      coverStyle: FALLBACK_STYLES[results.length % FALLBACK_STYLES.length]
    });

    if (results.length >= 5) break;
  }
  return results;
}

/**
 * Automatically enrich a selected book record with full summary description
 * from Open Library Works API, falling back to Wikipedia REST API (free, CC).
 */
export async function fetchBookDetails(candidate) {
  let description = '';
  let wikiThumb = null;

  // 1) Try Open Library Works description
  if (candidate.workKey) {
    try {
      const workRes = await fetch(`https://openlibrary.org${candidate.workKey}.json`);
      if (workRes.ok) {
        const workData = await workRes.json();
        description = cleanDescriptionText(workData.description);
      }
    } catch {
      // Fall through to Wikipedia
    }
  }

  // 2) Fallback to Wikipedia free REST summary API
  if (!description || description.length < 60 || !candidate.coverImage) {
    const wikiCandidates = [
      `${candidate.title} (novel)`,
      `${candidate.title} (book)`,
      candidate.title
    ];
    for (const term of wikiCandidates) {
      try {
        const wikiRes = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(term)}`
        );
        if (!wikiRes.ok) continue;
        const wikiData = await wikiRes.json();
        if (wikiData.type === 'disambiguation') continue;
        if (!description || description.length < 60) {
          description = cleanDescriptionText(wikiData.extract);
        }
        if (!candidate.coverImage && wikiData.thumbnail?.source) {
          wikiThumb = wikiData.thumbnail.source;
        }
        if (description && description.length >= 60) break;
      } catch {
        // Continue trying fallback terms
      }
    }
  }

  const summaryParagraphs = splitIntoParagraphs(description);
  const nowMonth = new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' });

  return {
    title: candidate.title,
    author: candidate.author,
    genre: candidate.genre,
    year: candidate.year,
    pages: candidate.pages,
    coverImage: candidate.coverImage || wikiThumb || undefined,
    palette: candidate.palette,
    coverStyle: candidate.coverStyle,
    summary:
      summaryParagraphs.length > 0
        ? summaryParagraphs
        : [
            `${candidate.title} by ${candidate.author} (${candidate.year}) has been added automatically from the Open Library catalog. Open the Notes tab anytime to jot down your own impressions and favorite lines.`
          ],
    quotes: candidate.firstSentence ? [candidate.firstSentence] : [],
    addedDate: nowMonth
  };
}
