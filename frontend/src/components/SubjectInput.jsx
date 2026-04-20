import React, { useState } from 'react';
import { Zap, Trophy } from 'lucide-react';

const SubjectInput = ({ onStart, onViewLeaderboard }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onStart(topic.trim());
    }
  };

  return (
    <div className="glass-container animate-slide-up" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
      <h2>Master Any Subject</h2>
      <p className="text-muted" style={{ marginBottom: '2.5rem', lineHeight: 1.6 }}>
        Input a field of study below, and our advanced dynamic engine will generate premium interactive flashcards. You will have 15 seconds per card to test your proficiency.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <input 
          type="text" 
          className="input-premium" 
          placeholder="e.g., Quantum Physics, Renaissance Art, Microeconomics..." 
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          autoFocus
          required
        />
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
          <button type="submit" className="btn animate-pulse-btn" disabled={!topic.trim()}>
            <Zap size={20} /> Generate Flashcards
          </button>
          <button type="button" className="btn btn-secondary" onClick={onViewLeaderboard}>
            <Trophy size={20} /> View Leaderboard
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubjectInput;
