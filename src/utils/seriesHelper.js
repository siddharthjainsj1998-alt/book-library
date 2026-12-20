// Automatic Series Recognition & Progress Tracker for Siddharth's personal library.

export const KNOWN_SERIES = [
  {
    id: 'twisted',
    name: 'Twisted',
    author: 'Ana Huang',
    total: 4,
    ids: ['twisted-love', 'twisted-games', 'twisted-hate', 'twisted-lies'],
    color: '#6E2027'
  },
  {
    id: 'kings-of-sin',
    name: 'Kings of Sin',
    author: 'Ana Huang',
    total: 4,
    ids: ['king-of-wrath', 'king-of-pride', 'king-of-greed', 'king-of-sloth'],
    color: '#55324C'
  },
  {
    id: 'morisaki',
    name: 'Morisaki Bookshop',
    author: 'Satoshi Yagisawa',
    total: 2,
    ids: ['morisaki-bookshop', 'more-days-morisaki'],
    color: '#2B4A5B'
  },
  {
    id: 'it-ends-with-us',
    name: 'It Ends With Us',
    author: 'Colleen Hoover',
    total: 2,
    ids: ['it-ends-with-us', 'it-starts-with-us'],
    color: '#5B4558'
  }
];

export function computeSeriesProgress(books = []) {
  return KNOWN_SERIES.map((series) => {
    const matched = books.filter((b) => series.ids.includes(b.id));
    const readCount = matched.filter((b) => b.status === 'read').length;
    return {
      ...series,
      readCount,
      completed: readCount >= series.total,
      pct: Math.min(100, Math.round((readCount / series.total) * 100))
    };
  }).filter((s) => s.readCount > 0);
}

export function getBookSeriesBadge(book) {
  if (!book) return null;
  for (const s of KNOWN_SERIES) {
    if (s.ids.includes(book.id)) {
      const idx = s.ids.indexOf(book.id) + 1;
      return { name: s.name, num: idx, total: s.total, color: s.color };
    }
  }
  return null;
}
