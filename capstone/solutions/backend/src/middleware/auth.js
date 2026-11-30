const jwt = require('jsonwebtoken');

// Checks the "Authorization: Bearer <token>" header.
// If the token is valid, the logged-in user's id is put on req.user.
function protect(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please log in first' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Your session has expired, please log in again' });
  }
}

module.exports = { protect };
