// This middleware checks if a request has a valid token
// Like a bouncer checking your wristband at the door

const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'mysecretkey123';

module.exports = (req, res, next) => {
  // Token comes in the header: "Authorization: Bearer <token>"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: ' Access denied. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();             // Allow the request to continue
  } catch (err) {
    res.status(403).json({ error: ' Invalid or expired token. Please log in again.' });
  }
};