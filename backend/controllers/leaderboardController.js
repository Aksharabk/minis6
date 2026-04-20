const Score = require('../models/Score');

exports.getLeaderboard = async (req, res) => {
  try {
    // Get top 10 scores sorted by score descending, then by most recent
    const scores = await Score.find()
      .sort({ score: -1, createdAt: -1 })
      .limit(10);
      
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: 'Database error fetching leaderboard' });
  }
};

exports.addScore = async (req, res) => {
  const { subject, score, total } = req.body;
  const username = req.user ? req.user.username : null;
  
  if (!username || !subject || score === undefined || !total) {
    return res.status(400).json({ error: 'Missing required fields: username, subject, score, total' });
  }

  try {
    const newScore = await Score.create({
      username,
      subject,
      score,
      total
    });

    res.status(201).json(newScore);
  } catch (err) {
    res.status(500).json({ error: 'Database error inserting score' });
  }
};
