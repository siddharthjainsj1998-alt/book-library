import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  BookOpen,
  Sparkles,
  RefreshCw,
  Plus,
  BookmarkCheck,
  TrendingUp
} from 'lucide-react';
import BookCover from './BookCover';

/**
 * Next-level asymmetric Editorial Bento showcase combining:
 * - Floating 3D Featured Book Podium (Days at the Morisaki Bookshop)
 * - Interactive Rotating Quote Deck (click to shuffle highlighted passages)
 * - Live Animated Reading Sanctuary Stats Card
 * - Quick Magic Add Card
 */
export default function EditorialBento({
  featuredBook,
  books,
  readCount,
  toReadCount,
  totalPages,
  onOpenBook,
  onOpenAddModal,
  onOpenWrapped,
  onOpenQuiz
}) {
  const quotesPool = useMemo(() => {
    const out = [];
    books.forEach((b) => {
      (b.quotes || []).forEach((q) => {
        out.push({ text: q, title: b.title, author: b.author, book: b });
      });
    });
    return out.length > 0
      ? out
      : [
          {
            text: 'When you’re sad, you should always go somewhere where books are waiting for you.',
            title: 'Days at the Morisaki Bookshop',
            author: 'Satoshi Yagisawa',
            book: featuredBook
          }
        ];
  }, [books, featuredBook]);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = quotesPool[quoteIdx % quotesPool.length];

  const avgRating = useMemo(() => {
    const rated = books.filter((b) => b.status === 'read' && b.rating > 0);
    if (!rated.length) return '5.0';
    return (rated.reduce((s, b) => s + b.rating, 0) / rated.length).toFixed(1);
  }, [books]);

  const topGenre = useMemo(() => {
    const counts = {};
    books.filter((b) => b.status === 'read').forEach((b) => {
      counts[b.genre] = (counts[b.genre] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Classic';
  }, [books]);

  const yearlyGoal = 30;
  const pct = Math.min(100, Math.round((readCount / yearlyGoal) * 100));

  return (
    <section className="bento-section" id="featured-read">
      <div className="container">
        <motion.div
          className="spotlight-heading-row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="spotlight-eyebrow">Curated Sanctuary · Editor’s Desk</span>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            Featured &amp; Highlights
          </h2>
        </motion.div>

        <div className="bento-grid">
          {/* ======= CARD 1: Large Featured Book Podium ======= */}
          {featuredBook && (
            <motion.article
              className="bento-card bento-card--spotlight"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bento-spotlight-glow" aria-hidden="true" />
              <div className="bento-spotlight-inner">
                <motion.button
                  type="button"
                  className="bento-podium-book"
                  onClick={() => onOpenBook(featuredBook)}
                  whileHover={{ y: -10, rotateZ: -2, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  aria-label={`Open ${featuredBook.title}`}
                >
                  <div className="bento-orbit-ring" aria-hidden="true" />
                  <div className="book-cover-stage">
                    <BookCover book={featuredBook} />
                  </div>
                </motion.button>

                <div className="bento-spotlight-copy">
                  <span className="bento-chip">
                    <Sparkles size={12} />
                    {featuredBook.shortTag || `Featured · ${featuredBook.genre}`}
                  </span>
                  <h3 className="bento-spotlight-title">{featuredBook.title}</h3>
                  <p className="bento-spotlight-author">by {featuredBook.author}</p>
                  <p className="bento-spotlight-desc">
                    {featuredBook.summary?.[0]?.slice(0, 220)}
                    {(featuredBook.summary?.[0]?.length || 0) > 220 ? '…' : ''}
                  </p>

                  <div className="bento-spotlight-foot">
                    <span className="stars-row" aria-label={`${featuredBook.rating || 5} stars`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={15}
                          fill={n <= (featuredBook.rating || 5) ? '#D6E7C3' : 'transparent'}
                          color="#D6E7C3"
                        />
                      ))}
                    </span>
                    <button
                      type="button"
                      className="pill-btn bento-open-cta"
                      onClick={() => onOpenBook(featuredBook)}
                    >
                      <BookOpen size={15} />
                      Open Book Spread
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* ======= CARD 2: Interactive Rotating Literary Quote Deck ======= */}
          <motion.article
            className="bento-card bento-card--quote"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bento-card-top">
              <span className="bento-label">Line of the Moment</span>
              <button
                type="button"
                className="bento-shuffle-btn"
                onClick={() => setQuoteIdx((i) => (i + 1) % quotesPool.length)}
                title="Show next highlighted quote"
              >
                <RefreshCw size={13} />
                Next Line
              </button>
            </div>

            <div className="bento-quote-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIdx}
                  initial={{ opacity: 0, y: 12, rotateX: -12 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -12, rotateX: 12 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="bento-quote-mark" aria-hidden="true">“</p>
                  <p className="bento-quote-text">{currentQuote.text}</p>
                  <button
                    type="button"
                    className="bento-quote-source"
                    onClick={() => currentQuote.book && onOpenBook(currentQuote.book, 'notes')}
                  >
                    <strong>{currentQuote.title}</strong> · {currentQuote.author}
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>

          {/* ======= CARD 3: Live Reading Sanctuary Metrics ======= */}
          <motion.article
            className="bento-card bento-card--stats"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bento-card-top">
              <span className="bento-label">Reading Pulse</span>
              <TrendingUp size={15} color="#5B7940" />
            </div>

            <div className="bento-stats-nums">
              <div className="bento-metric">
                <strong>{readCount}</strong>
                <span>Finished</span>
              </div>
              <div className="bento-metric">
                <strong>{totalPages.toLocaleString()}</strong>
                <span>Pages</span>
              </div>
              <div className="bento-metric">
                <strong>{avgRating}★</strong>
                <span>Avg Rating</span>
              </div>
            </div>

            <div className="bento-progress-wrap">
              <div className="bento-progress-labels">
                <span>Annual Goal ({readCount}/{yearlyGoal})</span>
                <strong>{pct}%</strong>
              </div>
              <div className="bento-progress-track">
                <motion.div
                  className="bento-progress-fill"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: pct / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div className="bento-genre-chip" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <BookmarkCheck size={13} />
                Top Shelf: <strong>{topGenre}</strong>
              </span>
              <span style={{ display: 'inline-flex', gap: 6 }}>
                {onOpenWrapped && (
                  <button type="button" className="bento-mini-cta" onClick={onOpenWrapped}>
                    ✦ Wrapped
                  </button>
                )}
                {onOpenQuiz && (
                  <button type="button" className="bento-mini-cta" onClick={onOpenQuiz}>
                    ? Quiz
                  </button>
                )}
              </span>
            </div>
          </motion.article>

          {/* ======= CARD 4: One-Click Magic Add Card ======= */}
          <motion.button
            type="button"
            className="bento-card bento-card--add"
            onClick={() => onOpenAddModal('to-read')}
            whileHover={{ y: -5, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bento-add-icon">
              <Plus size={24} strokeWidth={2.2} />
            </div>
            <div>
              <h3>Add Any Book by Name</h3>
              <p>Type only a title — real cover, author, pages &amp; summary pull in automatically from Open Library.</p>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
