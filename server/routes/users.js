const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, swipeUser, topUp } = require('../controllers/userController');
const authMiddleware = require('../middlewares/auth');

router.get('/me', authMiddleware, getProfile);
router.put('/me', authMiddleware, updateProfile);
router.post('/topup', authMiddleware, topUp);
// swiping logic
router.post('/swipe', authMiddleware, swipeUser);

module.exports = router;