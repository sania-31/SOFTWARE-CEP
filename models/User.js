const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: String,
  role: { type: String, default: 'user' }, // user | instructor | admin
  blocked: { type: Boolean, default: false },
  lastActive: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
