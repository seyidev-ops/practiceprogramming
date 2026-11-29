// Builds the Express application: middleware -> routes -> error handlers.
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');

const app = express();

// ---- Middleware (runs on every request, top to bottom) ----
app.use(cors({ origin: process.env.CLIENT_URL || true }));  // allow the React app to call us
app.use(express.json());                                     // body parser: turns JSON bodies into req.body
app.use((req, res, next) => {                                // tiny request logger
  console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.originalUrl}`);
  next();
});

// ---- Routes (the "base route" for every API is /api) ----
app.get('/api', (req, res) => res.json({ message: 'Welcome to the FoodieHub API 🍔' }));
app.use('/api/locations', require('./routes/locationRoutes'));
app.use('/api/mealtypes', require('./routes/mealtypeRoutes'));
app.use('/api/cuisines', require('./routes/cuisineRoutes'));
app.use('/api/restaurants', require('./routes/restaurantRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));

// ---- Optional: serve the built React app (used when deploying as ONE service) ----
const clientDist = path.join(__dirname, '..', '..', 'frontend-react', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

// ---- Error handling (must be LAST) ----
const { notFound, errorHandler } = require('./middleware/errorHandler');
app.use(notFound);
app.use(errorHandler);

module.exports = app;
