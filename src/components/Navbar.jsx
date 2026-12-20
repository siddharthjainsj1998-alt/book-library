import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  BookOpenCheck,
  BookmarkPlus,
  Droplets,
  Sun,
  Coffee,
  Moon,
  Headphones,
  CloudRain,
  Flame,
  Volume2,
  Stamp,
  X
} from 'lucide-react';

export default function Navbar({
  books = [],
  searchQuery,
  onSearchChange,
  onOpenBook,
  readCount,
  toReadCount,
  onOpenAddModal,
  onNavigate,
  scrolled,
  ripplesEnabled,
  onToggleRipples,
  themeMode,
  onCycleTheme,
  rainOn,
  fireOn,
  pageSfxOn,
  onToggleRain,
  onToggleFire,
  onTogglePageSfx,
  seasonMode,
  onChangeSeason,
  onOpenPassport
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  const [audioOpen, setAudioOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const popRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (popRef.current && !popRef.current.contains(e.target)) {
        setAudioOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  // Instant live matching results across Already Read, Currently Reading & Future List
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return books
      .filter((b) => {
        const hay = [
          b.title,
          b.author,
          b.genre,
          b.notes,
          ...(b.summary || [])
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [books, searchQuery]);

  const showDropdown = searchFocused && searchQuery.trim().length > 0;

  const ThemeIcon = themeMode === 'midnight' ? Moon : themeMode === 'dusk' ? Coffee : Sun;
  const themeLabel =
    themeMode === 'midnight'
      ? 'Midnight Library'
      : themeMode === 'dusk'
        ? 'Warm Sepia Café'
        : 'Morning Light';
  const soundActive = rainOn || fireOn;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchFocused(false);
    onNavigate('read-shelf');
  };

  return (
    <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar" aria-label="Primary navigation">
          {/* Glowing Pistachio Reading Progress Thread */}
          <motion.span
            className="nav-progress-thread"
            style={{ scaleX: smoothProgress }}
            aria-hidden="true"
          />

          <button
            type="button"
            className="brand-mark"
            onClick={() => onNavigate('top')}
            aria-label="bookheart home"
          >
            bookheart<span className="brand-dot">.</span>
          </button>

          <form
            className="nav-search"
            role="search"
            ref={searchRef}
            onSubmit={handleSearchSubmit}
          >
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search a book, author, or genre..."
              aria-label="Search library"
              autoComplete="off"
            />
            {searchQuery && (
              <button
                type="button"
                className="nav-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={13} strokeWidth={2.5} />
              </button>
            )}
            <Search size={16} className="nav-search-icon" aria-hidden="true" />

            {/* Live Instant Search Dropdown */}
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  className="search-dropdown"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  role="listbox"
                  aria-label="Matching books"
                >
                  {searchResults.length === 0 ? (
                    <div className="search-dropdown-empty">
                      No books match “{searchQuery}”.
                    </div>
                  ) : (
                    <>
                      <div className="search-dropdown-head">
                        <span>{searchResults.length} matching {searchResults.length === 1 ? 'book' : 'books'}</span>
                        <button
                          type="button"
                          className="search-view-all-btn"
                          onClick={() => {
                            setSearchFocused(false);
                            onNavigate('read-shelf');
                          }}
                        >
                          Show on shelf →
                        </button>
                      </div>
                      {searchResults.map((book) => (
                        <button
                          key={book.id}
                          type="button"
                          role="option"
                          className="search-result-item"
                          onClick={() => {
                            setSearchFocused(false);
                            if (onOpenBook) onOpenBook(book);
                          }}
                        >
                          <div className="search-result-cover">
                            {book.coverImage ? (
                              <img src={book.coverImage} alt="" />
                            ) : (
                              <div
                                className="search-result-cover-fallback"
                                style={{ background: book.palette?.bg || '#55324C' }}
                              >
                                {book.title.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div className="search-result-text">
                            <strong>{book.title}</strong>
                            <span>{book.author} · {book.genre}</span>
                          </div>
                          <span className={`search-status-pill ${book.status}`}>
                            {book.status === 'read' ? 'Read' : book.status === 'reading' ? 'Reading' : 'Queue'}
                          </span>
                        </button>
                      ))}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn nav-icon-btn--primary"
              onClick={() => onOpenAddModal('to-read')}
              title="Add new book by name"
            >
              <Plus size={16} strokeWidth={2.2} />
              <span className="nav-btn-label">Add Book</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onNavigate('read-shelf')}
              title="Already Read Books"
              aria-label={`Already Read Books (${readCount})`}
            >
              <BookOpenCheck size={17} strokeWidth={1.8} />
              <span className="nav-badge">{readCount}</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onNavigate('to-read-shelf')}
              title="Future Reading List"
              aria-label={`Future Reading List (${toReadCount})`}
            >
              <BookmarkPlus size={17} strokeWidth={1.8} />
              <span className="nav-badge">{toReadCount}</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={onOpenPassport}
              title="Reading Passport & Genre Stamps"
              aria-label="Open Reading Passport"
            >
              <Stamp size={17} strokeWidth={1.8} />
            </button>

            <div className="nav-popover-wrap" ref={popRef}>
              <button
                type="button"
                className={`nav-icon-btn ${soundActive ? 'nav-icon-btn--active' : ''}`}
                onClick={() => setAudioOpen((o) => !o)}
                title="Cozy Bookshop Soundscape"
                aria-label="Toggle cozy ambient sounds"
                aria-expanded={audioOpen}
              >
                <Headphones size={17} strokeWidth={1.8} />
              </button>

              <AnimatePresence>
                {audioOpen && (
                  <motion.div
                    className="ambient-popover"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="ambient-pop-title">Bookshop Soundscape</p>
                    <p className="ambient-pop-sub">100% synthesized · zero downloads</p>
                    <button
                      type="button"
                      className={`ambient-toggle-row ${rainOn ? 'active' : ''}`}
                      onClick={onToggleRain}
                    >
                      <CloudRain size={15} />
                      <span>Rain on Window</span>
                      <span className="ambient-pill-state">{rainOn ? 'ON' : 'OFF'}</span>
                    </button>
                    <button
                      type="button"
                      className={`ambient-toggle-row ${fireOn ? 'active' : ''}`}
                      onClick={onToggleFire}
                    >
                      <Flame size={15} />
                      <span>Fireplace Crackle</span>
                      <span className="ambient-pill-state">{fireOn ? 'ON' : 'OFF'}</span>
                    </button>
                    <button
                      type="button"
                      className={`ambient-toggle-row ${pageSfxOn ? 'active' : ''}`}
                      onClick={onTogglePageSfx}
                    >
                      <Volume2 size={15} />
                      <span>Page-Turn Rustle</span>
                      <span className="ambient-pill-state">{pageSfxOn ? 'ON' : 'OFF'}</span>
                    </button>

                    <div className="ambient-divider" />
                    <p className="ambient-pop-title" style={{ fontSize: '0.8rem' }}>Seasonal Atmosphere</p>
                    <div className="season-chip-row">
                      {[
                        { id: 'off', label: 'Off' },
                        { id: 'blossoms', label: '🌸' },
                        { id: 'leaves', label: '🍂' },
                        { id: 'rain', label: '🌧' },
                        { id: 'snow', label: '❄' }
                      ].map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`season-chip ${seasonMode === s.id ? 'active' : ''}`}
                          onClick={() => onChangeSeason(s.id)}
                          title={s.id === 'off' ? 'No seasonal particles' : s.id}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={onCycleTheme}
              title={`Theme: ${themeLabel} (click to switch)`}
              aria-label={`Switch reading mode, current: ${themeLabel}`}
            >
              <ThemeIcon size={17} strokeWidth={1.9} />
            </button>

            <button
              type="button"
              className={`nav-icon-btn ${ripplesEnabled ? 'nav-icon-btn--active' : ''}`}
              onClick={onToggleRipples}
              title={ripplesEnabled ? 'Turn off pond ripples' : 'Turn on pond ripples'}
              aria-label={ripplesEnabled ? 'Turn off pond ripples' : 'Turn on pond ripples'}
              aria-pressed={ripplesEnabled}
            >
              <Droplets size={17} strokeWidth={1.9} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
