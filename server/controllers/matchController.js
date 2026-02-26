const Match = require('../models/Match');
const Message = require('../models/Message');

exports.getMatches = async (req, res) => {
  const matches = await Match.find({
    $or: [{ user1: req.user._id }, { user2: req.user._id }]
  }).populate('user1 user2');

  // Attach resolved nickname for the "other" user per match
  const enriched = matches.map(m => {
    const obj = m.toObject();
    const isUser1 = m.user1._id.toString() === req.user._id.toString();
    // The nickname I set for the other person
    obj.otherNickname = isUser1 ? (m.nicknameByUser1 || '') : (m.nicknameByUser2 || '');
    return obj;
  });

  res.json({ currentUserId: req.user._id, matches: enriched });
};

exports.getMessages = async (req, res) => {
  const { matchId } = req.params;
  const match = await Match.findById(matchId);
  if(!match) return res.status(404).json({ message: 'Match not found' });
  const messages = await Message.find({ match: matchId }).sort('createdAt');
  res.json(messages);
};

exports.sendMessage = async (req, res) => {
  const { matchId } = req.params;
  const { text } = req.body;
  const match = await Match.findById(matchId).populate('user1 user2');
  if(!match) return res.status(404).json({ message: 'Match not found' });
  const sender = req.user._id;
  const message = await Message.create({ match: match._id, sender, text });

  // Auto-reply from the other user
  const otherUser = match.user1._id.toString() === req.user._id.toString() ? match.user2 : match.user1;
  const autoReply = await Message.create({
    match: match._id,
    sender: otherUser._id,
    text: 'I am Busy can we talk sometime later',
    createdAt: new Date(Date.now() + 1500),
  });

  res.json({ sent: message, reply: autoReply });
};

exports.setNickname = async (req, res) => {
  const { matchId } = req.params;
  const { nickname } = req.body;
  const match = await Match.findById(matchId);
  if (!match) return res.status(404).json({ message: 'Match not found' });

  // Determine which side the current user is on
  if (match.user1.toString() === req.user._id.toString()) {
    match.nicknameByUser1 = nickname || '';
  } else if (match.user2.toString() === req.user._id.toString()) {
    match.nicknameByUser2 = nickname || '';
  } else {
    return res.status(403).json({ message: 'Not your match' });
  }
  await match.save();
  res.json({ message: 'Nickname updated', nickname: nickname || '' });
};