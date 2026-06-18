const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

router.get('/', (req, res) => {
  const dbState = mongoose.connection.readyState; // 0 disconnected,1 connected
  res.json({ status: 'ok', dbState });
});

module.exports = router;
