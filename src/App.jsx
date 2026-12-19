import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { BookOpenCheck, Plus, CheckCircle2, Sparkles, X } from 'lucide-react';
import { INITIAL_BOOKS, GENRES, READING_MOMENTS } from './data/initialBooks';
import { loadLibrary, saveLibrary, resetLibrary } from './utils/storage';
import Navbar from './components/Navbar';
import HeroSection, { ReadingMomentsBand } from './components/HeroSection';
import FeaturedSpotlight from './components/FeaturedSpotlight';
import BookCard from './components/BookCard';
import GenrePills from './components/GenrePills';
import ToReadSection from './components/ToReadSection';
import StatsFooter from './components/StatsFooter';
import OpenBookModal from './components/OpenBookModal';
import AddBookModal from './components/AddBookModal';
import NotFoundView from './components/NotFoundView';

export default function App() {
  const [books, setBooks] = useState(() => loadLibrary(INITIAL_BOOKS));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [activeBookState, setActiveBookState] = useState(null); // { id, tab }
  const [addModalStatus, setAddModalStatus] = useState(null); // 'read' | 'to-read' | null
  const [activeMoment, setActiveMoment] = useState(null);
  const [show404, setShow404] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveLibrary(books);
  }, [books]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message, undoBook = null) => {
    setToast({ message, undoBook });
    window.clearTimeout(window.__bookheartToastTimer);
    window.__bookheartToastTimer = window.setTimeout(
      () => setToast(null),
      undoBook ? 5500 : 2900
    );
  }, []);

  const readBooks = useMemo(
    () => books.filter((b) => b.status === 'read'),
    [books]
  );

  const toReadBooks = useMemo(
    () => books.filter((b) => b.status === 'to-read'),
    [books]
  );

  const featuredBook = useMemo(() => {
    return readBooks.find((b) => b.featured) || readBooks[0] || books[0];
  }, [readBooks, books]);

  const totalPagesRead = useMemo(
    () => readBooks.reduce((sum, b) => sum + (Number(b.pages) || 0), 0),
    [readBooks]
  );

  const matchesFilters = useCallback(
    (book) => {
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q);
      const matchGenre = selectedGenre === 'All' || book.genre === selectedGenre;
      return matchQuery && matchGenre;
    },
    [searchQuery, selectedGenre]
  );

  const filteredReadBooks = useMemo(
    () => readBooks.filter(matchesFilters),
    [readBooks, matchesFilters]
  );

  const filteredToReadBooks = useMemo(
    () => toReadBooks.filter(matchesFilters),
    [toReadBooks, matchesFilters]
  );

  const isFiltered = searchQuery.trim() !== '' || selectedGenre !== 'All';

  const popularRow = useMemo(
    () =>
      filteredReadBooks.filter(
        (b) => b.shelfGroup === 'Popular' || b.shelfGroup === 'Favorites'
      ),
    [filteredReadBooks]
  );

  const recentRow = useMemo(
    () =>
      filteredReadBooks.filter(
        (b) => b.shelfGroup !== 'Popular' && b.shelfGroup !== 'Favorites'
      ),
    [filteredReadBooks]
  );

  const activeBook = useMemo(
    () => (activeBookState ? books.find((b) => b.id === activeBookState.id) || null : null),
    [books, activeBookState]
  );

  const handleOpenBook = (book, tab = 'summary') => {
    setActiveBookState({ id: book.id, tab });
  };

  const handleAddBook = (newBook) => {
    setBooks((prev) => [newBook, ...prev]);
    setAddModalStatus(null);
    if (newBook.status === 'read') {
      showToast(`Added “${newBook.title}” to your Already Read shelf.`);
    } else {
      showToast(`Saved “${newBook.title}” to your Future Reading list.`);
    }
  };

  const handleToggleStatus = (bookId) => {
    const target = books.find((b) => b.id === bookId);
    if (!target) return;

    const nowMonth = new Date().toLocaleString('en-US', {
      month: 'short',
      year: 'numeric'
    });
    const nextStatus = target.status === 'read' ? 'to-read' : 'read';

    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              status: nextStatus,
              finishedDate: nextStatus === 'read' ? nowMonth : b.finishedDate,
              shelfGroup: nextStatus === 'read' ? 'New Reads' : b.shelfGroup,
              rating: nextStatus === 'read' && !b.rating ? 5 : b.rating
            }
          : b
      )
    );

    showToast(
      nextStatus === 'read'
        ? `Moved “${target.title}” into your Already Read showcase!`
        : `Moved “${target.title}” to your Future Reading list.`
    );
  };

  const handleUpdateBook = (bookId, patch) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, ...patch } : b))
    );
  };

  const handleDeleteBook = (bookId) => {
    const targetIndex = books.findIndex((b) => b.id === bookId);
    if (targetIndex === -1) return;
    const target = books[targetIndex];
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    setActiveBookState((curr) => (curr && curr.id === bookId ? null : curr));
    showToast(`Removed “${target.title}” from your library.`, { book: target, index: targetIndex });
  };

  const handleUndoDelete = () => {
    if (!toast?.undoBook) return;
    const { book: restored, index } = toast.undoBook;
    setBooks((prev) => {
      if (prev.some((b) => b.id === restored.id)) return prev;
      const next = [...prev];
      next.splice(Math.min(index, next.length), 0, restored);
      return next;
    });
    window.clearTimeout(window.__bookheartToastTimer);
    setToast({ message: `Restored “${restored.title}”.`, undoBook: null });
    window.__bookheartToastTimer = window.setTimeout(() => setToast(null), 2400);
  };

  const handleResetLibrary = () => {
    resetLibrary();
    setBooks(INITIAL_BOOKS);
    setSelectedGenre('All');
    setSearchQuery('');
    setShow404(false);
    showToast('Restored default curated bookheart. demo shelves.');
  };

  const handleNavigate = (target) => {
    if (target === '404-preview') {
      setShow404(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShow404(false);
    requestAnimationFrame(() => {
      if (target === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (show404) setShow404(false);
          }}
          readCount={readBooks.length}
          toReadCount={toReadBooks.length}
          onOpenAddModal={(defaultStatus) => setAddModalStatus(defaultStatus)}
          onNavigate={handleNavigate}
          scrolled={scrolled}
        />

        {show404 ? (
          <NotFoundView onBackHome={() => handleNavigate('top')} />
        ) : (
          <main>
            {/* Cinematic Scroll-Into-Book Portal Hero */}
            <HeroSection
              readBooks={readBooks}
              readCount={readBooks.length}
              toReadCount={toReadBooks.length}
              totalPages={totalPagesRead}
              onOpenBook={handleOpenBook}
              onOpenFeatured={() => featuredBook && handleOpenBook(featuredBook)}
              onOpenAddModal={(status) => setAddModalStatus(status)}
              onEnterShelf={() => handleNavigate('read-shelf')}
            />

            {/* Already Read Books Main Showcase — directly revealed after entering the book! */}
            <section className="shelves-section" id="read-shelf">
              <div className="container">
                <div className="shelf-header-bar">
                  <div className="shelf-title-group">
                    <span className="shelf-eyebrow">Completed Library · Main Showcase</span>
                    <h2 className="shelf-title">Already Read Books</h2>
                    <p className="shelf-subtitle">
                      Select any volume to fan its pages open from the center and read its full summary.
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span className="shelf-count-pill">
                      <BookOpenCheck size={15} color="var(--sage-deep)" />
                      {filteredReadBooks.length} {filteredReadBooks.length === 1 ? 'volume' : 'volumes'}
                    </span>
                    <button
                      type="button"
                      className="pill-btn pill-btn--cream"
                      onClick={() => setAddModalStatus('read')}
                    >
                      <Plus size={15} />
                      Log Read Book
                    </button>
                  </div>
                </div>

                {filteredReadBooks.length === 0 ? (
                  <div className="empty-shelf-state">
                    <h3>No completed books match that filter</h3>
                    <p>Try clearing your search or choosing a different genre pill below.</p>
                    <button
                      type="button"
                      className="pill-btn pill-btn--sage"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedGenre('All');
                      }}
                    >
                      Show All Read Books
                    </button>
                  </div>
                ) : isFiltered ? (
                  <motion.div layout className="books-shelf-grid">
                    <AnimatePresence mode="popLayout">
                      {filteredReadBooks.map((book, idx) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          index={idx}
                          onOpenBook={handleOpenBook}
                          allowRemove={book.shelfGroup !== 'Popular' && book.shelfGroup !== 'Favorites'}
                          onRemove={handleDeleteBook}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <>
                    {/* Row 1: Popular / Favorites (mirrors reference layout) */}
                    {popularRow.length > 0 && (
                      <div>
                        <div className="shelf-row-divider" style={{ marginTop: 10 }}>
                          <h3 className="shelf-row-label">Popular &amp; Favorites</h3>
                          <span className="shelf-row-line" />
                        </div>
                        <motion.div layout className="books-shelf-grid">
                          <AnimatePresence mode="popLayout">
                            {popularRow.map((book, idx) => (
                              <BookCard
                                key={book.id}
                                book={book}
                                index={idx}
                                onOpenBook={handleOpenBook}
                              />
                            ))}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    )}

                    {/* Row 2: Recently Finished (with quick Remove option for wrongly added books) */}
                    {recentRow.length > 0 && (
                      <div>
                        <div className="shelf-row-divider">
                          <h3 className="shelf-row-label">
                            <Sparkles size={17} color="var(--plum)" />
                            Recently Added &amp; Finished
                          </h3>
                          <span className="shelf-row-line" />
                          <span className="shelf-row-hint">Tap × to remove any wrongly added book</span>
                        </div>
                        <motion.div layout className="books-shelf-grid">
                          <AnimatePresence mode="popLayout">
                            {recentRow.map((book, idx) => (
                              <BookCard
                                key={book.id}
                                book={book}
                                index={idx}
                                onOpenBook={handleOpenBook}
                                allowRemove
                                onRemove={handleDeleteBook}
                              />
                            ))}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    )}
                  </>
                )}

                {/* Reference-inspired cream genre pill strip */}
                <GenrePills
                  genres={GENRES}
                  selectedGenre={selectedGenre}
                  onSelectGenre={setSelectedGenre}
                />
              </div>
            </section>

            {/* Featured Read Spotlight ("Assortment") */}
            <FeaturedSpotlight
              book={featuredBook}
              onOpenBook={handleOpenBook}
            />

            {/* Reading Moments Carousel Strip */}
            <ReadingMomentsBand
              moments={READING_MOMENTS}
              onSelectMoment={(m) => setActiveMoment(m)}
            />

            {/* Future Reading List / Want to Read Section */}
            <ToReadSection
              books={filteredToReadBooks}
              onOpenBook={handleOpenBook}
              onMarkAsRead={handleToggleStatus}
              onDeleteBook={handleDeleteBook}
              onOpenAddModal={(status) => setAddModalStatus(status)}
            />
          </main>
        )}

        <StatsFooter
          readCount={readBooks.length}
          toReadCount={toReadBooks.length}
          totalPages={totalPagesRead}
          onNavigate={handleNavigate}
          onOpenAddModal={(status) => setAddModalStatus(status)}
          onResetLibrary={handleResetLibrary}
        />

        {/* SIGNATURE OPEN-BOOK PAGE-FANNING SUMMARY MODAL */}
        <AnimatePresence>
          {activeBook && (
            <OpenBookModal
              book={activeBook}
              initialTab={activeBookState?.tab || 'summary'}
              onClose={() => setActiveBookState(null)}
              onToggleStatus={handleToggleStatus}
              onUpdateBook={handleUpdateBook}
              onDeleteBook={handleDeleteBook}
            />
          )}
        </AnimatePresence>

        {/* ADD NEW BOOK MODAL */}
        <AnimatePresence>
          {addModalStatus && (
            <AddBookModal
              defaultStatus={addModalStatus}
              onClose={() => setAddModalStatus(null)}
              onAddBook={handleAddBook}
            />
          )}
        </AnimatePresence>

        {/* READING MOMENT DETAIL POPUP */}
        <AnimatePresence>
          {activeMoment && (
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) setActiveMoment(null);
              }}
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                className="modal-card modal-card--compact"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="modal-header" style={{ marginBottom: 14 }}>
                  <div>
                    <p className="modal-eyebrow">{activeMoment.tag}</p>
                    <h3 className="modal-title" style={{ fontSize: '1.35rem' }}>
                      {activeMoment.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setActiveMoment(null)}
                    aria-label="Close note"
                  >
                    <X size={18} />
                  </button>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.98rem',
                    lineHeight: 1.68,
                    color: 'var(--ink-secondary)',
                    marginBottom: 18
                  }}
                >
                  {activeMoment.detail}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {activeMoment.subtitle}
                  </span>
                  <button
                    type="button"
                    className="pill-btn pill-btn--sage"
                    onClick={() => setActiveMoment(null)}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOAST NOTIFICATION (with Undo for removed books) */}
        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast-banner"
              initial={{ opacity: 0, y: 20, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 16, x: '-50%' }}
              transition={{ duration: 0.28 }}
              role="status"
            >
              <CheckCircle2 size={16} />
              <span>{toast.message}</span>
              {toast.undoBook && (
                <button
                  type="button"
                  className="toast-undo-btn"
                  onClick={handleUndoDelete}
                >
                  Undo
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
