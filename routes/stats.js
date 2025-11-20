const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Session = require('../models/Session');
const Chat = require('../models/Chat');

router.get('/', async (req, res) => {
  const users = await User.countDocuments();
  const sessions = await Session.countDocuments({ status: 'live' });
  const chats = await Chat.countDocuments();
  res.json({ users, sessions, chats });
});

module.exports = router;
