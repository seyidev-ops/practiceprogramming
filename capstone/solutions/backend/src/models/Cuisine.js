const { Schema, model } = require('mongoose');

const cuisineSchema = new Schema({
  cuisine_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
});

module.exports = model('Cuisine', cuisineSchema);
