const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

router.post('/', async (req, res) => {
  const { from, message } = req.body;
  const f = await Feedback.create({ from, message });
  res.json({ success: true, feedback: f });
});

module.exports = router;
