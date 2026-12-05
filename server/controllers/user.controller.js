const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.userId);
    if (name) user.name = name;
    if (email) user.email = email.toLowerCase();
    await user.save();
    res.json({ user: user.toSafe() });
  } catch (e) { next(e); }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.userId).select('+password');
    if (!(await user.comparePassword(currentPassword))) return res.status(400).json({ message: 'Current password incorrect' });
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password changed' });
  } catch (e) { next(e); }
};
