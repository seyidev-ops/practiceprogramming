const { Schema, model } = require('mongoose');

const mealTypeSchema = new Schema({
  mealtype_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  content: String,
  image: String,
});

module.exports = model('MealType', mealTypeSchema);
