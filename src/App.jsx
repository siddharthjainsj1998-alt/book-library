import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  BookOpenCheck,
  Plus,
  CheckCircle2,
  Sparkles,
  X,
  LayoutGrid,
  Library,
  CalendarDays
} from 'lucide-react';
import { INITIAL_BOOKS, GENRES, READING_MOMENTS } from './data/initialBooks';
import { loadLibrary, saveLibrary, resetLibrary } from './utils/storage';
import { computeSeriesProgress } from './utils/seriesHelper';
import { setRainActive, setFireplaceActive, setPageSoundsEnabled, stopAllAmbient } from './utils/ambientSound';
import Navbar from './components/Navbar';
import HeroSection, { ReadingMomentsBand } from './components/HeroSection';
import QuoteMarquee from './components/QuoteMarquee';
import EditorialBento from './components/EditorialBento';
import BookSpineShelf from './components/BookSpineShelf';
import ReadingTimeline from './components/ReadingTimeline';
import CurrentlyReadingBar from './components/CurrentlyReadingBar';
import MoodMatchmaker from './components/MoodMatchmaker';
import RecommendationsPanel from './components/RecommendationsPanel';
import ReadingPassportModal from './components/ReadingPassportModal';
import WrappedModal from './components/WrappedModal';
import QuoteQuizModal from './components/QuoteQuizModal';
import InstallAppModal from './components/InstallAppModal';
import SeasonalOverlay from './components/SeasonalOverlay';
import BookCard from './components/BookCard';
import GenrePills from './components/GenrePills';
import ToReadSection from './components/ToReadSection';
import StatsFooter from './components/StatsFooter';
import OpenBookModal from './components/OpenBookModal';
import AddBookModal from './components/AddBookModal';
import NotFoundView from './components/NotFoundView';
import PondRippleLayer from './components/PondRippleLayer';

const THEME_CYCLE = ['morning', 'dusk', 'midnight'];
const THEME_STORAGE_KEY = 'bookheart_theme_mode';
const MINUTES_STORAGE_KEY = 'bookheart_minutes_read';

function PetalBurst({ triggerKey }) {
  if (!triggerKey) return null;
  const petals = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const dist = 120 + (i % 4) * 58;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 40;
    const color = i % 3 === 0 ? '#D6E7C3' : i % 3 === 1 ? '#55324C' : '#E7C6B9';
    return { id: i, tx, ty, rot: 140 + i * 32, color };
  });

  return (
    <div className="petal-burst-layer" aria-hidden="true">
      {petals.map((p) => (
        <motion.span
          key={`${triggerKey}-${p.id}`}
          className="petal-piece"
          style={{ backgroundColor: p.color }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.tx, y: p.ty, scale: 1.15, opacity: 0, rotate: p.rot }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [books, setBooks] = useState(() => loadLibrary(INITIAL_BOOKS));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [shelfView, setShelfView] = useState('grid'); // 'grid' | 'spines' | 'timeline'
  const [activeBookState, setActiveBookState] = useState(null);
  const [addModalStatus, setAddModalStatus] = useState(null);
  const [activeMoment, setActiveMoment] = useState(null);
  const [passportOpen, setPassportOpen] = useState(false);
  const [wrappedOpen, setWrappedOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [show404, setShow404] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ripplesEnabled, setRipplesEnabled] = useState(true);
  const [seasonMode, setSeasonMode] = useState('off');
  const [toast, setToast] = useState(null);
  const [petalKey, setPetalKey] = useState(0);

  const [minutesRead, setMinutesRead] = useState(() => {
    try { return parseInt(localStorage.getItem(MINUTES_STORAGE_KEY) || '0', 10) || 0; } catch { return 0; }
  });

  const [themeMode, setThemeMode] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return THEME_CYCLE.includes(saved) ? saved : 'morning';
    } catch {
      return 'morning';
    }
  });

  const [rainOn, setRainOn] = useState(false);
  const [fireOn, setFireOn] = useState(false);
  const [pageSfxOn, setPageSfxOn] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    try { localStorage.setItem(THEME_STORAGE_KEY, themeMode); } catch {}
  }, [themeMode]);

  useEffect(() => () => stopAllAmbient(), []);
  useEffect(() => { saveLibrary(books); }, [books]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message, undoBook = null) => {
    setToast({ message, undoBook });
    window.clearTimeout(window.__bookheartToastTimer);
    window.__bookheartToastTimer = window.setTimeout(() => setToast(null), undoBook ? 5500 : 2900);
  }, []);

  useEffect(() => {
    const checkStandalone = () =>
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (checkStandalone()) setIsInstalled(true);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallOpen(false);
      showToast('bookheart. installed to your device!');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [showToast]);

  const handleTriggerNativeInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
      setInstallOpen(false);
    }
  };

  const firePetals = useCallback(() => {
    setPetalKey(Date.now());
    setTimeout(() => setPetalKey(0), 1400);
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeMode((curr) => {
      const next = THEME_CYCLE[(THEME_CYCLE.indexOf(curr) + 1) % THEME_CYCLE.length];
      const names = { morning: 'Morning Sunlit Alabaster', dusk: 'Warm Sepia Café', midnight: 'Midnight Library' };
      showToast(`Switched to ${names[next]}.`);
      return next;
    });
  }, [showToast]);

  // Global Quick Keyboard Shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (activeBookState || addModalStatus || passportOpen || wrappedOpen || quizOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        document.querySelector('.nav-search input')?.focus();
      } else if (e.key.toLowerCase() === 'a') {
        setAddModalStatus('to-read');
      } else if (e.key.toLowerCase() === 'p') {
        setPassportOpen(true);
      } else if (e.key.toLowerCase() === 'w') {
        setWrappedOpen(true);
      } else if (e.key.toLowerCase() === 'q') {
        setQuizOpen(true);
      } else if (e.key.toLowerCase() === 't') {
        handleCycleTheme();
      } else if (e.key.toLowerCase() === 's') {
        setShelfView((v) => (v === 'grid' ? 'spines' : v === 'spines' ? 'timeline' : 'grid'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeBookState, addModalStatus, passportOpen, wrappedOpen, quizOpen, handleCycleTheme]);

  const readBooks = useMemo(() => books.filter((b) => b.status === 'read'), [books]);
  const readingNowBook = useMemo(() => books.find((b) => b.status === 'reading') || null, [books]);
  const toReadBooks = useMemo(() => books.filter((b) => b.status === 'to-read'), [books]);
  const seriesProgress = useMemo(() => computeSeriesProgress(books), [books]);

  const featuredBook = useMemo(
    () => readBooks.find((b) => b.featured) || readBooks[0] || books[0],
    [readBooks, books]
  );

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

  const filteredReadBooks = useMemo(() => readBooks.filter(matchesFilters), [readBooks, matchesFilters]);
  const filteredToReadBooks = useMemo(() => toReadBooks.filter(matchesFilters), [toReadBooks, matchesFilters]);
  const isFiltered = searchQuery.trim() !== '' || selectedGenre !== 'All';

  const popularRow = useMemo(
    () => filteredReadBooks.filter((b) => b.shelfGroup === 'Popular' || b.shelfGroup === 'Favorites'),
    [filteredReadBooks]
  );
  const recentRow = useMemo(
    () => filteredReadBooks.filter((b) => b.shelfGroup !== 'Popular' && b.shelfGroup !== 'Favorites'),
    [filteredReadBooks]
  );

  const activeBook = useMemo(
    () => (activeBookState ? books.find((b) => b.id === activeBookState.id) || null : null),
    [books, activeBookState]
  );

  const handleOpenBook = (book, tab = 'summary') => setActiveBookState({ id: book.id, tab });

  const handleFlipBook = (dir) => {
    if (!activeBook) return;
    const list = activeBook.status === 'read' ? readBooks : activeBook.status === 'to-read' ? toReadBooks : books;
    if (list.length <= 1) return;
    const idx = list.findIndex((b) => b.id === activeBook.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    setActiveBookState({ id: list[nextIdx].id, tab: activeBookState?.tab || 'summary' });
  };

  const handleAddBook = (newBook) => {
    setBooks((prev) => [newBook, ...prev]);
    setAddModalStatus(null);
    if (newBook.status === 'read') {
      firePetals();
      showToast(`Added “${newBook.title}” to your Already Read shelf.`);
    } else {
      showToast(`Saved “${newBook.title}” to your Future Reading list.`);
    }
  };

  const handleUpdateCurrentPage = (bookId, page) => {
    setBooks((prev) => prev.map((b) => (b.id === bookId ? { ...b, currentPage: page } : b)));
  };

  const handleLogMinutes = useCallback((mins) => {
    setMinutesRead((prev) => {
      const next = prev + mins;
      try { localStorage.setItem(MINUTES_STORAGE_KEY, String(next)); } catch {}
      return next;
    });
    showToast(`Logged ${mins} cozy reading minutes!`);
  }, [showToast]);

  const handleStartReading = (bookId) => {
    const target = books.find((b) => b.id === bookId);
    if (!target) return;
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === bookId) return { ...b, status: 'reading', currentPage: b.currentPage || 1 };
        if (b.status === 'reading') return { ...b, status: 'to-read' };
        return b;
      })
    );
    showToast(`Now reading “${target.title}”!`);
    handleNavigate('read-shelf');
  };

  const handleReorderToRead = (dragId, targetId) => {
    setBooks((prev) => {
      const next = [...prev];
      const fromIdx = next.findIndex((b) => b.id === dragId);
      const toIdx = next.findIndex((b) => b.id === targetId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const handleToggleStatus = (bookId) => {
    const target = books.find((b) => b.id === bookId);
    if (!target) return;
    const nowMonth = new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' });
    const nextStatus = target.status === 'read' ? 'to-read' : 'read';

    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              status: nextStatus,
              finishedDate: nextStatus === 'read' ? nowMonth : b.finishedDate,
              shelfGroup: nextStatus === 'read' ? 'New Reads' : b.shelfGroup,
              currentPage: nextStatus === 'read' ? b.pages : b.currentPage,
              rating: nextStatus === 'read' && !b.rating ? 5 : b.rating
            }
          : b
      )
    );

    if (nextStatus === 'read') {
      firePetals();
      showToast(`Finished “${target.title}” — added to Already Read!`);
    } else {
      showToast(`Moved “${target.title}” to Future Reading list.`);
    }
  };

  const handleUpdateBook = (bookId, patch) => {
    setBooks((prev) => prev.map((b) => (b.id === bookId ? { ...b, ...patch } : b)));
  };

  const handleDeleteBook = (bookId) => {
    const targetIndex = books.findIndex((b) => b.id === bookId);
    if (targetIndex === -1) return;
    const target = books[targetIndex];
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    setActiveBookState((curr) => (curr && curr.id === bookId ? null : curr));
    showToast(`Removed “${target.title}”.`, { book: target, index: targetIndex });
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

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      themeMode,
      minutesRead,
      books
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookheart-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported library backup (.json)!');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const importedBooks = Array.isArray(parsed) ? parsed : parsed.books;
        if (!Array.isArray(importedBooks) || !importedBooks.length) {
          showToast('Could not read books from that backup file.');
          return;
        }
        setBooks(importedBooks);
        if (typeof parsed.minutesRead === 'number') setMinutesRead(parsed.minutesRead);
        showToast(`Imported ${importedBooks.length} books from backup!`);
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetLibrary = () => {
    resetLibrary();
    setBooks(INITIAL_BOOKS);
    setSelectedGenre('All');
    setSearchQuery('');
    setShow404(false);
    showToast('Restored default bookheart. library.');
  };

  const handleNavigate = (target) => {
    if (target === '404-preview') {
      setShow404(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShow404(false);
    requestAnimationFrame(() => {
      if (target === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <SeasonalOverlay mode={seasonMode} />
        <PondRippleLayer enabled={ripplesEnabled} />
        <PetalBurst triggerKey={petalKey} />

        <Navbar
          books={books}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (show404) setShow404(false);
          }}
          onOpenBook={handleOpenBook}
          readCount={readBooks.length}
          toReadCount={toReadBooks.length}
          onOpenAddModal={(defaultStatus) => setAddModalStatus(defaultStatus)}
          onNavigate={handleNavigate}
          scrolled={scrolled}
          ripplesEnabled={ripplesEnabled}
          onToggleRipples={() => setRipplesEnabled((p) => { showToast(!p ? 'Pond ripples enabled.' : 'Pond ripples paused.'); return !p; })}
          themeMode={themeMode}
          onCycleTheme={handleCycleTheme}
          rainOn={rainOn}
          fireOn={fireOn}
          pageSfxOn={pageSfxOn}
          onToggleRain={() => setRainOn((p) => { setRainActive(!p); return !p; })}
          onToggleFire={() => setFireOn((p) => { setFireplaceActive(!p); return !p; })}
          onTogglePageSfx={() => setPageSfxOn((p) => { setPageSoundsEnabled(!p); return !p; })}
          seasonMode={seasonMode}
          onChangeSeason={setSeasonMode}
          onOpenPassport={() => setPassportOpen(true)}
        />

        {show404 ? (
          <NotFoundView onBackHome={() => handleNavigate('top')} />
        ) : (
          <main>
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

            <QuoteMarquee books={readBooks} />

            <section className="shelves-section" id="read-shelf">
              <div className="container">
                {readingNowBook && (
                  <CurrentlyReadingBar
                    book={readingNowBook}
                    minutesLogged={minutesRead}
                    onLogMinutes={handleLogMinutes}
                    onUpdatePage={handleUpdateCurrentPage}
                    onOpenBook={handleOpenBook}
                    onFinishBook={handleToggleStatus}
                  />
                )}

                <div className="shelf-header-bar">
                  <div className="shelf-title-group">
                    <span className="shelf-eyebrow">Completed Library · Main Showcase</span>
                    <h2 className="shelf-title">Already Read Books</h2>
                    <p className="shelf-subtitle">
                      Switch between 3D Grid, Standing Spines with Mochi, or Reading Diary Timeline.
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div className="shelf-view-toggle" role="tablist" aria-label="Bookshelf view mode">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={shelfView === 'grid'}
                        className={`shelf-view-btn ${shelfView === 'grid' ? 'active' : ''}`}
                        onClick={() => setShelfView('grid')}
                      >
                        <LayoutGrid size={14} /> Grid
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={shelfView === 'spines'}
                        className={`shelf-view-btn ${shelfView === 'spines' ? 'active' : ''}`}
                        onClick={() => setShelfView('spines')}
                      >
                        <Library size={14} /> Spines
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={shelfView === 'timeline'}
                        className={`shelf-view-btn ${shelfView === 'timeline' ? 'active' : ''}`}
                        onClick={() => setShelfView('timeline')}
                      >
                        <CalendarDays size={14} /> Timeline
                      </button>
                    </div>
                    <span className="shelf-count-pill">
                      <BookOpenCheck size={15} color="var(--plum)" />
                      {filteredReadBooks.length} volumes
                    </span>
                    <button
                      type="button"
                      className="pill-btn pill-btn--cream"
                      onClick={() => setAddModalStatus('read')}
                    >
                      <Plus size={15} /> Log Read Book
                    </button>
                  </div>
                </div>

                {/* Series Completion Badges */}
                {seriesProgress.length > 0 && (
                  <div className="series-strip-row" aria-label="Completed book series">
                    <span className="series-strip-label">Series:</span>
                    {seriesProgress.map((s) => (
                      <span key={s.id} className="series-badge-pill">
                        <span className="series-badge-dot" style={{ background: s.color }} />
                        <span>{s.name}</span>
                        <span className="series-badge-count">
                          {s.readCount}/{s.total} {s.completed ? '✓' : ''}
                        </span>
                      </span>
                    ))}
                  </div>
                )}

                {filteredReadBooks.length === 0 ? (
                  <div className="empty-shelf-state">
                    <h3>No completed books match that filter</h3>
                    <p>Try clearing your search or choosing a different genre pill below.</p>
                    <button
                      type="button"
                      className="pill-btn pill-btn--sage"
                      onClick={() => { setSearchQuery(''); setSelectedGenre('All'); }}
                    >
                      Show All Read Books
                    </button>
                  </div>
                ) : shelfView === 'spines' ? (
                  <BookSpineShelf
                    books={filteredReadBooks}
                    onOpenBook={handleOpenBook}
                    allowRemove
                    onRemove={handleDeleteBook}
                    onPetCat={() => showToast('Purrr… Mochi is peacefully napping beside the books.')}
                  />
                ) : shelfView === 'timeline' ? (
                  <ReadingTimeline
                    books={filteredReadBooks}
                    onOpenBook={handleOpenBook}
                    onUpdateBook={handleUpdateBook}
                  />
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
                    {popularRow.length > 0 && (
                      <div>
                        <div className="shelf-row-divider" style={{ marginTop: 10 }}>
                          <h3 className="shelf-row-label">Popular &amp; Favorites</h3>
                          <span className="shelf-row-line" />
                        </div>
                        <motion.div layout className="books-shelf-grid">
                          <AnimatePresence mode="popLayout">
                            {popularRow.map((book, idx) => (
                              <BookCard key={book.id} book={book} index={idx} onOpenBook={handleOpenBook} />
                            ))}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    )}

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

                <GenrePills
                  genres={GENRES}
                  selectedGenre={selectedGenre}
                  onSelectGenre={setSelectedGenre}
                />
              </div>
            </section>

            <MoodMatchmaker books={books} onOpenBook={handleOpenBook} />

            <RecommendationsPanel books={books} onAddSuggested={handleAddBook} />

            <EditorialBento
              featuredBook={featuredBook}
              books={books}
              readCount={readBooks.length}
              toReadCount={toReadBooks.length}
              totalPages={totalPagesRead}
              onOpenBook={handleOpenBook}
              onOpenAddModal={(status) => setAddModalStatus(status)}
              onOpenWrapped={() => setWrappedOpen(true)}
              onOpenQuiz={() => setQuizOpen(true)}
            />

            <ReadingMomentsBand moments={READING_MOMENTS} onSelectMoment={(m) => setActiveMoment(m)} />

            <ToReadSection
              books={filteredToReadBooks}
              onOpenBook={handleOpenBook}
              onMarkAsRead={handleToggleStatus}
              onStartReading={handleStartReading}
              onDeleteBook={handleDeleteBook}
              onReorderBooks={handleReorderToRead}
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
          onOpenWrapped={() => setWrappedOpen(true)}
          onOpenQuiz={() => setQuizOpen(true)}
          onOpenInstall={() => setInstallOpen(true)}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetLibrary={handleResetLibrary}
        />

        <AnimatePresence>
          {activeBook && (
            <OpenBookModal
              book={activeBook}
              initialTab={activeBookState?.tab || 'summary'}
              onClose={() => setActiveBookState(null)}
              onPrevBook={() => handleFlipBook(-1)}
              onNextBook={() => handleFlipBook(1)}
              onToggleStatus={handleToggleStatus}
              onUpdateBook={handleUpdateBook}
              onDeleteBook={handleDeleteBook}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {addModalStatus && (
            <AddBookModal
              defaultStatus={addModalStatus}
              onClose={() => setAddModalStatus(null)}
              onAddBook={handleAddBook}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {passportOpen && (
            <ReadingPassportModal books={books} onClose={() => setPassportOpen(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {wrappedOpen && (
            <WrappedModal books={books} minutesRead={minutesRead} onClose={() => setWrappedOpen(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {quizOpen && (
            <QuoteQuizModal books={books} onCorrectAnswer={firePetals} onClose={() => setQuizOpen(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {installOpen && (
            <InstallAppModal
              deferredPrompt={deferredPrompt}
              isInstalled={isInstalled}
              onTriggerNativeInstall={handleTriggerNativeInstall}
              onClose={() => setInstallOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {activeMoment && (
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => { if (e.target === e.currentTarget) setActiveMoment(null); }}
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
                    <h3 className="modal-title" style={{ fontSize: '1.35rem' }}>{activeMoment.title}</h3>
                  </div>
                  <button type="button" className="modal-close-btn" onClick={() => setActiveMoment(null)} aria-label="Close note">
                    <X size={18} />
                  </button>
                </div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.98rem', lineHeight: 1.68, color: 'var(--ink-secondary)', marginBottom: 18 }}>
                  {activeMoment.detail}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{activeMoment.subtitle}</span>
                  <button type="button" className="pill-btn pill-btn--sage" onClick={() => setActiveMoment(null)}>Close</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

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
                <button type="button" className="toast-undo-btn" onClick={handleUndoDelete}>Undo</button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
