const { Schema, model } = require('mongoose');

const videoSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: String,
  category: { type: String, default: 'General' },
  filename: { type: String, required: true },    // the .mp4 file inside media/videos
  thumbnail: String,                             // the .jpg file inside media/thumbnails
  duration: Number,                              // seconds
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = model('Video', videoSchema);
