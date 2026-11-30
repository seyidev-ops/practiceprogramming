const Location = require('../models/Location');
const MealType = require('../models/MealType');
const Cuisine = require('../models/Cuisine');

// GET /api/locations
exports.getLocations = async (req, res) => {
  res.json(await Location.find().sort({ name: 1 }));
};

// GET /api/mealtypes
exports.getMealTypes = async (req, res) => {
  res.json(await MealType.find().sort({ mealtype_id: 1 }));
};

// GET /api/mealtypes/:id
exports.getMealType = async (req, res) => {
  const meal = await MealType.findOne({ mealtype_id: Number(req.params.id) });
  if (!meal) return res.status(404).json({ message: 'Meal type not found' });
  res.json(meal);
};

// GET /api/cuisines
exports.getCuisines = async (req, res) => {
  res.json(await Cuisine.find().sort({ cuisine_id: 1 }));
};
