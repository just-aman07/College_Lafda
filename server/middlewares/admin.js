module.exports = function(req, res, next) {
  // simple placeholder: assume user has isAdmin flag
  if(req.user && req.user.isAdmin) {
    return next();
  }
  return res.status(403).json({ message: 'Admin access required' });
};