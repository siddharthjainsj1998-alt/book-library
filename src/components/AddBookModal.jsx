import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  BookOpenCheck,
  BookmarkPlus,
  Loader2,
  Sparkles,
  Star,
  ArrowLeft,
  Check
} from 'lucide-react';
import { searchBooksByName, fetchBookDetails } from '../utils/bookLookup';
import BookCover from './BookCover';

export default function AddBookModal({ defaultStatus = 'to-read', onClose, onAddBook }) {
  const [status, setStatus] = useState(defaultStatus);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [rating, setRating] = useState(5);
  const [priority, setPriority] = useState('High');
  const [hasSearched, setHasSearched] = useState(false);
  const abortRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (abortRef.current) abortRef.current.abort();
    };
  }, [onClose]);

  const runSearch = async (searchText) => {
    const trimmed = searchText.trim();
    if (!trimmed) return;
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSearching(true);
    setSearchError('');
    setHasSearched(true);
    setSelectedDetails(null);

    try {
      const hits = await searchBooksByName(trimmed, controller.signal);
      setResults(hits);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setSearchError('Could not reach Open Library right now. Please try again.');
      }
    } finally {
      setSearching(false);
    }
  };

  // Gentle auto-search debounce when typing a book name
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 3 || selectedDetails) return;
    const timer = setTimeout(() => {
      runSearch(trimmed);
    }, 520);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSelectCandidate = async (candidate) => {
    setLoadingDetails(true);
    setSearchError('');
    try {
      const enriched = await fetchBookDetails(candidate);
      setSelectedDetails(enriched);
    } catch {
      setSearchError('Could not load full summary. You can still add the book.');
      setSelectedDetails({
        ...candidate,
        summary: [`${candidate.title} by ${candidate.author} (${candidate.year}).`],
        quotes: candidate.firstSentence ? [candidate.firstSentence] : []
      });
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleConfirmAdd = () => {
    if (!selectedDetails) return;
    const nowMonth = new Date().toLocaleString('en-US', {
      month: 'short',
      year: 'numeric'
    });

    const newBook = {
      id: `book-${Date.now()}`,
      title: selectedDetails.title,
      author: selectedDetails.author,
      genre: selectedDetails.genre,
      status,
      rating: status === 'read' ? rating : 0,
      pages: Number(selectedDetails.pages) || 280,
      year: Number(selectedDetails.year) || new Date().getFullYear(),
      priority: status === 'to-read' ? priority : undefined,
      finishedDate: status === 'read' ? nowMonth : undefined,
      addedDate: nowMonth,
      shelfGroup: 'New Reads',
      coverImage: selectedDetails.coverImage,
      coverStyle: selectedDetails.coverStyle,
      palette: selectedDetails.palette,
      summary: selectedDetails.summary,
      quotes: selectedDetails.quotes || [],
      notes: ''
    };

    onAddBook(newBook);
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Add book by name"
    >
      <motion.div
        className="modal-card modal-card--magic"
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 14 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal-header" style={{ marginBottom: 18 }}>
          <div>
            <p className="modal-eyebrow">
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              Free Auto-Fetch · Open Library &amp; Wikipedia
            </p>
            <h2 className="modal-title">Add a Book by Name</h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close add book modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Destination Shelf Toggle */}
        <div className="status-toggle-group" role="tablist" style={{ marginBottom: 16 }}>
          <button
            type="button"
            role="tab"
            aria-selected={status === 'to-read'}
            className={`status-toggle-btn ${status === 'to-read' ? 'active' : ''}`}
            onClick={() => setStatus('to-read')}
          >
            <BookmarkPlus size={15} />
            Future Reading
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={status === 'read'}
            className={`status-toggle-btn ${status === 'read' ? 'active' : ''}`}
            onClick={() => setStatus('read')}
          >
            <BookOpenCheck size={15} />
            Already Read
          </button>
        </div>

        {/* Single-Input Book Name Search */}
        <form
          className="magic-search-bar"
          onSubmit={(e) => {
            e.preventDefault();
            runSearch(query);
          }}
        >
          <Search size={18} className="magic-search-icon" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (selectedDetails) setSelectedDetails(null);
            }}
            placeholder="Type a book name (e.g. The Alchemist, Project Hail Mary)..."
            aria-label="Book name"
            autoFocus
          />
          <button
            type="submit"
            className="pill-btn pill-btn--sage"
            style={{ padding: '8px 18px', fontSize: '0.84rem', flexShrink: 0 }}
            disabled={searching || !query.trim()}
          >
            {searching ? <Loader2 size={14} className="spin" /> : 'Search'}
          </button>
        </form>

        <p className="magic-helper-note">
          Just type the title — cover, author, genre, pages, year &amp; summary fill automatically from free public sources.
        </p>

        {searchError && (
          <p className="magic-error-msg">{searchError}</p>
        )}

        {/* Loading state while fetching full summary */}
        {loadingDetails && (
          <div className="magic-loading-box">
            <Loader2 size={22} className="spin" color="var(--plum)" />
            <span>Fetching summary, cover &amp; details automatically…</span>
          </div>
        )}

        {/* Live Result Picker OR Auto-Filled Book Preview */}
        <AnimatePresence mode="wait">
          {!loadingDetails && selectedDetails ? (
            <motion.div
              key="preview"
              className="magic-preview-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              <div className="magic-preview-cover">
                <div className="book-cover-stage">
                  <BookCover book={selectedDetails} />
                </div>
              </div>

              <div className="magic-preview-info">
                <div className="magic-auto-badge">
                  <Check size={12} strokeWidth={3} />
                  Auto-filled from web
                </div>
                <h3 className="magic-preview-title">{selectedDetails.title}</h3>
                <p className="magic-preview-author">by {selectedDetails.author}</p>

                <div className="magic-meta-chips">
                  <span>{selectedDetails.genre}</span>
                  <span>{selectedDetails.pages} pages</span>
                  <span>{selectedDetails.year}</span>
                </div>

                <p className="magic-preview-summary">
                  {selectedDetails.summary?.[0]?.slice(0, 230)}
                  {(selectedDetails.summary?.[0]?.length || 0) > 230 ? '…' : ''}
                </p>

                {/* Optional quick rating / priority */}
                <div className="magic-quick-pref">
                  {status === 'read' ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                        Rating:
                      </span>
                      <div className="stars-row" style={{ gap: 4 }}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            className="star-btn"
                            onClick={() => setRating(n)}
                            aria-label={`Rate ${n} stars`}
                          >
                            <Star
                              size={18}
                              fill={n <= rating ? '#55324C' : 'transparent'}
                              color={n <= rating ? '#55324C' : '#C8B8C3'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                        Priority:
                      </span>
                      {['High', 'Medium', 'Normal'].map((p) => (
                        <button
                          key={p}
                          type="button"
                          className={`genre-pill ${priority === p ? 'active' : ''}`}
                          style={{ padding: '4px 12px', fontSize: '0.74rem' }}
                          onClick={() => setPriority(p)}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="magic-preview-actions">
                  <button
                    type="button"
                    className="pill-btn pill-btn--cream"
                    style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                    onClick={() => setSelectedDetails(null)}
                  >
                    <ArrowLeft size={14} />
                    Pick Another
                  </button>
                  <button
                    type="button"
                    className="pill-btn pill-btn--sage"
                    style={{ padding: '8px 20px', fontSize: '0.84rem' }}
                    onClick={handleConfirmAdd}
                  >
                    {status === 'read' ? 'Add to Already Read' : 'Add to Future List'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : !loadingDetails && results.length > 0 ? (
            <motion.div
              key="results"
              className="magic-results-list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="magic-results-label">Select your edition — everything else fills in automatically:</p>
              {results.map((item, idx) => (
                <button
                  key={`${item.workKey || item.title}-${idx}`}
                  type="button"
                  className="magic-result-row"
                  onClick={() => handleSelectCandidate(item)}
                >
                  <div className="magic-result-thumb">
                    {item.coverThumb ? (
                      <img src={item.coverThumb} alt={item.title} />
                    ) : (
                      <div className="magic-result-thumb-fallback">
                        {item.title.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="magic-result-meta">
                    <span className="magic-result-title">{item.title}</span>
                    <span className="magic-result-sub">
                      {item.author} · {item.year} · {item.pages} pp.
                    </span>
                  </div>
                  <span className="magic-result-chip">{item.genre}</span>
                </button>
              ))}
            </motion.div>
          ) : !loadingDetails && !searching && hasSearched ? (
            <motion.div
              key="empty"
              className="magic-empty-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No exact match found for “{query}”. Try a shorter title or add the author’s surname.
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
