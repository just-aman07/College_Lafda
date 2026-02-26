const express = require('express');
const router = express.Router();
const { getUsers, updateMembership } = require('../controllers/adminController');
const authMiddleware = require('../middlewares/auth');
const adminMiddleware = require('../middlewares/admin');

router.get('/users', authMiddleware, adminMiddleware, getUsers);
router.put('/membership/:userId', authMiddleware, adminMiddleware, updateMembership);

module.exports = router;