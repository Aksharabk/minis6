const Score = require('../models/Score');

exports.getDashboardStats = async (req, res) => {
  const username = req.user.username;

  if (!username) {
    return res.status(400).json({ error: 'Username not found in token' });
  }

  try {
    const rows = await Score.find({ username }).sort({ createdAt: -1 });

    const totalQuizzes = rows.length;
    
    let averageScore = 0;
    if (totalQuizzes > 0) {
      const totalPercentage = rows.reduce((acc, row) => {
        return acc + (row.score / row.total) * 100;
      }, 0);
      averageScore = Math.round(totalPercentage / totalQuizzes);
    }

    res.json({
      username,
      totalQuizzes,
      averageScore,
      history: rows.slice(0, 10).map(doc => ({
        id: doc._id,
        username: doc.username,
        subject: doc.subject,
        score: doc.score,
        total: doc.total,
        timestamp: doc.createdAt
      })) // Mapping to keep compatibility with Dashboard UI expecting id and timestamp
    });
  } catch (error) {
    res.status(500).json({ error: 'Database error fetching user stats' });
  }
};
