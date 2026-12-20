import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, CheckCircle2, XCircle, RefreshCw, Trophy } from 'lucide-react';

function buildQuestion(books, seed) {
  const withQuotes = books.filter((b) => b.status === 'read' && b.quotes && b.quotes.length > 0);
  if (withQuotes.length < 4) return null;

  const target = withQuotes[seed % withQuotes.length];
  const quote = target.quotes[0];
  const others = withQuotes.filter((b) => b.id !== target.id);
  const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
  const choices = [target, ...shuffledOthers].sort(() => Math.random() - 0.5);
  return { target, quote, choices };
}

export default function QuoteQuizModal({ books, onCorrectAnswer, onClose }) {
  const [round, setRound] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const question = useMemo(() => buildQuestion(books, round), [books, round]);

  const handleGuess = (choice) => {
    if (selectedId || !question) return;
    setSelectedId(choice.id);
    if (choice.id === question.target.id) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      if (onCorrectAnswer) onCorrectAnswer();
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    setSelectedId(null);
    setRound((r) => r + 1);
  };

  if (!question) return null;

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Bookshelf quote guessing quiz"
    >
      <motion.div
        className="modal-card quiz-card"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal-header" style={{ marginBottom: 14 }}>
          <div>
            <p className="modal-eyebrow">
              <HelpCircle size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              Bookshelf Mini-Game
            </p>
            <h2 className="modal-title">Which Book Said It?</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close quiz">
            <X size={18} />
          </button>
        </div>

        <div className="quiz-score-strip">
          <span><Trophy size={13} /> Score: <strong>{score}</strong></span>
          <span>Streak: <strong>{streak}🔥</strong></span>
          <span>Round {round + 1}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={round}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <blockquote className="quiz-quote-box">“{question.quote}”</blockquote>

            <div className="quiz-choices-grid">
              {question.choices.map((ch) => {
                const isSelected = selectedId === ch.id;
                const isCorrect = ch.id === question.target.id;
                let stateClass = '';
                if (selectedId) {
                  if (isCorrect) stateClass = 'correct';
                  else if (isSelected) stateClass = 'wrong';
                }
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`quiz-choice-btn ${stateClass}`}
                    onClick={() => handleGuess(ch)}
                    disabled={Boolean(selectedId)}
                  >
                    <div className="quiz-choice-text">
                      <strong>{ch.title}</strong>
                      <span>{ch.author}</span>
                    </div>
                    {selectedId && isCorrect && <CheckCircle2 size={16} />}
                    {selectedId && isSelected && !isCorrect && <XCircle size={16} />}
                  </button>
                );
              })}
            </div>

            {selectedId && (
              <div className="quiz-feedback-row">
                <p>
                  {selectedId === question.target.id
                    ? `Spot on! That line is from “${question.target.title}”.`
                    : `Good guess! It’s actually from “${question.target.title}” by ${question.target.author}.`}
                </p>
                <button type="button" className="pill-btn pill-btn--sage" onClick={handleNext}>
                  <RefreshCw size={14} />
                  Next Quote
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
