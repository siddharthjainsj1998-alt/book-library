import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Star, Calendar, BookOpen } from 'lucide-react';
import BookCover from './BookCover';

const MONTH_ORDER = {
  Dec: 12, Nov: 11, Oct: 10, Sep: 9, Aug: 8, Jul: 7,
  Jun: 6, May: 5, Apr: 4, Mar: 3, Feb: 2, Jan: 1
};

function parseDateScore(label = '') {
  const [m, y] = label.split(' ');
  const year = parseInt(y, 10) || 2026;
  const mon = MONTH_ORDER[m] || 1;
  return year * 100 + mon;
}

function getSeasonEmoji(label = '') {
  const m = (label.split(' ')[0] || '').toLowerCase();
  if (['dec', 'jan', 'feb'].includes(m)) return '❄️ Winter';
  if (['mar', 'apr', 'may'].includes(m)) return '🌸 Spring';
  if (['jun', 'jul', 'aug'].includes(m)) return '☀️ Summer';
  return '🍂 Autumn';
}

export default function ReadingTimeline({ books, onOpenBook, onUpdateBook }) {
  const groups = useMemo(() => {
    const map = {};
    books.forEach((b) => {
      const key = b.finishedDate || 'Dec 2026';
      if (!map[key]) map[key] = [];
      map[key].push(b);
    });
    return Object.entries(map).sort((a, b) => parseDateScore(b[0]) - parseDateScore(a[0]));
  }, [books]);

  if (!books.length) return null;

  return (
    <div className="timeline-wrap">
      {groups.map(([monthLabel, items], gIdx) => (
        <div key={monthLabel} className="timeline-group">
          <div className="timeline-month-head">
            <span className="timeline-month-dot" aria-hidden="true" />
            <Calendar size={14} color="var(--plum)" />
            <h3 className="timeline-month-title">{monthLabel}</h3>
            <span className="timeline-season-pill">{getSeasonEmoji(monthLabel)}</span>
            <span className="timeline-month-count">{items.length} {items.length === 1 ? 'read' : 'reads'}</span>
          </div>

          <div className="timeline-items">
            {items.map((book, idx) => (
              <motion.article
                key={book.id}
                className="timeline-entry"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.36, delay: Math.min(gIdx * 0.04 + idx * 0.03, 0.25) }}
              >
                <button
                  type="button"
                  className="timeline-entry-cover"
                  onClick={() => onOpenBook(book)}
                  aria-label={`Open ${book.title}`}
                >
                  <div className="book-cover-stage">
                    <BookCover book={book} mini />
                  </div>
                </button>

                <div className="timeline-entry-body">
                  <div className="timeline-entry-top">
                    <div>
                      <h4 className="timeline-entry-title" onClick={() => onOpenBook(book)}>
                        {book.title}
                      </h4>
                      <p className="timeline-entry-author">
                        {book.author} · {book.pages || 280} pp. · {book.genre}
                      </p>
                    </div>
                    {book.rating > 0 && (
                      <span className="stars-row" aria-label={`${book.rating} stars`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            size={12}
                            fill={n <= book.rating ? '#55324C' : 'transparent'}
                            color={n <= book.rating ? '#55324C' : '#C8B8C3'}
                          />
                        ))}
                      </span>
                    )}
                  </div>

                  <input
                    type="text"
                    className="timeline-memory-input"
                    value={book.notes || ''}
                    onChange={(e) => onUpdateBook(book.id, { notes: e.target.value })}
                    placeholder="Add a 1-line reading memory (e.g. Read on a rainy Sunday)…"
                    aria-label={`Reading memory for ${book.title}`}
                  />

                  <button
                    type="button"
                    className="timeline-open-link"
                    onClick={() => onOpenBook(book)}
                  >
                    <BookOpen size={12} /> Open Summary
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
