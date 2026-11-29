// 404 for any route we did not define
function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Express 5 sends errors thrown inside async controllers here automatically.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  if (err.name === 'ValidationError') status = 400;   // Mongoose validation failed
  if (err.name === 'CastError') status = 400;         // e.g. invalid ObjectId
  if (err.code === 11000) status = 409;               // duplicate key (email already used)
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.code === 11000 ? 'Already exists' : err.message });
}

module.exports = { notFound, errorHandler };
