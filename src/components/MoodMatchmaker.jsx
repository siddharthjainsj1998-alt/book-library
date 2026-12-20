import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, BookOpen, Coffee, CloudRain, Search, Feather, Moon } from 'lucide-react';
import BookCover from './BookCover';

const MOODS = [
  { id: 'cozy', label: 'Cozy & Healing', icon: Coffee, genres: ['Classic', 'Self-Help', 'Romance'] },
  { id: 'rainy', label: 'Rainy Afternoon', icon: CloudRain, genres: ['Classic', 'Adventure', 'Fantasy'] },
  { id: 'mystery', label: 'Page-Turner Mystery', icon: Search, genres: ['Mystery', 'Thriller', 'Horror'] },
  { id: 'poetic', label: 'Deep & Poetic', icon: Feather, genres: ['Dystopian', 'Classic', 'Adventure'] },
  { id: 'latenight', label: 'Late-Night Feels', icon: Moon, genres: ['Romance', 'Science Fiction', 'Fantasy'] }
];

export default function MoodMatchmaker({ books, onOpenBook }) {
  const [activeMoodId, setActiveMoodId] = useState('cozy');
  const [pickSeed, setPickSeed] = useState(0);

  const activeMood = MOODS.find((m) => m.id === activeMoodId) || MOODS[0];

  const candidates = useMemo(() => {
    const matched = books.filter((b) => activeMood.genres.includes(b.genre));
    return matched.length > 0 ? matched : books;
  }, [books, activeMood]);

  const pickedBook = candidates[pickSeed % Math.max(1, candidates.length)];

  const handleSurprise = () => {
    if (candidates.length <= 1) return;
    setPickSeed((s) => s + 1 + Math.floor(Math.random() * (candidates.length - 1)));
  };

  return (
    <section className="mood-section" aria-label="Mood matchmaker book recommender">
      <div className="container">
        <div className="mood-panel">
          <div className="mood-left">
            <span className="spotlight-eyebrow">What Should I Read Tonight?</span>
            <h2 className="mood-heading">Mood Matchmaker</h2>
            <p className="mood-sub">
              Pick a vibe from your own shelves or shuffle for a cozy surprise recommendation.
            </p>

            <div className="mood-pills-grid">
              {MOODS.map((mood) => {
                const Icon = mood.icon;
                const active = mood.id === activeMoodId;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    className={`mood-card-btn ${active ? 'active' : ''}`}
                    onClick={() => {
                      setActiveMoodId(mood.id);
                      setPickSeed(0);
                    }}
                  >
                    <Icon size={15} />
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="pill-btn pill-btn--sage"
              style={{ marginTop: 18, alignSelf: 'flex-start' }}
              onClick={handleSurprise}
            >
              <Shuffle size={15} />
              Surprise Me
            </button>
          </div>

          <div className="mood-right">
            <AnimatePresence mode="wait">
              {pickedBook && (
                <motion.div
                  key={`${activeMoodId}-${pickedBook.id}`}
                  className="mood-pick-card"
                  initial={{ opacity: 0, rotateY: -22, scale: 0.92 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 22, scale: 0.92 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mood-pick-cover" onClick={() => onOpenBook(pickedBook)}>
                    <div className="book-cover-stage">
                      <BookCover book={pickedBook} />
                    </div>
                  </div>
                  <div className="mood-pick-meta">
                    <span className="bento-chip" style={{ background: 'var(--pistachio-soft)', color: 'var(--pistachio-deep)', border: 'none' }}>
                      {pickedBook.status === 'read' ? 'Beloved Re-read' : 'Next on Queue'}
                    </span>
                    <h3 className="mood-pick-title">{pickedBook.title}</h3>
                    <p className="mood-pick-author">by {pickedBook.author}</p>
                    <p className="mood-pick-snippet">
                      {pickedBook.summary?.[0]?.slice(0, 145)}…
                    </p>
                    <button
                      type="button"
                      className="pill-btn pill-btn--cream"
                      style={{ alignSelf: 'flex-start', padding: '7px 15px', fontSize: '0.8rem' }}
                      onClick={() => onOpenBook(pickedBook)}
                    >
                      <BookOpen size={14} />
                      Peek Inside
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
