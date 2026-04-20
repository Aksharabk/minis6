import React, { useState } from 'react';
import { User, Lock, Mail, ChevronRight } from 'lucide-react';
import { API_URL } from '../config';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Pass token and username to parent
      onAuthSuccess(data.token, data.username);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-container animate-fade-in" style={{ width: '100%', maxWidth: '450px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-muted">
          {isLogin ? 'Enter your credentials to access your premium flashcards.' : 'Join the rank of elite learners.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {error && (
          <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', borderRadius: '12px', fontSize: '0.9rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        <div style={{ position: 'relative' }}>
          <User size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="input-premium"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: '100%', paddingLeft: '3rem' }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <Lock size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="password"
            className="input-premium"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', paddingLeft: '3rem' }}
          />
        </div>

        <button type="submit" className="btn" disabled={isLoading} style={{ marginTop: '1rem', position: 'relative' }}>
          {isLoading ? <span className="loader" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></span> : (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              {isLogin ? 'Log In' : 'Sign Up'} <ChevronRight size={20} />
            </span>
          )}
        </button>
      </form>

      <div style={{ textAlign: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
        <p className="text-muted" style={{ fontSize: '0.95rem' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            type="button"
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
            style={{ 
              background: 'none', border: 'none', color: 'var(--primary)', 
              fontWeight: 600, cursor: 'pointer', marginLeft: '0.5rem', 
              fontSize: '0.95rem', padding: 0 
            }}
          >
            {isLogin ? 'Sign up here' : 'Log in instead'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
