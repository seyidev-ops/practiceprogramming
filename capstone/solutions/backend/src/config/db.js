const mongoose = require('mongoose');

// Connects to MongoDB once when the server starts.
async function connectDB(uri) {
  if (!uri) {
    console.error('❌ MONGO_URI is missing. Copy .env.example to .env and set it.');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    console.error('❌ Could not connect to MongoDB:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
