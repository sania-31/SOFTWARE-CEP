const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  name: String,
  instructor: String,
  language: String,
  status: { type: String, default: 'live' }, // live | ended
  startTime: { type: Date, default: Date.now },
  endTime: Date
});

module.exports = mongoose.model('Session', SessionSchema);
