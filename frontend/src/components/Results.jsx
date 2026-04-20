import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Trophy, Star, ChevronRight } from 'lucide-react';
import { API_URL } from '../config';

const Results = ({ resultsData, subject, token, username, onRestart, onViewLeaderboard }) => {
  const [submitted, setSubmitted] = useState(false);

  const isPerfect = resultsData.score === resultsData.total;
  const percentage = Math.round((resultsData.score / resultsData.total) * 100);

  useEffect(() => {
    if (isPerfect || percentage >= 80) {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#3b82f6', '#ec4899', '#8b5cf6']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#3b82f6', '#ec4899', '#8b5cf6']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      // Short delay for the slide-up animation to finish
      setTimeout(frame, 300);
    }
  }, [isPerfect, percentage]);

  const submitScore = async (e) => {
    if (e) e.preventDefault();
    if (!token || submitted) return;

    try {
      await fetch(`${API_URL}/api/leaderboard`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          subject,
          score: resultsData.score,
          total: resultsData.total
        })
      });
      setSubmitted(true);
      onViewLeaderboard();
    } catch (err) {
      console.error('Failed to submit score:', err);
    }
  };

  return (
    <div className="glass-container animate-slide-up" style={{ width: '100%', maxWidth: '700px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 className="gradient-text" style={{ fontSize: '2.5rem' }}>
          {isPerfect ? 'Flawless Victory!' : 'Evaluation Complete'}
        </h2>
        <div style={{ 
          fontSize: '4.5rem', 
          fontWeight: 900, 
          margin: '1.5rem 0',
          color: percentage >= 80 ? 'var(--success)' : (percentage >= 50 ? '#fbbf24' : 'var(--error)'),
          textShadow: `0 0 30px ${percentage >= 80 ? 'rgba(16, 185, 129, 0.4)' : (percentage >= 50 ? 'rgba(251, 191, 36, 0.4)' : 'rgba(239, 68, 68, 0.4)')}`
        }}>
          {percentage}%
        </div>
        <p className="text-muted" style={{ fontSize: '1.2rem' }}>
          You correctly answered {resultsData.score} out of {resultsData.total} potential milestones.
        </p>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Star size={24} color="#f59e0b" fill="#f59e0b" /> Expert AI Evaluation
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {resultsData.suggestions.map((sug, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <ChevronRight color="var(--primary)" size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <span style={{ lineHeight: 1.6, fontSize: '1.05rem' }}>{sug}</span>
            </li>
          ))}
        </ul>
      </div>

      {(!submitted && token) && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
          <p style={{ color: 'var(--text-muted)' }}>Posting as <strong style={{ color: 'var(--text)' }}>{username}</strong></p>
          <button onClick={submitScore} className="btn" style={{ whiteSpace: 'nowrap' }}>
            Post Score to Leaderboard
          </button>
        </div>
      )}
      {(!token) && (
        <div style={{ textAlign: 'center', marginBottom: '2.5rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
          <p className="text-muted">Log in to save your score to the leaderboard.</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" onClick={onRestart}>
          <RotateCcw size={20} /> Master Another Subject
        </button>
        <button className="btn btn-secondary" onClick={onViewLeaderboard}>
          <Trophy size={20} /> View Global Rankings
        </button>
      </div>
    </div>
  );
};

export default Results;
