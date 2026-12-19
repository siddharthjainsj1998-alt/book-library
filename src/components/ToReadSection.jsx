import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookmarkPlus, CheckCircle2, Plus, BookOpen, Trash2 } from 'lucide-react';
import BookCover from './BookCover';

export default function ToReadSection({
  books,
  onOpenBook,
  onMarkAsRead,
  onDeleteBook,
  onOpenAddModal
}) {
  return (
    <section className="toread-section" id="to-read-shelf">
      <svg
        className="toread-wave-top"
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0 L1440 0 L1440 20 C1120 58, 420 -8, 0 38 Z"
          fill="#F2EDE6"
        />
      </svg>

      <div className="container">
        <div className="toread-header">
          <div className="shelf-title-group">
            <span className="shelf-eyebrow">Future Library · Reading Queue</span>
            <h2 className="shelf-title">Books to Read Next</h2>
            <p className="shelf-subtitle">
              Add stories waiting on your wishlist. Once finished, mark one as read to move it smoothly onto your main showcase.
            </p>
          </div>

          <button
            type="button"
            className="pill-btn pill-btn--sage"
            onClick={() => onOpenAddModal('to-read')}
          >
            <Plus size={16} />
            Add Future Book
          </button>
        </div>

        {books.length === 0 ? (
          <div className="empty-shelf-state">
            <h3>Your future shelf is peacefully open</h3>
            <p>Add a title you are excited to dive into next.</p>
            <button
              type="button"
              className="pill-btn pill-btn--sage"
              onClick={() => onOpenAddModal('to-read')}
            >
              <BookmarkPlus size={15} />
              Add First Future Book
            </button>
          </div>
        ) : (
          <div className="toread-grid">
            <AnimatePresence mode="popLayout">
              {books.map((book, idx) => (
                <motion.article
                  key={book.id}
                  layout
                  className="toread-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.9, y: -14 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.3),
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  <div
                    className="toread-cover-mini"
                    onClick={() => onOpenBook(book)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenBook(book);
                      }
                    }}
                    aria-label={`Preview ${book.title}`}
                  >
                    <div className="book-cover-stage">
                      <BookCover book={book} mini />
                    </div>
                  </div>

                  <div className="toread-info">
                    <div className="toread-badges">
                      <span
                        className={`priority-chip ${
                          book.priority === 'High' ? 'priority-chip--high' : ''
                        }`}
                      >
                        {book.priority || 'Planned'} Priority
                      </span>
                      <span className="book-meta-genre">{book.genre}</span>
                    </div>

                    <h3
                      className="toread-title"
                      onClick={() => onOpenBook(book)}
                    >
                      {book.title}
                    </h3>
                    <p className="toread-author">
                      {book.author} · {book.pages || 300} pp.
                    </p>
                    <p className="toread-note">
                      {book.notes || book.summary?.[0] || 'Saved for a quiet upcoming weekend.'}
                    </p>

                    <div className="toread-actions">
                      <button
                        type="button"
                        className="toread-mark-btn"
                        onClick={() => onMarkAsRead(book.id)}
                      >
                        <CheckCircle2 size={13} />
                        Mark as Read
                      </button>
                      <button
                        type="button"
                        className="toread-open-btn"
                        onClick={() => onOpenBook(book)}
                      >
                        <BookOpen size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                        Open
                      </button>
                      <button
                        type="button"
                        className="toread-remove-btn"
                        onClick={() => onDeleteBook(book.id)}
                        title={`Remove ${book.title} from Future List`}
                        aria-label={`Remove ${book.title}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
