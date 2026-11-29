const { Schema, model } = require('mongoose');

const locationSchema = new Schema({
  location_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  country: String,
});

module.exports = model('Location', locationSchema);
