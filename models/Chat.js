const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
  sender: String,
  role: String,
  message: String,
  time: { type: Date, default: Date.now },
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', default: null }
});

module.exports = mongoose.model('Chat', ChatSchema);
