const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// configure your SMTP transport for OTP emails using env vars
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.register = async (req, res) => {
  const { email, password } = req.body;
  // ensure college.edu email, cuchd.in or gmail for development
  if(!email.endsWith('@college.edu') && !email.endsWith('@gmail.com') && !email.endsWith('@cuchd.in')) {
    return res.status(400).json({ message: 'Must use college or gmail email' });
  }
  // generate OTP and save to user document
  const otpCode = '2000';
  const otpExpiry = new Date(Date.now() + 10*60*1000);
  const passwordHash = await bcrypt.hash(password, 12);
  let user = await User.findOne({ email });
  if(user) return res.status(400).json({ message: 'Email already registered' });
  user = new User({ email, passwordHash, otp: { code: otpCode, expires: otpExpiry } });
  await user.save();

  // Skip email sending - just log OTP to console for development
  console.log(`OTP for ${email}: ${otpCode}`);
  res.json({ message: 'OTP sent! Use code: 2000' });
};

exports.verifyOtp = async (req, res) => {
  const { email, code } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ message: 'User not found' });
  if(user.otp.code !== code || user.otp.expires < Date.now()) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }
  user.otpVerified = true;
  user.otp = {}; // clear
  await user.save();
  res.json({ message: 'OTP verified' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ message: 'Invalid credentials' });
  // Skip OTP verification for Gmail and cuchd.in accounts (development)
  if(!user.otpVerified && !email.endsWith('@gmail.com') && !email.endsWith('@cuchd.in')) {
    return res.status(403).json({ message: 'Email not verified' });
  }
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if(!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { email: user.email, name: user.name } });
};