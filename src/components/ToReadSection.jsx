import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookmarkPlus,
  CheckCircle2,
  Plus,
  BookOpen,
  Trash2,
  GripVertical,
  Play
} from 'lucide-react';
import BookCover from './BookCover';

export default function ToReadSection({
  books,
  onOpenBook,
  onMarkAsRead,
  onStartReading,
  onDeleteBook,
  onReorderBooks,
  onOpenAddModal
}) {
  const [draggedId, setDraggedId] = useState(null);
  const [overId, setOverId] = useState(null);

  const handleDrop = (targetId) => {
    if (draggedId && targetId && draggedId !== targetId && onReorderBooks) {
      onReorderBooks(draggedId, targetId);
    }
    setDraggedId(null);
    setOverId(null);
  };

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
            <span className="shelf-eyebrow">Future Library · Drag to Reorder Queue</span>
            <h2 className="shelf-title">Books to Read Next</h2>
            <p className="shelf-subtitle">
              Drag cards to prioritize your queue, click <strong>Start Reading</strong> to move one to the bookmark slider, or mark finished anytime.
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
                  draggable
                  onDragStart={() => setDraggedId(book.id)}
                  onDragEnd={() => { setDraggedId(null); setOverId(null); }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (overId !== book.id) setOverId(book.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleDrop(book.id);
                  }}
                  className={`toread-card ${draggedId === book.id ? 'dragging' : ''} ${overId === book.id && draggedId !== book.id ? 'drag-over' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.9, y: -14 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.04, 0.25),
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  <span className="toread-drag-handle" title="Drag to reorder" aria-hidden="true">
                    <GripVertical size={14} />
                  </span>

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
                        #{idx + 1} · {book.priority || 'Planned'}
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
                      {onStartReading && (
                        <button
                          type="button"
                          className="toread-start-btn"
                          onClick={() => onStartReading(book.id)}
                          title="Move to Currently Reading"
                        >
                          <Play size={11} fill="currentColor" />
                          Start
                        </button>
                      )}
                      <button
                        type="button"
                        className="toread-mark-btn"
                        onClick={() => onMarkAsRead(book.id)}
                      >
                        <CheckCircle2 size={13} />
                        Done
                      </button>
                      <button
                        type="button"
                        className="toread-open-btn"
                        onClick={() => onOpenBook(book)}
                      >
                        <BookOpen size={12} style={{ verticalAlign: '-1px', marginRight: 3 }} />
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
