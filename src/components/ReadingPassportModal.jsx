import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X, Stamp, Sparkles, BookOpenCheck } from 'lucide-react';
import { GENRES } from '../data/initialBooks';

// Harmonious vintage ink palettes per genre (Morning + Midnight legible!)
const STAMP_META = {
  Fantasy: { color: '#6E4B8A', bg: '#F2ECF8', code: 'FNT' },
  'Science Fiction': { color: '#3E657A', bg: '#EBF2F6', code: 'SCF' },
  Dystopian: { color: '#8A3E3B', bg: '#F7ECEB', code: 'DYS' },
  Classic: { color: '#55324C', bg: '#F4ECF1', code: 'CLS' },
  Mystery: { color: '#4A5D4E', bg: '#EDF3EE', code: 'MYS' },
  'Self-Help': { color: '#5B7940', bg: '#EDF5E4', code: 'SLF' },
  Romance: { color: '#A34E6A', bg: '#F9EDF1', code: 'ROM' },
  Adventure: { color: '#946234', bg: '#F8F0E5', code: 'ADV' },
  Horror: { color: '#4E3B59', bg: '#EFEBF3', code: 'HRR' },
  Thriller: { color: '#3A4D63', bg: '#EBF0F5', code: 'THR' }
};

function GenreIllustration({ genre, color }) {
  switch (genre) {
    case 'Fantasy':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Cute crescent moon + twinkling stars */}
          <path
            d="M36 9 C24 9, 17 18, 17 28 C17 37, 25 43, 35 42 C28 39, 25 32, 26 24 C27 17, 31 12, 36 9 Z"
            fill={color}
            opacity="0.88"
          />
          <path d="M44 12 L46 18 L52 20 L46 22 L44 28 L42 22 L36 20 L42 18 Z" fill={color} opacity="0.72" />
          <circle cx="14" cy="14" r="2.2" fill={color} opacity="0.55" />
          <circle cx="51" cy="34" r="2" fill={color} opacity="0.55" />
          <circle cx="38" cy="30" r="1.4" fill={color} opacity="0.5" />
        </svg>
      );
    case 'Science Fiction':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Cute ringed Saturn planet + sparkles */}
          <ellipse cx="32" cy="25" rx="23" ry="7" transform="rotate(-18 32 25)" stroke={color} strokeWidth="2.4" opacity="0.7" />
          <circle cx="32" cy="25" r="12" fill={color} opacity="0.88" />
          <path d="M12 31 Q32 23 53 19" stroke="#FAF6F8" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
          <circle cx="14" cy="12" r="2.2" fill={color} opacity="0.6" />
          <circle cx="52" cy="11" r="1.8" fill={color} opacity="0.55" />
          <path d="M51 35 L52.5 39 L56.5 40.5 L52.5 42 L51 46 L49.5 42 L45.5 40.5 L49.5 39 Z" fill={color} opacity="0.65" />
        </svg>
      );
    case 'Dystopian':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Stylish eye + delicate paper bird */}
          <path d="M8 26 C18 11, 46 11, 56 26 C46 41, 18 41, 8 26 Z" stroke={color} strokeWidth="2.4" fill="none" />
          <circle cx="32" cy="26" r="7.5" fill={color} opacity="0.9" />
          <circle cx="34.2" cy="23.8" r="2.3" fill="#FAF6F8" />
          <path d="M18 12 Q21 9 24 12 Q27 9 30 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'Classic':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Open classic hardcover + ribbon bookmark + leaves */}
          <path d="M12 16 Q22 12 32 18 Q42 12 52 16 V38 Q42 34 32 40 Q22 34 12 38 Z" fill={color} opacity="0.18" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="32" y1="18" x2="32" y2="40" stroke={color} strokeWidth="2" />
          <path d="M39 16 V30 L42.5 27 L46 30 V16" fill={color} opacity="0.88" />
          <line x1="17" y1="23" x2="27" y2="23" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="17" y1="28" x2="26" y2="28" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <circle cx="32" cy="8" r="2" fill={color} opacity="0.55" />
        </svg>
      );
    case 'Mystery':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Cute detective magnifying glass + keyhole sparkle */}
          <circle cx="29" cy="21" r="12" fill={color} opacity="0.14" stroke={color} strokeWidth="2.8" />
          <line x1="38" y1="30" x2="50" y2="42" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <circle cx="29" cy="18.5" r="3.4" fill={color} />
          <path d="M27.2 20.5 L26 27.5 H32 L30.8 20.5 Z" fill={color} />
          <path d="M47 10 L48.5 14 L52.5 15.5 L48.5 17 L47 21 L45.5 17 L41.5 15.5 L45.5 14 Z" fill={color} opacity="0.65" />
        </svg>
      );
    case 'Self-Help':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Cute sprouting seedling in warm little pot */}
          <path d="M32 28 V14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 20 C22 18, 20 8, 30 11 C32 12, 32 18, 32 20 Z" fill={color} opacity="0.88" />
          <path d="M32 16 C42 13, 45 4, 34 8 C32 9, 32 14, 32 16 Z" fill={color} opacity="0.68" />
          <path d="M21 29 H43 L40 42 Q32 45 24 42 Z" fill={color} opacity="0.28" stroke={color} strokeWidth="2" />
          <rect x="19" y="26" width="26" height="4.5" rx="2.2" fill={color} opacity="0.82" />
        </svg>
      );
    case 'Romance':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Adorable wax-sealed love letter + floating heart */}
          <rect x="13" y="18" width="38" height="24" rx="4" fill={color} opacity="0.16" stroke={color} strokeWidth="2.2" />
          <path d="M14 20 L32 32 L50 20" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 29 C28 25, 25 27, 25 30 C25 33, 32 37, 32 37 C32 37, 39 33, 39 30 C39 27, 36 25, 32 29 Z" fill={color} />
          <path d="M46 9 C44 6.5, 41.5 8, 41.5 10 C41.5 12, 46 14.5, 46 14.5 C46 14.5, 50.5 12, 50.5 10 C50.5 8, 48 6.5, 46 9 Z" fill={color} opacity="0.7" />
        </svg>
      );
    case 'Adventure':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Cute vintage compass rose + little mountain peak */}
          <circle cx="32" cy="24" r="16" stroke={color} strokeWidth="2.2" fill={color} opacity="0.12" />
          <circle cx="32" cy="24" r="12.5" stroke={color} strokeWidth="1.2" strokeDasharray="2 2.5" opacity="0.65" />
          <polygon points="32,10 36,24 32,27 28,24" fill={color} />
          <polygon points="32,38 36,24 32,21 28,24" fill={color} opacity="0.45" />
          <circle cx="32" cy="24" r="2.6" fill="#FAF6F8" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'Horror':
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Friendly cute little bookshop ghost! */}
          <path
            d="M20 40 V23 C20 13, 44 13, 44 23 V40 Q40 36, 36 40 Q32 36, 28 40 Q24 36, 20 40 Z"
            fill={color}
            opacity="0.86"
          />
          <circle cx="27.5" cy="23.5" r="2.4" fill="#FAF6F8" />
          <circle cx="36.5" cy="23.5" r="2.4" fill="#FAF6F8" />
          <ellipse cx="32" cy="29.5" rx="2.4" ry="2" fill="#FAF6F8" opacity="0.85" />
          <circle cx="13" cy="15" r="2" fill={color} opacity="0.45" />
          <circle cx="51" cy="17" r="2.2" fill={color} opacity="0.45" />
        </svg>
      );
    case 'Thriller':
    default:
      return (
        <svg viewBox="0 0 64 48" width="54" height="40" fill="none" aria-hidden="true">
          {/* Antique midnight key + raindrops */}
          <circle cx="23" cy="24" r="9" stroke={color} strokeWidth="2.8" fill={color} opacity="0.14" />
          <circle cx="23" cy="24" r="3" fill={color} />
          <line x1="32" y1="24" x2="52" y2="24" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="44" y1="24" x2="44" y2="32" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="50" y1="24" x2="50" y2="30" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M40 9 Q43 13 40 16 Q37 13 40 9 Z" fill={color} opacity="0.55" />
        </svg>
      );
  }
}

export default function ReadingPassportModal({ books, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const readBooks = useMemo(() => books.filter((b) => b.status === 'read'), [books]);
  const totalPages = useMemo(
    () => readBooks.reduce((s, b) => s + (Number(b.pages) || 0), 0),
    [readBooks]
  );

  const genreCounts = useMemo(() => {
    const map = {};
    readBooks.forEach((b) => {
      map[b.genre] = (map[b.genre] || 0) + 1;
    });
    return map;
  }, [readBooks]);

  const stampGenres = GENRES.filter((g) => g !== 'All');
  const unlockedCount = stampGenres.filter((g) => genreCounts[g]).length;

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
      aria-label="Bookshop reading passport"
    >
      <motion.div
        className="modal-card passport-card"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal-header" style={{ marginBottom: 18 }}>
          <div>
            <p className="modal-eyebrow">
              <Stamp size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              Personal Library Passport
            </p>
            <h2 className="modal-title">Bookshop Stamp Archive</h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close passport"
          >
            <X size={18} />
          </button>
        </div>

        {/* Summary Strip */}
        <div className="passport-metrics">
          <div className="passport-metric">
            <BookOpenCheck size={16} color="var(--plum)" />
            <strong>{readBooks.length}</strong>
            <span>Books Stamped</span>
          </div>
          <div className="passport-metric">
            <Sparkles size={16} color="var(--pistachio-deep)" />
            <strong>{unlockedCount} / {stampGenres.length}</strong>
            <span>Genres Explored</span>
          </div>
          <div className="passport-metric">
            <strong style={{ fontSize: '1.18rem' }}>{totalPages.toLocaleString()}</strong>
            <span>Pages Travelled</span>
          </div>
        </div>

        {/* Visual Library Spine Palette Ribbon */}
        <div style={{ margin: '18px 0 22px' }}>
          <p className="passport-section-label">Your Shelf’s Color Palette</p>
          <div className="passport-palette-bar" title="Colors of your completed books">
            {readBooks.map((b) => (
              <span
                key={b.id}
                className="passport-palette-swatch"
                style={{ backgroundColor: b.palette?.bg || '#55324C' }}
                title={`${b.title} (${b.genre})`}
              />
            ))}
          </div>
        </div>

        {/* Cute Illustrated Postage-Style Genre Stamps */}
        <p className="passport-section-label">Illustrated Genre Ink Stamps</p>
        <div className="passport-stamps-grid passport-stamps-grid--cute">
          {stampGenres.map((genre, idx) => {
            const count = genreCounts[genre] || 0;
            const unlocked = count > 0;
            const meta = STAMP_META[genre] || { color: '#55324C', bg: '#F4ECF1', code: 'BKS' };
            const tilt = ((idx % 5) - 2) * 3.5;
            return (
              <motion.div
                key={genre}
                className={`cute-postage-stamp ${unlocked ? 'unlocked' : 'locked'}`}
                style={{
                  '--stamp-color': meta.color,
                  '--stamp-bg': meta.bg,
                  rotate: tilt
                }}
                initial={{ opacity: 0, scale: 0.78, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ scale: 1.08, rotate: 0, y: -4 }}
                transition={{ duration: 0.34, delay: idx * 0.035 }}
              >
                <div className="cute-stamp-inner">
                  <div className="cute-stamp-head">
                    <span className="cute-stamp-code">{meta.code}</span>
                    <span className="cute-stamp-count">
                      {unlocked ? `${count}×` : '—'}
                    </span>
                  </div>
                  <div className="cute-stamp-art">
                    <GenreIllustration genre={genre} color={unlocked ? meta.color : '#A397A1'} />
                  </div>
                  <strong className="cute-stamp-genre">{genre}</strong>
                  <span className="cute-stamp-sub">
                    {unlocked ? 'collected' : 'unvisited'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="passport-colophon">
          Passport Holder · <em>Siddharth Jain</em> · 100% Free &amp; Open-Source Archive
        </p>
      </motion.div>
    </motion.div>
  );
}
