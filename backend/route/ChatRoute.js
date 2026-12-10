const express = require('express');
const router = express.Router();
const { sendChatMessage, getChatHealth } = require('../controllers/ChatController');

router.get('/health', getChatHealth);
router.post('/', sendChatMessage);

module.exports = router;
