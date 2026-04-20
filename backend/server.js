require('dotenv').config();
const express = require('express');
const cors = require('cors');
const flashcardController = require('./controllers/flashcardController');
const leaderboardController = require('./controllers/leaderboardController');
const userController = require('./controllers/userController');

const authController = require('./controllers/authController');
const authMiddleware = require('./middleware/auth');

const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

// User Routes
app.get('/api/user/stats', authMiddleware, userController.getDashboardStats);

// Auth Routes
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// Quiz Routes
app.post('/api/questions', flashcardController.generateQuestions);
app.post('/api/evaluate', flashcardController.evaluateAnswers);

// Leaderboard Routes
app.get('/api/leaderboard', leaderboardController.getLeaderboard);
app.post('/api/leaderboard', authMiddleware, leaderboardController.addScore);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Premium Flashcard API running on port ${PORT}`);
});
