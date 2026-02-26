const express = require('express');
const router = express.Router();
const { getMatches, sendMessage, getMessages, setNickname } = require('../controllers/matchController');
const authMiddleware = require('../middlewares/auth');

router.get('/', authMiddleware, getMatches);
router.get('/:matchId/messages', authMiddleware, getMessages);
router.post('/:matchId/message', authMiddleware, sendMessage);
router.put('/:matchId/nickname', authMiddleware, setNickname);

module.exports = router;