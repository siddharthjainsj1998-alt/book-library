import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, CheckCircle2, BookOpen, Timer, Play, Pause, RotateCcw } from 'lucide-react';
import BookCover from './BookCover';

const DEFAULT_SECONDS = 25 * 60;

/**
 * Tactile Currently Reading tracker with a silk-ribbon page progress slider
 * AND a quiet built-in 25-minute Pomodoro Reading Session Timer!
 */
export default function CurrentlyReadingBar({
  book,
  minutesLogged = 0,
  onLogMinutes,
  onUpdatePage,
  onOpenBook,
  onFinishBook
}) {
  const [timerOpen, setTimerOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (onLogMinutes) onLogMinutes(25);
          return DEFAULT_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, onLogMinutes]);

  if (!book) return null;

  const total = Math.max(1, Number(book.pages) || 300);
  const current = Math.min(total, Math.max(0, Number(book.currentPage) || 0));
  const pct = Math.round((current / total) * 100);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <motion.div
      className="reading-now-banner"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className="reading-now-cover"
        onClick={() => onOpenBook(book)}
        aria-label={`Open ${book.title}`}
      >
        <div className="book-cover-stage">
          <BookCover book={book} mini />
        </div>
      </button>

      <div className="reading-now-body">
        <div className="reading-now-head">
          <span className="reading-now-badge">
            <Bookmark size={11} fill="currentColor" />
            Currently Reading
          </span>
          <span className="reading-now-pct">
            Page <strong>{current}</strong> of {total} · <strong>{pct}%</strong>
            {minutesLogged > 0 && ` · ${minutesLogged} mins logged`}
          </span>
        </div>

        <h3 className="reading-now-title">{book.title}</h3>
        <p className="reading-now-author">by {book.author}</p>

        <div className="ribbon-slider-wrap">
          <input
            type="range"
            min="0"
            max={total}
            value={current}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val >= total) onFinishBook(book.id);
              else onUpdatePage(book.id, val);
            }}
            className="ribbon-slider"
            style={{ '--progress': `${pct}%` }}
            aria-label={`Reading progress for ${book.title}`}
          />
        </div>

        <div className="reading-now-actions">
          <button
            type="button"
            className="pill-btn pill-btn--cream"
            style={{ padding: '6px 13px', fontSize: '0.76rem' }}
            onClick={() => onOpenBook(book)}
          >
            <BookOpen size={13} />
            Open Summary
          </button>
          <button
            type="button"
            className={`pill-btn ${timerOpen ? 'pill-btn--dark' : 'pill-btn--cream'}`}
            style={{ padding: '6px 13px', fontSize: '0.76rem' }}
            onClick={() => setTimerOpen((o) => !o)}
          >
            <Timer size={13} />
            {running ? `${mm}:${ss}` : 'Focus Timer'}
          </button>
          <button
            type="button"
            className="pill-btn pill-btn--sage"
            style={{ padding: '6px 14px', fontSize: '0.76rem' }}
            onClick={() => onFinishBook(book.id)}
          >
            <CheckCircle2 size={13} />
            Mark Finished
          </button>
        </div>

        {timerOpen && (
          <div className="focus-timer-strip">
            <span className="focus-timer-clock">{mm}:{ss}</span>
            <button
              type="button"
              className="timer-ctl-btn"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? 'Pause reading timer' : 'Start reading timer'}
            >
              {running ? <Pause size={13} /> : <Play size={13} />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button
              type="button"
              className="timer-ctl-btn timer-ctl-btn--ghost"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(DEFAULT_SECONDS);
              }}
              aria-label="Reset timer"
            >
              <RotateCcw size={13} />
              Reset
            </button>
            <span className="focus-timer-note">25-min cozy session · auto-logs minutes</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
