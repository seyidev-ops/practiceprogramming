// Puts the sample videos into MongoDB. Run: npm run seed
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const Video = require('./models/Video');

const videos = [
  { title: 'Garden Tips for Beginners', category: 'Lifestyle', filename: 'garden-tips.mp4', thumbnail: 'garden-tips.jpg', duration: 6, views: 1520, description: 'Easy ways to keep your plants happy.' },
  { title: 'Guitar Basics: Your First Chords', category: 'Music', filename: 'guitar-basics.mp4', thumbnail: 'guitar-basics.jpg', duration: 6, views: 3410, description: 'Learn G, C and D in one session.' },
  { title: 'Drum Groove Workout', category: 'Music', filename: 'drum-groove.mp4', thumbnail: 'drum-groove.jpg', duration: 6, views: 980, description: 'A simple rock beat to practise every day.' },
  { title: 'Coding in a Cafe', category: 'Tech', filename: 'coding-in-cafe.mp4', thumbnail: 'coding-in-cafe.jpg', duration: 6, views: 2750, description: 'Lo-fi coding session.' },
  { title: 'Street Food Tour', category: 'Food', filename: 'street-food.mp4', thumbnail: 'street-food.jpg', duration: 6, views: 4100, description: 'Tasting the best snacks in town.' },
  { title: 'Morning Yoga in 6 Seconds', category: 'Lifestyle', filename: 'morning-yoga.mp4', thumbnail: 'morning-yoga.jpg', duration: 6, views: 640, description: 'The shortest yoga class ever.' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Video.deleteMany();
  await Video.insertMany(videos);
  console.log(`✅ Inserted ${videos.length} videos`);
  await mongoose.disconnect();
})().catch((err) => { console.error(err.message); process.exit(1); });
