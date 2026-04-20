import React, { useState } from 'react';
import SubjectInput from './components/SubjectInput';
import Flashcard from './components/Flashcard';
import Results from './components/Results';
import Leaderboard from './components/Leaderboard';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { BookOpen, LogOut } from 'lucide-react';
import { API_URL } from './config';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [sessionUsername, setSessionUsername] = useState(localStorage.getItem('username') || null);
  const [gameState, setGameState] = useState(token ? 'dashboard' : 'auth'); // auth, dashboard, input, loader, quiz, results, leaderboard
  const [subject, setSubject] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [resultsData, setResultsData] = useState(null);

  const handleStart = async (topic) => {
    setSubject(topic);
    setGameState('loader');
    try {
      const response = await fetch(`${API_URL}/api/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: topic })
      });
      if (!response.ok) {
        throw new Error('Failed to generate flashcards');
      }
      const data = await response.json();
      setQuestions(data.questions);
      setSubject(data.subject); // Use formatted subject from backend
      setCurrentQuestionIndex(0);
      setScore(0);
      setGameState('quiz');
    } catch (error) {
      console.error('Error fetched precisely:', error);
      setGameState('input'); // Revert on failure
    }
  };

  const handleAnswer = (isCorrect) => {
    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz(newScore, questions.length);
    }
  };

  const finishQuiz = async (finalScore, total) => {
    setGameState('loader');
    try {
      const response = await fetch(`${API_URL}/api/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: finalScore, total })
      });
      const data = await response.json();
      setResultsData(data);
      setGameState('results');
    } catch (error) {
      console.error('Error evaluating final outcomes:', error);
      setGameState('input');
    }
  };

  const handleAuthSuccess = (newToken, newUsername) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('username', newUsername);
    setToken(newToken);
    setSessionUsername(newUsername);
    setGameState('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken(null);
    setSessionUsername(null);
    setGameState('auth');
  };

  return (
    <div className="app-container">
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.75rem', borderRadius: '16px' }}>
              <BookOpen size={32} color="#60a5fa" />
          </div>
          <div>
              <h1 className="gradient-text" style={{ marginBottom: 0 }}>Lumina</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>Premium Flashcards</p>
          </div>
        </div>
        {token && (
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <LogOut size={16} /> Logout
          </button>
        )}
      </header>

      {gameState === 'auth' && <Auth onAuthSuccess={handleAuthSuccess} />}

      {gameState === 'dashboard' && (
        <Dashboard 
          token={token} 
          username={sessionUsername} 
          onStartQuiz={() => setGameState('input')} 
        />
      )}

      {gameState === 'input' && <SubjectInput onStart={handleStart} onViewLeaderboard={() => setGameState('leaderboard')} />}
      
      {gameState === 'loader' && (
        <div className="glass-container animate-slide-up" style={{ textAlign: 'center', padding: '5rem', width: '100%', maxWidth: '600px' }}>
          <span className="loader"></span>
          <h2 style={{ marginTop: '2.5rem' }}>Harnessing Knowledge...</h2>
          <p className="text-muted">Preparing personalized, high-quality questions for you.</p>
        </div>
      )}

      {gameState === 'quiz' && (
        <Flashcard 
          questionData={questions[currentQuestionIndex]} 
          currentIndex={currentQuestionIndex + 1}
          total={questions.length}
          onAnswer={handleAnswer} 
        />
      )}

      {gameState === 'results' && (
        <Results 
          resultsData={resultsData} 
          subject={subject}
          token={token}
          username={sessionUsername}
          onRestart={() => setGameState('dashboard')} 
          onViewLeaderboard={() => setGameState('leaderboard')}
        />
      )}

      {gameState === 'leaderboard' && (
        <Leaderboard onBack={() => setGameState('dashboard')} />
      )}
    </div>
  );
}

export default App;
