// Fills MongoDB with the sample data.   Run:  npm run seed
// It is safe to run many times: it deletes the old data first.
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const data = require('./foodiehub-data.json');
const Location = require('../models/Location');
const MealType = require('../models/MealType');
const Cuisine = require('../models/Cuisine');
const Restaurant = require('../models/Restaurant');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Clearing old data...');
  await Promise.all([Location.deleteMany(), MealType.deleteMany(), Cuisine.deleteMany(), Restaurant.deleteMany()]);

  // insertMany = a "bulk insert": many documents in one trip to the database
  await Location.insertMany(data.locations);
  await MealType.insertMany(data.mealtypes);
  await Cuisine.insertMany(data.cuisines);
  await Restaurant.insertMany(data.restaurants);

  console.log(`✅ Inserted ${data.locations.length} locations, ${data.mealtypes.length} meal types, ` +
    `${data.cuisines.length} cuisines and ${data.restaurants.length} restaurants.`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error('❌ Seeding failed:', err.message); process.exit(1); });
