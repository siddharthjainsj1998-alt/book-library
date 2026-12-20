import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Star, Palette, ArrowUpDown } from 'lucide-react';
import {
  TrailingPlant,
  SucculentAndCandle,
  SleepingCat,
  SteamingMug
} from './ShelfDecor';

function getMaxPerRow() {
  if (typeof window === 'undefined') return 7;
  const w = window.innerWidth;
  if (w >= 960) return 7;
  if (w >= 680) return 5;
  return 4;
}

/**
 * Splits books into evenly balanced rows so you NEVER get a lonely 1-book orphan row!
 * e.g., 13 books with max 7 -> [7, 6]; 13 books with max 5 -> [5, 4, 4]
 */
function balanceIntoRows(items, maxPerRow) {
  if (!items.length) return [];
  const numRows = Math.ceil(items.length / maxPerRow);
  const baseSize = Math.floor(items.length / numRows);
  const extra = items.length % numRows;
  const rows = [];
  let cursor = 0;
  for (let r = 0; r < numRows; r++) {
    const size = baseSize + (r < extra ? 1 : 0);
    rows.push(items.slice(cursor, cursor + size));
    cursor += size;
  }
  return rows;
}

/**
 * Interactive 3D Standing Multi-Row Bookcase with cozy shelf plants,
 * glowing candle, steaming tea mug, and sleeping cat Mochi!
 */
function hexToHue(hex = '#55324C') {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d === 0) return 360;
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

export default function BookSpineShelf({
  books,
  onOpenBook,
  allowRemove = false,
  onRemove,
  onPetCat
}) {
  const [maxPerRow, setMaxPerRow] = useState(getMaxPerRow);
  const [sortMode, setSortMode] = useState('default'); // 'default' | 'rainbow' | 'height' | 'rating'

  useEffect(() => {
    const onResize = () => setMaxPerRow(getMaxPerRow());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    if (sortMode === 'rainbow') {
      copy.sort((a, b) => hexToHue(a.palette?.bg) - hexToHue(b.palette?.bg));
    } else if (sortMode === 'height') {
      copy.sort((a, b) => ((b.pages || 280) % 42) - ((a.pages || 280) % 42));
    } else if (sortMode === 'rating') {
      copy.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return copy;
  }, [books, sortMode]);

  const rows = useMemo(() => balanceIntoRows(sortedBooks, maxPerRow), [sortedBooks, maxPerRow]);

  if (!books.length) return null;

  return (
    <div className="spine-shelf-wrapper spine-shelf-wrapper--rows">
      {/* Aesthetic Spine Sort Pills */}
      <div className="spine-sort-bar" role="group" aria-label="Sort standing books">
        <span className="spine-sort-label">
          <ArrowUpDown size={12} /> Arrange:
        </span>
        {[
          { id: 'default', label: 'Default' },
          { id: 'rainbow', label: 'Color Rainbow', icon: Palette },
          { id: 'height', label: 'By Height' },
          { id: 'rating', label: 'Top Rated' }
        ].map((opt) => {
          const Icon = opt.icon;
          return (
            <button
              key={opt.id}
              type="button"
              className={`spine-sort-pill ${sortMode === opt.id ? 'active' : ''}`}
              onClick={() => setSortMode(opt.id)}
            >
              {Icon && <Icon size={12} />}
              {opt.label}
            </button>
          );
        })}
      </div>

      {rows.map((rowBooks, rowIdx) => (
        <div key={rowIdx} className="spine-bookcase-row">
          <div className="spine-shelf-books spine-shelf-books--row" role="list">
            {/* Left shelf decor accent */}
            {rowIdx === 0 && <SucculentAndCandle />}
            {rowIdx === 1 && <SteamingMug />}

            {rowBooks.map((book, idx) => {
              const palette = book.palette || {
                bg: '#55324C',
                accent: '#D6E7C3',
                text: '#FAF6F8',
                secondary: '#3A2033'
              };
              const heightPx = 216 + ((book.pages || 280) % 42);

              return (
                <motion.div
                  key={book.id}
                  layout
                  role="listitem"
                  className="spine-book-slot"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(rowIdx * 0.08 + idx * 0.035, 0.3),
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  <button
                    type="button"
                    className="spine-book-btn"
                    style={{
                      height: `${heightPx}px`,
                      '--spine-bg': palette.bg,
                      '--spine-accent': palette.accent,
                      '--spine-text': palette.text
                    }}
                    onClick={() => onOpenBook(book)}
                    aria-label={`Open ${book.title} by ${book.author}`}
                  >
                    {/* Cloth Spine Face */}
                    <div className="spine-face">
                      <span className="spine-gold-band" aria-hidden="true" />
                      <span className="spine-title">{book.title}</span>
                      <span className="spine-author">{book.author.split(' ').slice(-1)[0]}</span>
                      <span className="spine-gold-band spine-gold-band--bottom" aria-hidden="true" />
                    </div>

                    {/* Peek Cover revealed cleanly on hover */}
                    <div className="spine-cover-peek">
                      {book.coverImage ? (
                        <img src={book.coverImage} alt="" />
                      ) : (
                        <div
                          className="spine-cover-peek-fallback"
                          style={{ background: palette.bg, color: palette.text }}
                        >
                          {book.title}
                        </div>
                      )}
                      <div className="spine-peek-overlay">
                        <span className="spine-peek-stars">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={9}
                              fill={n <= (book.rating || 5) ? '#D6E7C3' : 'transparent'}
                              color="#D6E7C3"
                            />
                          ))}
                        </span>
                        <span className="spine-peek-badge">
                          <Check size={9} strokeWidth={3} /> Read
                        </span>
                      </div>
                    </div>
                  </button>

                  {allowRemove && onRemove && (
                    <button
                      type="button"
                      className="spine-remove-dot"
                      title={`Remove ${book.title}`}
                      aria-label={`Remove ${book.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(book.id);
                      }}
                    >
                      <X size={10} strokeWidth={2.8} />
                    </button>
                  )}
                </motion.div>
              );
            })}

            {/* Right shelf decor accent (trailing plant on Row 1, sleeping cat Mochi on Row 2!) */}
            {rowIdx === 0 && <TrailingPlant />}
            {rowIdx === 1 && <SleepingCat onPet={onPetCat} />}
            {rowIdx >= 2 && rowIdx % 2 === 0 && <TrailingPlant />}
          </div>
          <div className="spine-shelf-plank" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
