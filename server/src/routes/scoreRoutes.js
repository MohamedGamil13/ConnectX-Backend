const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getMyScores,
  getAllScores,
  addInteractivityPoints,
} = require('../controllers/scoreController');

router.get('/me', protect, getMyScores);
router.get('/all', protect, authorize('admin'), getAllScores);
router.post('/:userId/interactivity', protect, authorize('admin'), addInteractivityPoints);

module.exports = router;
