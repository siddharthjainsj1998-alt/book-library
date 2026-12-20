import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download, Sparkles } from 'lucide-react';
import { downloadWrappedCard } from '../utils/wrappedCard';

export default function WrappedModal({ books, minutesRead = 0, onClose }) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlideIdx((i) => Math.min(4, i + 1));
      if (e.key === 'ArrowLeft') setSlideIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const stats = useMemo(() => {
    const read = books.filter((b) => b.status === 'read');
    const totalPages = read.reduce((s, b) => s + (Number(b.pages) || 0), 0);

    const authorCounts = {};
    const genreCounts = {};
    read.forEach((b) => {
      authorCounts[b.author] = (authorCounts[b.author] || 0) + 1;
      genreCounts[b.genre] = (genreCounts[b.genre] || 0) + 1;
    });

    const [topAuthor = '—', topAuthorCount = 0] =
      Object.entries(authorCounts).sort((a, b) => b[1] - a[1])[0] || [];
    const [topGenre = '—', topGenreCount = 0] =
      Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0] || [];

    const byPages = [...read].sort((a, b) => (a.pages || 0) - (b.pages || 0));
    const shortestBook = byPages[0];
    const longestBook = byPages[byPages.length - 1];

    return {
      totalRead: read.length,
      totalPages,
      topAuthor,
      topAuthorCount,
      topGenre,
      topGenreCount,
      shortestBook,
      longestBook,
      minutesRead
    };
  }, [books, minutesRead]);

  const slides = [
    {
      eyebrow: 'bookheart. Wrapped · 2026',
      big: `${stats.totalRead}`,
      title: 'Books Finished',
      sub: `Across ${stats.totalPages.toLocaleString()} serene pages turned${stats.minutesRead > 0 ? ` · ${stats.minutesRead} timer mins logged` : ''}.`,
      accent: '#D6E7C3'
    },
    {
      eyebrow: 'Your Most-Read Author',
      big: `${stats.topAuthorCount}×`,
      title: stats.topAuthor,
      sub: 'No surprise — their stories kept calling you back to the shelf.',
      accent: '#E9C5C8'
    },
    {
      eyebrow: 'Your Signature Shelf Mood',
      big: stats.topGenre,
      title: `${stats.topGenreCount} Volumes Read`,
      sub: 'The heartbeat of your personal reading year.',
      accent: '#D6E7C3'
    },
    {
      eyebrow: 'Shortest vs. Longest Journey',
      big: '↔',
      title: `${stats.shortestBook?.pages || 0} pp.  →  ${stats.longestBook?.pages || 0} pp.`,
      sub: `Shortest: “${stats.shortestBook?.title || '—'}” · Longest: “${stats.longestBook?.title || '—'}”`,
      accent: '#ECD3A1'
    },
    {
      eyebrow: 'Ex Libris · Siddharth Jain',
      big: '✦',
      title: 'Keep Turning Pages',
      sub: 'Download your personalized 2026 Wrapped poster card below to save or share!',
      accent: '#D6E7C3',
      isFinal: true
    }
  ];

  const current = slides[slideIdx];

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="bookheart Wrapped reading summary"
    >
      <motion.div
        className="wrapped-deck"
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 16 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="wrapped-close" onClick={onClose} aria-label="Close Wrapped">
          <X size={18} />
        </button>

        {/* Story progress segments */}
        <div className="wrapped-bars">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`wrapped-bar ${i <= slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            className="wrapped-slide"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="wrapped-eyebrow">
              <Sparkles size={12} /> {current.eyebrow}
            </span>
            <div className="wrapped-big" style={{ color: current.accent }}>
              {current.big}
            </div>
            <h2 className="wrapped-title">{current.title}</h2>
            <p className="wrapped-sub">{current.sub}</p>

            {current.isFinal && (
              <button
                type="button"
                className="pill-btn bento-open-cta"
                style={{ marginTop: 18 }}
                onClick={() => downloadWrappedCard(stats)}
              >
                <Download size={15} />
                Download Wrapped Card (PNG)
              </button>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="wrapped-nav">
          <button
            type="button"
            className="wrapped-arrow"
            onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            disabled={slideIdx === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="wrapped-counter">{slideIdx + 1} / {slides.length}</span>
          <button
            type="button"
            className="wrapped-arrow"
            onClick={() => setSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
            disabled={slideIdx === slides.length - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
