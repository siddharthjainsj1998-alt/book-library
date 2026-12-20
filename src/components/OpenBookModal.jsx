import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Star,
  BookOpenCheck,
  BookmarkPlus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Save,
  Quote,
  Download,
  ImagePlus
} from 'lucide-react';
import BookCover from './BookCover';
import { playPageTurnSound } from '../utils/ambientSound';
import { downloadQuotePostcard } from '../utils/quoteCard';

const FAN_PAGES = [
  { id: 'p1', delay: 0.14, duration: 0.92, z: 32, bg: 'linear-gradient(90deg,#ded3c2 0%,#f9f4eb 14%,#f2ebdf 92%,#e1d6c5 100%)' },
  { id: 'p2', delay: 0.22, duration: 0.96, z: 33, bg: 'linear-gradient(90deg,#dbd0be 0%,#f7f1e7 16%,#efe8dc 92%,#ded3c1 100%)' },
  { id: 'p3', delay: 0.30, duration: 0.98, z: 34, bg: 'linear-gradient(90deg,#e0d6c6 0%,#faf5ed 15%,#f4ede2 90%,#e3d9c8 100%)' },
  { id: 'p4', delay: 0.38, duration: 1.0, z: 35, bg: 'linear-gradient(90deg,#d9ceb9 0%,#f6f0e5 14%,#ede5d8 92%,#dcd0bd 100%)' },
  { id: 'p5', delay: 0.45, duration: 0.95, z: 36, bg: 'linear-gradient(90deg,#e3d9c9 0%,#fbf7f0 16%,#f5efe5 90%,#e4dac9 100%)' }
];

export default function OpenBookModal({
  book,
  initialTab = 'summary',
  onClose,
  onPrevBook,
  onNextBook,
  onToggleStatus,
  onUpdateBook,
  onDeleteBook
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('forward');
  const [notesDraft, setNotesDraft] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [pagesSettled, setPagesSettled] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setNotesDraft(book?.notes || '');
    setPagesSettled(false);
    playPageTurnSound();
    const timer = setTimeout(() => setPagesSettled(true), 780);
    return () => clearTimeout(timer);
  }, [book?.id, initialTab]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrevBook) onPrevBook();
      if (e.key === 'ArrowRight' && onNextBook) onNextBook();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrevBook, onNextBook]);

  const handleUploadCover = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Compress gently to JPEG max 340px wide so localStorage stays super lightweight
        const scale = Math.min(1, 340 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        onUpdateBook(book.id, { coverImage: dataUrl });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  if (!book) return null;

  const palette = book.palette || { bg: '#4E5A43', accent: '#E8DFCF', text: '#FAF5EC' };
  const paragraphs = Array.isArray(book.summary) && book.summary.length > 0
    ? book.summary
    : ['A thoughtfully added volume waiting for your summary and reflections.'];

  const handleTurnPage = (targetTab) => {
    if (targetTab === activeTab || isFlipping) return;
    playPageTurnSound();
    setFlipDirection(targetTab === 'notes' ? 'forward' : 'backward');
    setIsFlipping(true);
    setTimeout(() => {
      setActiveTab(targetTab);
    }, 270);
    setTimeout(() => {
      setIsFlipping(false);
    }, 640);
  };

  const handleSaveNotes = () => {
    onUpdateBook(book.id, { notes: notesDraft });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleRate = (value) => {
    onUpdateBook(book.id, { rating: value });
  };

  return (
    <motion.div
      className="openbook-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Open book summary for ${book.title}`}
    >
      <motion.div
        className="openbook-scene"
        initial={{ scale: 0.72, y: 40, rotateX: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, rotateX: 0, opacity: 1 }}
        exit={{ scale: 0.78, y: 30, rotateX: 12, opacity: 0 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          className="openbook-close-fab"
          onClick={onClose}
          aria-label="Close open book"
        >
          <X size={20} />
        </button>

        {onPrevBook && (
          <button
            type="button"
            className="openbook-nav-fab openbook-nav-fab--left"
            onClick={onPrevBook}
            title="Previous book (←)"
            aria-label="Previous book"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        {onNextBook && (
          <button
            type="button"
            className="openbook-nav-fab openbook-nav-fab--right"
            onClick={onNextBook}
            title="Next book (→)"
            aria-label="Next book"
          >
            <ChevronRight size={20} />
          </button>
        )}

        <div className="openbook-volume">
          {/* Silk center bookmark ribbon */}
          <div className="openbook-ribbon" aria-hidden="true" />
          {/* Spine gutter shadow */}
          <div className="openbook-spine-gutter" aria-hidden="true" />

          {/* ============== LEFT OPEN PAGE: Book Portrait & Metadata ============== */}
          <div className="openbook-stack-left">
            <motion.div
              className="page-inner page-inner-left"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <div className="page-running-head">
                <span>bookheart. Archive</span>
                <span>{book.genre}</span>
              </div>

              <div className="openbook-cover-showcase">
                <div className="openbook-cover-thumb" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div className="book-cover-stage">
                    <BookCover book={book} mini />
                  </div>
                  <label className="cover-upload-pill" title="Upload a custom cover image (stored locally)">
                    <ImagePlus size={11} />
                    <span>Cover</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadCover}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
                <div className="openbook-head-meta">
                  <span
                    className={`openbook-status-badge ${
                      book.status === 'read'
                        ? 'openbook-status-badge--read'
                        : 'openbook-status-badge--toread'
                    }`}
                  >
                    {book.status === 'read' ? 'Already Read' : 'Future Reading List'}
                  </span>
                  <h2 className="openbook-book-title">{book.title}</h2>
                  <p className="openbook-book-author">by {book.author}</p>
                </div>
              </div>

              {/* Interactive Rating */}
              <div className="openbook-rating-picker">
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 500 }}>
                  Your Rating:
                </span>
                <div className="stars-row">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      className="star-btn"
                      onClick={() => handleRate(starVal)}
                      aria-label={`Rate ${starVal} out of 5 stars`}
                    >
                      <Star
                        size={17}
                        fill={starVal <= (book.rating || 0) ? '#55324C' : 'transparent'}
                        color={starVal <= (book.rating || 0) ? '#55324C' : '#C8B8C3'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Book Details */}
              <div className="openbook-specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Pages</span>
                  <span className="spec-val">{book.pages || '—'}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Published</span>
                  <span className="spec-val">{book.year || '—'}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">
                    {book.status === 'read' ? 'Finished' : 'Added'}
                  </span>
                  <span className="spec-val">
                    {book.status === 'read'
                      ? book.finishedDate || '2026'
                      : book.addedDate || '2026'}
                  </span>
                </div>
              </div>

              {/* Featured Quote */}
              {book.quotes && book.quotes.length > 0 && (
                <blockquote className="openbook-quote-highlight">
                  “{book.quotes[0]}”
                </blockquote>
              )}

              {/* Library Status Actions */}
              <div className="openbook-left-actions">
                <button
                  type="button"
                  className={`pill-btn ${book.status === 'read' ? 'pill-btn--cream' : 'pill-btn--sage'}`}
                  style={{ fontSize: '0.78rem', padding: '7px 14px' }}
                  onClick={() => onToggleStatus(book.id)}
                >
                  {book.status === 'read' ? (
                    <>
                      <BookmarkPlus size={14} />
                      Move to Future List
                    </>
                  ) : (
                    <>
                      <BookOpenCheck size={14} />
                      Mark as Already Read
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="pill-btn pill-btn--ghost"
                  style={{ fontSize: '0.78rem', padding: '7px 12px', color: '#7A342B' }}
                  onClick={() => onDeleteBook(book.id)}
                  title="Remove book from library"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>

              {/* Vintage Ex Libris Personal Bookplate Stamp */}
              <div className="ex-libris-plate" aria-label="Ex Libris Siddharth Jain">
                <span className="ex-libris-top">✦ Ex Libris ✦</span>
                <span className="ex-libris-name">Siddharth Jain</span>
              </div>

              <div className="page-number-foot">
                <span>p. 1</span>
                <span>{book.status === 'read' ? 'Completed Edition' : 'Reading Queue'}</span>
              </div>
            </motion.div>
          </div>

          {/* ============== RIGHT OPEN PAGE: Scrollable Summary & Margin Notes ============== */}
          <div className="openbook-stack-right">
            <motion.div
              className="page-inner page-inner-right"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="page-running-head">
                <span>{activeTab === 'summary' ? 'Chapter · Summary' : 'Margin · Notes & Quotes'}</span>
                <span>{book.title.slice(0, 24)}{book.title.length > 24 ? '…' : ''}</span>
              </div>

              <div className="page-tabs">
                <button
                  type="button"
                  className={`page-tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
                  onClick={() => handleTurnPage('summary')}
                >
                  Book Summary
                </button>
                <button
                  type="button"
                  className={`page-tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
                  onClick={() => handleTurnPage('notes')}
                >
                  Notes &amp; Quotes
                </button>
              </div>

              <div className="page-scroll-body">
              <AnimatePresence mode="wait">
                {activeTab === 'summary' ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
                  >
                    <h3 className="chapter-heading">Summary</h3>
                    <div className="summary-prose">
                      {paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    <div className="page-ornament" aria-hidden="true">✦ ✦ ✦</div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="notes"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
                  >
                    {book.quotes && book.quotes.length > 0 && (
                      <>
                        <h3 className="chapter-heading" style={{ fontSize: '1.1rem', marginBottom: 10 }}>
                          <Quote size={16} color="var(--sage-deep)" />
                          Saved Passages
                        </h3>
                        <div className="quotes-list">
                          {book.quotes.map((q, i) => (
                            <div key={i} className="quote-item" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                              <span>“{q}”</span>
                              <button
                                type="button"
                                className="quote-export-btn"
                                onClick={() =>
                                  downloadQuotePostcard({
                                    quote: q,
                                    title: book.title,
                                    author: book.author
                                  })
                                }
                              >
                                <Download size={12} />
                                Save Quote Card
                              </button>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    <label
                      htmlFor="book-notes-editor"
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        marginBottom: 8,
                        color: 'var(--ink)'
                      }}
                    >
                      Personal Reflections
                    </label>
                    <textarea
                      id="book-notes-editor"
                      className="notes-textarea"
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Jot down your favorite moments, thoughts, or why you want to read this book..."
                    />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
                      <button
                        type="button"
                        className="pill-btn pill-btn--sage"
                        style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                        onClick={handleSaveNotes}
                      >
                        <Save size={14} />
                        Save Notes
                      </button>
                      {savedNotice && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--sage-deep)', fontWeight: 600 }}>
                          Saved to shelf!
                        </span>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>

              {/* Vintage Ex Libris Personal Bookplate Stamp */}
              <div className="ex-libris-plate" aria-label="Ex Libris Siddharth Jain">
                <span className="ex-libris-top">✦ Ex Libris ✦</span>
                <span className="ex-libris-name">Siddharth Jain</span>
              </div>

              <div className="page-number-foot">
                {activeTab === 'summary' ? (
                  <>
                    <span>p. 2</span>
                    <button
                      type="button"
                      className="page-turn-btn"
                      onClick={() => handleTurnPage('notes')}
                    >
                      Turn to Notes
                      <ArrowRight size={13} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="page-turn-btn"
                      onClick={() => handleTurnPage('summary')}
                    >
                      <ArrowLeft size={13} />
                      Back to Summary
                    </button>
                    <span>p. 3</span>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* ============== CASCADING PAGE-OPENING FAN ANIMATION FROM THE CENTER ============== */}
          {!pagesSettled && (
            <>
              {/* Outer hardcover sheet fanning open first */}
              <motion.div
                className="page-fan-layer page-fan-layer--cover"
                style={{
                  zIndex: 42,
                  background: `linear-gradient(155deg, ${palette.bg} 0%, ${palette.secondary || palette.bg} 120%)`,
                  color: palette.text
                }}
                initial={{ rotateY: 0, opacity: 1 }}
                animate={{ rotateY: -178, opacity: 0 }}
                transition={{ duration: 0.72, delay: 0.04, ease: [0.36, 0.07, 0.19, 0.97] }}
              >
                <div>
                  <p style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.85 }}>
                    {book.author}
                  </p>
                  <p style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 10 }}>
                    {book.title}
                  </p>
                </div>
              </motion.div>

              {/* Inner delicate pages cascading smoothly open from the spine */}
              {FAN_PAGES.map((pg) => (
                <motion.div
                  key={pg.id}
                  className="page-fan-layer"
                  style={{ zIndex: pg.z, background: pg.bg }}
                  initial={{ rotateY: 0, opacity: 0.98 }}
                  animate={{ rotateY: -175, opacity: 0 }}
                  transition={{
                    duration: pg.duration * 0.68,
                    delay: pg.delay * 0.75,
                    ease: [0.32, 0.08, 0.24, 1]
                  }}
                >
                  <div className="page-fan-lines" />
                </motion.div>
              ))}
            </>
          )}

          {/* ============== INTERACTIVE PAGE TURN WHEN SWITCHING TABS ============== */}
          <AnimatePresence>
            {isFlipping && (
              <motion.div
                key={`flip-${flipDirection}`}
                className="flip-sheet-overlay"
                initial={{ rotateY: flipDirection === 'forward' ? 0 : -172, opacity: 0.95 }}
                animate={{ rotateY: flipDirection === 'forward' ? -172 : 0, opacity: 0.05 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.34, 0.08, 0.22, 1] }}
              >
                <div className="page-fan-lines" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
