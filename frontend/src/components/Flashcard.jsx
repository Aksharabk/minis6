import React, { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';

const Flashcard = ({ questionData, currentIndex, total, onAnswer }) => {
  const [timeLeft, setTimeLeft] = useState(15);
  const [flipped, setFlipped] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);

  const [prevQuestionData, setPrevQuestionData] = useState(questionData);

  if (questionData !== prevQuestionData) {
    setPrevQuestionData(questionData);
    setTimeLeft(15);
    setFlipped(false);
    setHasAnswered(false);
  }

  useEffect(() => {
    if (timeLeft > 0 && !hasAnswered && !flipped) {
      const timerId = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft, flipped, hasAnswered]);

  if (timeLeft === 0 && !flipped && !hasAnswered) {
    setFlipped(true);
  }

  const handleFlip = () => {
    if (!flipped) setFlipped(true);
  };

  const submitRating = (knewIt) => {
    setHasAnswered(true);
    onAnswer(knewIt);
  };

  const progressPercentage = (timeLeft / 15) * 100;

  return (
    <div className="animate-slide-up" style={{ width: '100%', maxWidth: '650px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', padding: '0 0.5rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Progress: {currentIndex} / {total}</span>
        <span style={{ 
            fontWeight: 700, 
            color: timeLeft <= 5 ? 'var(--error)' : 'var(--text-light)',
            transition: 'color 0.3s ease'
        }}>
          {timeLeft}s remaining
        </span>
      </div>

      <div className="flashcard-scene" onClick={handleFlip}>
        <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
          <div className="flashcard-face flashcard-front">
            <h3 className="gradient-text">Question</h3>
            <p className="flashcard-content">{questionData.question}</p>
            {!flipped && <p className="flashcard-hint">Tap to reveal the answer early</p>}
          </div>
          <div className="flashcard-face flashcard-back">
            <h3 style={{ color: '#fff', opacity: 0.8 }}>Answer</h3>
            <p className="flashcard-content">{questionData.answer}</p>
          </div>
        </div>
      </div>

      {!flipped && (
        <div className="timer-container">
          <div 
            className={`timer-bar ${timeLeft <= 5 ? 'warning' : ''}`} 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      )}

      {flipped && !hasAnswered && (
        <div className="animate-slide-up" style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <p style={{ fontSize: '1.25rem', fontWeight: 600, textAlign: 'center' }}>Assess your knowledge on this card:</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
             <button className="btn" style={{ background: 'linear-gradient(90deg, var(--error), #dc2626)' }} onClick={(e) => { e.stopPropagation(); submitRating(false); }}>
               <X size={20} /> I Missed It
             </button>
             <button className="btn" style={{ background: 'linear-gradient(90deg, var(--success), #059669)' }} onClick={(e) => { e.stopPropagation(); submitRating(true); }}>
               <Check size={20} /> I Knew It
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Flashcard;
