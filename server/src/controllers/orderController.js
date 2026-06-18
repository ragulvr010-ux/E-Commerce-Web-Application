const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  try {
    const { products, totalAmount } = req.body;
    // check stock and decrement
    for (const item of products) {
      const prod = await Product.findById(item.product);
      if (!prod) return res.status(404).json({ message: `Product ${item.product} not found` });
      if (prod.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${prod.name}` });
      prod.stock -= item.quantity;
      await prod.save();
    }

    const order = await Order.create({ user: req.user._id, products, totalAmount });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

exports.getOrdersForUser = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('products.product');
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user').populate('products.product');
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(order);
  } catch (err) {
    next(err);
  }
};
