import React, { useEffect, useState } from 'react';
import { BookOpen, Trophy, Target, Clock, ArrowRight } from 'lucide-react';
import { API_URL } from '../config';

const Dashboard = ({ token, username, onStartQuiz }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${API_URL}/api/user/stats`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard stats');
        }
        
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchStats();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="glass-container animate-fade-in" style={{ textAlign: 'center', padding: '4rem', maxWidth: '800px', margin: '0 auto' }}>
        <span className="loader"></span>
        <h3 style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>Loading your statistics...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-container" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: 'var(--error)' }}>{error}</p>
        <button onClick={onStartQuiz} className="btn" style={{ marginTop: '1rem' }}>Proceed to Quizzes</button>
      </div>
    );
  }

  return (
    <div className="animate-slide-up" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header Section */}
      <div className="glass-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem' }}>
        <div>
          <h2 className="gradient-text" style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>
            Welcome back, {username}!
          </h2>
          <p className="text-muted" style={{ fontSize: '1.1rem' }}>Ready to master another subject?</p>
        </div>
        <button onClick={onStartQuiz} className="btn animate-pulse-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', padding: '1rem 1.5rem' }}>
          Start New Quiz <ArrowRight size={20} />
        </button>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        
        <div className="glass-container" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '16px', color: '#60a5fa' }}>
            <BookOpen size={32} />
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Quizzes</p>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{stats?.totalQuizzes || 0}</h3>
          </div>
        </div>

        <div className="glass-container" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '16px', color: '#34d399' }}>
            <Target size={32} />
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Average Score</p>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{stats?.averageScore || 0}%</h3>
          </div>
        </div>

      </div>

      {/* History Section */}
      <div className="glass-container" style={{ padding: '2rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.4rem' }}>
          <Clock size={24} color="var(--primary)" /> Recent Activity
        </h3>
        
        {stats?.history && stats.history.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.history.map((item, index) => (
              <div key={item.id} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '1.25rem', background: 'rgba(255,255,255,0.03)', 
                borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)',
                animationDelay: `${index * 0.1}s`
              }} className="animate-slide-up">
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.subject}</h4>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                    {new Date(item.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Trophy size={18} color={item.score === item.total ? '#fbbf24' : 'var(--text-muted)'} />
                  <span style={{ fontSize: '1.2rem', fontWeight: 600, color: item.score === item.total ? '#fbbf24' : 'var(--text)' }}>
                    {item.score} / {item.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
            <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>You haven't taken any quizzes yet.</p>
            <button onClick={onStartQuiz} className="btn btn-secondary">Take your first quiz</button>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
