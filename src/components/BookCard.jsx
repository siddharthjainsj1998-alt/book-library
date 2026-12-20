import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Star, X } from 'lucide-react';
import BookCover from './BookCover';
import { getBookSeriesBadge } from '../utils/seriesHelper';

export default function BookCard({ book, index = 0, onOpenBook, allowRemove = false, onRemove }) {
  const stageRef = useRef(null);
  const seriesBadge = getBookSeriesBadge(book);

  // Zero-rerender 60fps cursor-tracking 3D tilt & moving specular sheen
  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 20;   // -10deg..+10deg
    const rx = (0.5 - py) * 16;   // -8deg..+8deg
    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-o', '1');
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--glare-o', '0');
  };

  return (
    <motion.article
      layout
      className="book-card"
      tabIndex={0}
      role="button"
      aria-label={`Open ${book.title} by ${book.author}`}
      onClick={() => onOpenBook(book)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenBook(book);
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.035, 0.2),
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <div className="book-cover-stage book-cover-stage--tilt" ref={stageRef}>
        {allowRemove && onRemove && (
          <button
            type="button"
            className="book-remove-btn"
            title={`Remove “${book.title}”`}
            aria-label={`Remove ${book.title} from shelf`}
            onClick={(e) => {
              e.stopPropagation();
              onRemove(book.id);
            }}
          >
            <X size={13} strokeWidth={2.6} />
          </button>
        )}
        {book.status === 'read' && (
          <div className="book-read-ribbon" title="Already Read">
            <Check size={12} strokeWidth={3} />
          </div>
        )}
        <div className="book-tilt-inner">
          <BookCover book={book} />
          <div className="book-magnetic-glare" aria-hidden="true" />
        </div>
        <div className="book-hover-open-pill">
          <BookOpen size={12} />
          Open Pages
        </div>
      </div>

      <div className="book-meta">
        {seriesBadge && (
          <span className="book-series-pill" style={{ '--series-color': seriesBadge.color }}>
            {seriesBadge.name} #{seriesBadge.num}/{seriesBadge.total}
          </span>
        )}
        <h4 className="book-meta-title">{book.title}</h4>
        <p className="book-meta-author">{book.author}</p>
        <div className="book-meta-footer">
          <span className="book-meta-genre">{book.genre}</span>
          {book.rating > 0 && (
            <span className="stars-row" aria-label={`${book.rating} stars`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  size={10}
                  fill={n <= book.rating ? '#55324C' : 'transparent'}
                  color={n <= book.rating ? '#55324C' : '#C8B8C3'}
                />
              ))}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
