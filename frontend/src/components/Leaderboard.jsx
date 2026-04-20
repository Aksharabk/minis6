import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trophy, Medal } from 'lucide-react';
import { API_URL } from '../config';

const Leaderboard = ({ onBack }) => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch(`${API_URL}/api/leaderboard`);
        const data = await res.json();
        setLeaders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="glass-container animate-slide-up" style={{ width: '100%', maxWidth: '800px', padding: '3rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Trophy size={36} color="#f59e0b" fill="rgba(245, 158, 11, 0.2)" />
          <h2 style={{ margin: 0 }} className="gradient-text">Hall of Fame</h2>
        </div>
        <button className="btn btn-secondary" onClick={onBack} style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <span className="loader"></span>
        </div>
      ) : leaders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <Medal size={64} opacity={0.2} style={{ marginBottom: '1.5rem' }} />
          <p style={{ fontSize: '1.2rem' }}>The leaderboard remains unclaimed. Will you be the first apex scholar?</p>
        </div>
      ) : (
        <div className="leaderboard-table animate-slide-up">
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 100px', gap: '1rem', padding: '0 1rem 0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, borderBottom: '2px solid var(--glass-border)', marginBottom: '1rem' }}>
            <div style={{ textAlign: 'center' }}>Rank</div>
            <div>Scholar</div>
            <div>Subject Mastery</div>
            <div style={{ textAlign: 'center' }}>Score</div>
          </div>
          
          {leaders.map((entry, idx) => (
            <div key={entry.id} className="leaderboard-row" style={{ animation: `slideUp 0.5s ease-out forwards`, opacity: 0, animationDelay: `${idx * 0.08}s` }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className={`rank-badge ${idx < 3 ? `rank-${idx + 1}` : ''}`}>
                    {idx < 3 ? '#' + (idx + 1) : idx + 1}
                  </div>
              </div>
              <div style={{ fontWeight: 600, fontSize: '1.1rem', color: '#fff' }}>{entry.username}</div>
              <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{entry.subject}</div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className="badge-score">
                    {entry.score} / {entry.total}
                  </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
