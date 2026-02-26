const User = require('../models/User');

exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.updateMembership = async (req, res) => {
  const { userId } = req.params;
  const { active } = req.body;
  await User.findByIdAndUpdate(userId, { membershipActive: active });
  res.json({ message: 'Membership updated' });
};