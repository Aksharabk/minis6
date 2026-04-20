const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'premium_flashcard_secret_key_123';

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  if (!authHeader) {
    return res.status(403).json({ error: 'A token is required for authentication' });
  }

  const token = authHeader.split(' ')[1]; // Bearer <token>
  
  if (!token) {
    return res.status(403).json({ error: 'A token is required for authentication' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // add user to request payload
  } catch (err) {
    return res.status(401).json({ error: 'Invalid Token' });
  }
  
  return next();
};

module.exports = verifyToken;
