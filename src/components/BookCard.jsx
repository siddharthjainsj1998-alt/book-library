import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Star, X } from 'lucide-react';
import BookCover from './BookCover';

export default function BookCard({ book, index = 0, onOpenBook, allowRemove = false, onRemove }) {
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.035, 0.18),
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <div className="book-cover-stage">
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
        <BookCover book={book} />
        <div className="book-hover-open-pill">
          <BookOpen size={12} />
          Open Pages
        </div>
      </div>

      <div className="book-meta">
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
