const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
  res.json(req.user);
};

exports.getUsers = async (req, res, next) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.updateUserRole = async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  user.role = req.body.role || user.role;
  await user.save();
  res.json(user);
};
