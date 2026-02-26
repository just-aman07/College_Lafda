const express = require('express');
const router = express.Router();
const { createCheckoutSession, webhook } = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/auth');

// create a payment session for membership
router.post('/create-session', authMiddleware, createCheckoutSession);
// webhook endpoint to receive payment updates from gateway
router.post('/webhook', express.raw({type: 'application/json'}), webhook);

module.exports = router;