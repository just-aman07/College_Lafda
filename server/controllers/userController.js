const User = require('../models/User');
const Match = require('../models/Match');

exports.getProfile = async (req, res) => {
  res.json(req.user);
};

exports.updateProfile = async (req, res) => {
  // allow updating name, bio, photos, etc.
  const { name, bio, photos, college } = req.body;
  Object.assign(req.user, { name, bio, photos, college });
  await req.user.save();
  res.json(req.user);
};

exports.topUp = async (req, res) => {
  try {
    const { amount } = req.body;
    const num = Number(amount);
    if (!num || num <= 0 || num > 50000) {
      return res.status(400).json({ message: 'Enter a valid amount (1 - 50000)' });
    }
    req.user.balance = (req.user.balance || 0) + num;
    await req.user.save();
    res.json({ balance: req.user.balance, message: 'Top-up successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Top-up failed' });
  }
};

exports.swipeUser = async (req, res) => {
  const { targetId, direction } = req.body; // direction: 'left' or 'right'
  // simplistic match logic: if both users swipe right on each other
  if(direction === 'right') {
    // check if target already liked current user
    const existing = await Match.findOne({
      $or: [
        { user1: req.user._id, user2: targetId },
        { user1: targetId, user2: req.user._id }
      ]
    });
    if(!existing) {
      // no match yet; create a record only when mutual
      // For demo, we'll assume if target already swiped right we are notified elsewhere
    }
  }
  res.json({ message: 'Swipe recorded' });
};