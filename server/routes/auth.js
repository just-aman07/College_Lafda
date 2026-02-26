const express = require('express');
const router = express.Router();
const { register, verifyOtp, login } = require('../controllers/authController');

// POST /api/auth/register - start registration by sending OTP to college email
router.post('/register', register);
// POST /api/auth/verify - verify OTP and complete registration
router.post('/verify', verifyOtp);
// POST /api/auth/login
router.post('/login', login);

module.exports = router;