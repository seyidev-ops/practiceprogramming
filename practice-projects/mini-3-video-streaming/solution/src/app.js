const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// The small website (HTML/CSS/JS) that uses our API lives in /public
app.use(express.static(path.join(__dirname, '..', 'public')));
// Thumbnails are ordinary image files
app.use('/thumbnails', express.static(path.join(__dirname, '..', 'media', 'thumbnails')));

app.use('/api/videos', require('./routes/videoRoutes'));

app.use((req, res) => res.status(404).json({ message: 'Not found' }));
app.use((err, req, res, next) => {   // eslint-disable-line no-unused-vars
  console.error(err);
  res.status(err.name === 'CastError' ? 400 : 500).json({ message: err.message });
});

module.exports = app;
