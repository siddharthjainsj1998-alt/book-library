import React from 'react';
import { motion } from 'framer-motion';
import { Star, BookOpen } from 'lucide-react';
import BookCover from './BookCover';

function Stars({ rating }) {
  return (
    <span className="stars-row" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={15}
          fill={n <= rating ? '#55324C' : 'transparent'}
          color={n <= rating ? '#55324C' : '#C9BAC4'}
          strokeWidth={1.7}
        />
      ))}
    </span>
  );
}

export default function FeaturedSpotlight({ book, onOpenBook }) {
  if (!book) return null;

  const reviews =
    book.reviews && book.reviews.length > 0
      ? book.reviews
      : [
          {
            reader: 'Personal Reflection',
            rating: book.rating || 5,
            text: book.notes || 'One of the standout stories on my completed shelf this year.'
          },
          {
            reader: 'Margin Highlight',
            rating: 5,
            text: book.quotes?.[0] ? `“${book.quotes[0]}”` : 'A beautifully crafted narrative worth revisiting.'
          },
          {
            reader: 'Reading Log',
            rating: book.rating || 4,
            text: `Finished in ${book.finishedDate || '2026'} · ${book.pages || 300} serene pages of ${book.genre.toLowerCase()}.`
          }
        ];

  return (
    <section className="spotlight-section" id="featured-read">
      {/* Soft alabaster/pistachio wave dipping beneath the featured read */}
      <svg
        className="spotlight-wave-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 40 C340 120, 920 0, 1440 72 L1440 120 L0 120 Z"
          fill="#F2EDE6"
        />
      </svg>

      <div className="container">
        <motion.div
          className="spotlight-heading-row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="spotlight-eyebrow">Featured Read · On the Stand</span>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            Assortment
          </h2>
        </motion.div>

        <div className="spotlight-grid">
          <motion.div
            className="spotlight-cover-col"
            onClick={() => onOpenBook(book)}
            initial={{ opacity: 0, x: -24, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="book-cover-stage">
              <BookCover book={book} />
            </div>
          </motion.div>

          <motion.div
            className="spotlight-meta"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="spotlight-kicker">
              {book.shortTag || `${book.genre} · Finished ${book.finishedDate || '2026'}`}
            </span>
            <p className="spotlight-author">{book.author}</p>
            <h3 className="spotlight-title">{book.title}</h3>
            <p className="spotlight-synopsis">
              {book.summary?.[0]?.slice(0, 260)}
              {(book.summary?.[0]?.length || 0) > 260 ? '…' : ''}
            </p>

            <div className="spotlight-rating-row">
              <Stars rating={book.rating || 5} />
              <div className="spotlight-actions" style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="pill-btn pill-btn--sage"
                  onClick={() => onOpenBook(book)}
                >
                  <BookOpen size={15} />
                  Open Summary
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="spotlight-reviews"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="spotlight-reviews-header">Reader Notes &amp; Reviews</div>
            <div className="spotlight-reviews-grid">
              {reviews.slice(0, 3).map((rev, i) => (
                <div key={i} className="review-card">
                  <div className="review-card-head">
                    <div className="review-avatar">
                      {rev.reader.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="review-name">{rev.reader}</div>
                      <div className="stars-row" style={{ gap: 2 }}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            size={10}
                            fill={n <= rev.rating ? '#D6E7C3' : 'transparent'}
                            color="#D6E7C3"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="review-text">{rev.text}</p>
                </div>
              ))}
            </div>
            <div className="spotlight-reviews-footer">
              <button
                type="button"
                className="pill-btn pill-btn--sage"
                style={{ padding: '5px 18px', fontSize: '0.76rem' }}
                onClick={() => onOpenBook(book, 'notes')}
              >
                More...
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
