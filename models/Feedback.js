const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  from: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', FeedbackSchema);
