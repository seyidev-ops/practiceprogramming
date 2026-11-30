require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const app = require('./src/app');

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 3000, () => console.log(`📝 Notes API on http://localhost:${process.env.PORT || 3000}`)))
  .catch((err) => { console.error('MongoDB error:', err.message); process.exit(1); });
