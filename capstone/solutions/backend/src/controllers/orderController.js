const jwt = require('jsonwebtoken');
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');

// POST /api/orders   body: { restaurant_id, items: [{item_id, quantity}], customer: {name, phone, address} }
// IMPORTANT: prices are looked up on the SERVER. Never trust prices sent by the browser.
exports.createOrder = async (req, res) => {
  const { restaurant_id, items = [], customer } = req.body;
  const restaurant = await Restaurant.findOne({ restaurant_id: Number(restaurant_id) });
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

  const lines = items
    .map(({ item_id, quantity }) => {
      const menuItem = restaurant.menu.find((m) => m.item_id === Number(item_id));
      return menuItem && quantity > 0
        ? { item_id: menuItem.item_id, name: menuItem.name, price: menuItem.price, quantity: Number(quantity) }
        : null;
    })
    .filter(Boolean);
  if (!lines.length) return res.status(400).json({ message: 'Your cart is empty' });

  // If the user sent a valid token, link the order to them (guests can still order)
  let userId;
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    try { userId = jwt.verify(header.slice(7), process.env.JWT_SECRET).id; } catch { /* guest */ }
  }

  const order = await Order.create({
    user: userId,
    restaurant_id: restaurant.restaurant_id,
    restaurant_name: restaurant.name,
    items: lines,
    total: lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    customer,
  });
  res.status(201).json(order);
};

// GET /api/orders/mine   (needs a token)
exports.myOrders = async (req, res) => {
  res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 }));
};

// GET /api/orders/:id
exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};
