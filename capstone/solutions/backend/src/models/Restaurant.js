const { Schema, model } = require('mongoose');

// A menu item lives INSIDE its restaurant document (an "embedded" sub-document).
const menuItemSchema = new Schema({
  item_id: Number,
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, min: 0 },
  veg: Boolean,
}, { _id: false });

const restaurantSchema = new Schema({
  restaurant_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  location_id: { type: Number, required: true, index: true },   // "reference" to a Location
  city: String,
  locality: String,
  address: String,
  cuisine_ids: [Number],
  cuisines: [String],
  mealtype_ids: { type: [Number], index: true },
  min_price: { type: Number, required: true },                    // cost for two
  rating: { type: Number, min: 0, max: 5 },
  contact: String,
  image: String,
  menu: [menuItemSchema],
}, { timestamps: true });

module.exports = model('Restaurant', restaurantSchema);
