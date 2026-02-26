const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: { type: String },
  bio: { type: String },
  photos: [String],
  college: { type: String },
  otpVerified: { type: Boolean, default: false },
  membershipActive: { type: Boolean, default: false },
  balance: { type: Number, default: 0 },
  // store OTP code and expiry for verification
  otp: {
    code: String,
    expires: Date,
  },
  // additional fields like swipe preferences etc.
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
