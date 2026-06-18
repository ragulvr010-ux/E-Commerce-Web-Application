// Basic cart management using session-like payload per user
const User = require('../models/User');

// For simplicity store cart in user document as `cart` array in this example
exports.getCart = async (req, res, next) => {
  const user = await User.findById(req.user._id).select('cart');
  res.json(user.cart || []);
};

exports.updateCart = async (req, res, next) => {
  const { cart } = req.body; // expect [{ product, quantity }]
  const user = await User.findById(req.user._id);
  user.cart = cart;
  await user.save();
  res.json(user.cart);
};
