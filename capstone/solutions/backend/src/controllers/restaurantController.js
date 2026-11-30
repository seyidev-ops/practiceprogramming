const Restaurant = require('../models/Restaurant');

// GET /api/restaurants?location=3&q=pav
// List restaurants, optionally by city and/or a search word (used by the search box).
exports.getRestaurants = async (req, res) => {
  const query = {};
  if (req.query.location) query.location_id = Number(req.query.location);
  if (req.query.q) query.name = { $regex: req.query.q, $options: 'i' };   // case-insensitive "contains"
  const restaurants = await Restaurant.find(query).select('-menu').limit(20);
  res.json(restaurants);
};

// GET /api/restaurants/filter?mealtype=1&location=3&cuisine=1,2&lcost=10&hcost=20&sort=1&page=1
// The filter page sends everything the user picked as query-string parameters.
exports.filterRestaurants = async (req, res) => {
  const { mealtype, location, cuisine, lcost, hcost } = req.query;
  const sort = Number(req.query.sort) === -1 ? -1 : 1;
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(20, Number(req.query.limit) || 2);

  // Build the MongoDB query object step by step
  const query = {};
  if (mealtype) query.mealtype_ids = Number(mealtype);
  if (location) query.location_id = Number(location);
  if (cuisine) query.cuisine_ids = { $in: String(cuisine).split(',').map(Number) };
  if (lcost || hcost) query.min_price = { $gte: Number(lcost) || 0, $lte: Number(hcost) || 1e9 };

  const [restaurants, total] = await Promise.all([
    Restaurant.find(query).select('-menu').sort({ min_price: sort }).skip((page - 1) * limit).limit(limit),
    Restaurant.countDocuments(query),
  ]);

  res.json({ restaurants, page, totalPages: Math.max(1, Math.ceil(total / limit)), total });
};

// GET /api/restaurants/:id
exports.getRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findOne({ restaurant_id: Number(req.params.id) }).select('-menu');
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant);
};

// GET /api/restaurants/:id/menu
exports.getMenu = async (req, res) => {
  const restaurant = await Restaurant.findOne({ restaurant_id: Number(req.params.id) }).select('name menu');
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant.menu);
};
