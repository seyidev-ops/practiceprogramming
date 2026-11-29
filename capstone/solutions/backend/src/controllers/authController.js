const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const makeToken = (user) =>
  jwt.sign({ id: user._id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email });

// POST /api/auth/signup   body: { name, email, password }
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: 'Name, email and a password of at least 6 characters are required' });
  }
  const hashed = await bcrypt.hash(password, 10);          // never store plain passwords!
  const user = await User.create({ name, email, password: hashed });
  res.status(201).json({ user: publicUser(user), token: makeToken(user) });
};

// POST /api/auth/login    body: { email, password }
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: 'Wrong email or password' });
  }
  res.json({ user: publicUser(user), token: makeToken(user) });
};

// GET /api/auth/me   (needs a token)
exports.me = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(publicUser(user));
};
