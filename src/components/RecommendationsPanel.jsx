import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, Plus, Check, Loader2 } from 'lucide-react';
import { fetchBookDetails } from '../utils/bookLookup';
import BookCover from './BookCover';

// Free, open-source Open Library subject slug mapping (no API keys, no paid services)
const GENRE_TO_SUBJECT = {
  Classic: 'classic_literature',
  Romance: 'romance',
  Fantasy: 'fantasy',
  Mystery: 'mystery',
  'Science Fiction': 'science_fiction',
  Dystopian: 'dystopia',
  'Self-Help': 'self-help',
  Adventure: 'adventure',
  Horror: 'horror',
  Thriller: 'thriller'
};

// Free public-domain/open classic fallback list if offline
const OFFLINE_FALLBACKS = [
  {
    key: '/works/OL66554W',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Classic',
    year: 1813,
    pages: 279,
    coverImage: 'https://covers.openlibrary.org/b/id/8231990-L.jpg?default=false',
    palette: { bg: '#6E4564', accent: '#E8D6B3', text: '#FAF5F8', secondary: '#45283E' },
    coverStyle: 'floral'
  },
  {
    key: '/works/OL1532645W',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    genre: 'Classic',
    year: 1943,
    pages: 96,
    coverImage: 'https://covers.openlibrary.org/b/id/8225261-L.jpg?default=false',
    palette: { bg: '#3E657A', accent: '#F2D79B', text: '#F5EFE4', secondary: '#243D4B' },
    coverStyle: 'dunes'
  },
  {
    key: '/works/OL262421W',
    title: 'Emma',
    author: 'Jane Austen',
    genre: 'Romance',
    year: 1815,
    pages: 474,
    coverImage: 'https://covers.openlibrary.org/b/id/8235116-L.jpg?default=false',
    palette: { bg: '#8C4E65', accent: '#F2DFC6', text: '#FAF3F0', secondary: '#5C2F40' },
    coverStyle: 'bloom'
  },
  {
    key: '/works/OL450063W',
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    genre: 'Fantasy',
    year: 1911,
    pages: 331,
    coverImage: 'https://covers.openlibrary.org/b/id/8231856-L.jpg?default=false',
    palette: { bg: '#4E6B48', accent: '#EFE4C8', text: '#F7F4EC', secondary: '#31442D' },
    coverStyle: 'floral'
  }
];

const FALLBACK_PALETTES = [
  { bg: '#55324C', accent: '#D6E7C3', text: '#FAF6F8', secondary: '#3A2033' },
  { bg: '#3E657A', accent: '#E8D6B3', text: '#F4F2EE', secondary: '#233B48' },
  { bg: '#4E6B48', accent: '#F0E4CC', text: '#F7F4EC', secondary: '#2F432B' },
  { bg: '#7A4252', accent: '#F2DFCE', text: '#FAF3F0', secondary: '#4C2530' }
];

export default function RecommendationsPanel({ books, onAddSuggested }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState(null);
  const [shuffleOffset, setShuffleOffset] = useState(0);

  // Derive top favorite genres weighted by user's star ratings
  const tasteProfile = useMemo(() => {
    const read = books.filter((b) => b.status === 'read');
    const scoreByGenre = {};
    read.forEach((b) => {
      const weight = (Number(b.rating) || 3) + 1;
      scoreByGenre[b.genre] = (scoreByGenre[b.genre] || 0) + weight;
    });
    const rankedGenres = Object.entries(scoreByGenre)
      .sort((a, b) => b[1] - a[1])
      .map(([g]) => g);

    const existingTitles = new Set(
      books.map((b) => b.title.trim().toLowerCase().replace(/[^a-z0-9]/g, ''))
    );

    const topRatedSample = [...read].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];
    return {
      topGenres: rankedGenres.slice(0, 2).length ? rankedGenres.slice(0, 2) : ['Classic', 'Romance'],
      existingTitles,
      favoriteBookTitle: topRatedSample?.title || 'your shelf'
    };
  }, [books]);

  const loadSuggestions = useCallback(async (offset = 0) => {
    setLoading(true);
    try {
      const collected = [];
      const seen = new Set(tasteProfile.existingTitles);

      for (let gIdx = 0; gIdx < tasteProfile.topGenres.length; gIdx++) {
        const genre = tasteProfile.topGenres[gIdx];
        const subject = GENRE_TO_SUBJECT[genre] || 'classic_literature';
        const res = await fetch(
          `https://openlibrary.org/subjects/${subject}.json?limit=18&offset=${(offset * 4) % 40}`
        );
        if (!res.ok) continue;
        const data = await res.json();
        const works = data.works || [];
        let pickedForGenre = 0;

        for (const w of works) {
          const title = (w.title || '').trim();
          const norm = title.toLowerCase().replace(/[^a-z0-9]/g, '');
          // Prefer clean Latin/English titles for readability
          const isReadableLatin = /^[a-zA-Z0-9\s'".,:;!?&\-()’—éèêàáíóúñ]+$/.test(title);
          if (!title || !isReadableLatin || seen.has(norm) || !w.cover_id) continue;
          seen.add(norm);

          collected.push({
            id: `sug-${w.key || norm}`,
            workKey: w.key || null,
            title,
            author: w.authors?.[0]?.name || 'Classic Author',
            genre,
            year: w.first_publish_year || 1995,
            pages: 280,
            coverImage: `https://covers.openlibrary.org/b/id/${w.cover_id}-L.jpg?default=false`,
            palette: FALLBACK_PALETTES[collected.length % FALLBACK_PALETTES.length],
            coverStyle: 'arch',
            reason: `Because you enjoyed ${genre} reads`
          });

          pickedForGenre++;
          if (pickedForGenre >= 2) break;
        }
      }

      if (collected.length > 0) {
        setSuggestions(collected.slice(0, 4));
      } else {
        setSuggestions(
          OFFLINE_FALLBACKS.filter(
            (b) => !tasteProfile.existingTitles.has(b.title.toLowerCase().replace(/[^a-z0-9]/g, ''))
          ).slice(0, 4).map((b) => ({ ...b, id: `sug-${b.title}`, reason: `Curated ${b.genre} pick` }))
        );
      }
    } catch {
      setSuggestions(
        OFFLINE_FALLBACKS.map((b) => ({
          ...b,
          id: `sug-${b.title}`,
          reason: `Curated ${b.genre} classic`
        }))
      );
    } finally {
      setLoading(false);
    }
  }, [tasteProfile]);

  useEffect(() => {
    loadSuggestions(shuffleOffset);
  }, [shuffleOffset]);

  const handleAddClick = async (sug) => {
    if (addingId) return;
    setAddingId(sug.id);
    try {
      const enriched = await fetchBookDetails(sug);
      const nowMonth = new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' });
      onAddSuggested({
        id: `book-${Date.now()}`,
        title: enriched.title,
        author: enriched.author,
        genre: enriched.genre,
        status: 'to-read',
        rating: 0,
        pages: Number(enriched.pages) || 280,
        year: Number(enriched.year) || new Date().getFullYear(),
        priority: 'Medium',
        addedDate: nowMonth,
        shelfGroup: 'New Reads',
        coverImage: enriched.coverImage || sug.coverImage,
        coverStyle: enriched.coverStyle,
        palette: enriched.palette,
        summary: enriched.summary,
        quotes: enriched.quotes || [],
        notes: `Suggested based on your ${sug.genre} reading history.`
      });
      setSuggestions((prev) => prev.filter((item) => item.id !== sug.id));
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className="suggestions-section" id="suggestions" aria-label="Personalized book suggestions">
      <div className="container">
        <div className="suggestions-header-row">
          <div>
            <span className="spotlight-eyebrow">
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              Free Open Library Suggestions · Based on Your History
            </span>
            <h2 className="shelf-title">Recommended for You</h2>
            <p className="shelf-subtitle">
              Tailored from your top-rated shelves:{' '}
              <strong>{tasteProfile.topGenres.join(' & ')}</strong> (inspired by{' '}
              <em>{tasteProfile.favoriteBookTitle}</em>).
            </p>
          </div>

          <button
            type="button"
            className="pill-btn pill-btn--cream"
            onClick={() => setShuffleOffset((n) => n + 1)}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            {loading ? 'Refreshing…' : 'Refresh Picks'}
          </button>
        </div>

        {loading && suggestions.length === 0 ? (
          <div className="suggestions-loading">
            <Loader2 size={20} className="spin" />
            <span>Curating suggestions from Open Library based on your reading history…</span>
          </div>
        ) : (
          <div className="suggestions-grid">
            <AnimatePresence mode="popLayout">
              {suggestions.map((sug, idx) => {
                const alreadyAdded = tasteProfile.existingTitles.has(
                  sug.title.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
                );
                const isAdding = addingId === sug.id;
                return (
                  <motion.article
                    key={sug.id}
                    layout
                    className="suggestion-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                  >
                    <div className="suggestion-cover-wrap">
                      <div className="book-cover-stage">
                        <BookCover book={sug} mini />
                      </div>
                    </div>

                    <div className="suggestion-body">
                      <span className="suggestion-reason">{sug.reason}</span>
                      <h3 className="suggestion-title">{sug.title}</h3>
                      <p className="suggestion-author">
                        {sug.author} · {sug.year}
                      </p>

                      <div className="suggestion-foot">
                        <span className="book-meta-genre">{sug.genre}</span>
                        <button
                          type="button"
                          className={`suggestion-add-btn ${alreadyAdded ? 'added' : ''}`}
                          disabled={alreadyAdded || isAdding}
                          onClick={() => handleAddClick(sug)}
                        >
                          {isAdding ? (
                            <>
                              <Loader2 size={12} className="spin" />
                              Adding…
                            </>
                          ) : alreadyAdded ? (
                            <>
                              <Check size={12} />
                              On Shelf
                            </>
                          ) : (
                            <>
                              <Plus size={12} />
                              Add to Future
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
