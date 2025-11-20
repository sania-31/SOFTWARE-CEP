const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');

// Fetch recent chats
router.get('/', async (req, res) => {
  const chats = await Chat.find().sort({ time: 1 });
  res.json(chats);
});

// Save chat (manually via REST if needed)
router.post('/', async (req, res) => {
  const { sender, role, message, sessionId } = req.body;
  const c = await Chat.create({ sender, role, message, sessionId });
  res.json(c);
});

module.exports = router;
