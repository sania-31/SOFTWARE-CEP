const express = require('express');
const router = express.Router();
const Session = require('../models/Session');

// List sessions
router.get('/', async (req, res) => {
  const sessions = await Session.find().sort({ startTime: -1 });
  res.json(sessions);
});

// Create session
router.post('/', async (req, res) => {
  const { name, instructor, language } = req.body;
  const s = await Session.create({ name, instructor, language });
  res.json(s);
});

// Update session
router.put('/:id', async (req, res) => {
  const s = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(s);
});

// End session
router.patch('/:id/end', async (req, res) => {
  const s = await Session.findById(req.params.id);
  if (!s) return res.status(404).json({ message: 'Not found' });
  s.status = 'ended';
  s.endTime = new Date();
  await s.save();
  res.json(s);
});

module.exports = router;
