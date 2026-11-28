const express = require('express');
const {
  getSessions,
  getSession,
  unlockSession,
  createSession,
} = require('../controllers/sessionController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getSessions);
router.get('/:id', protect, getSession);
router.post('/', protect, authorize('admin'), createSession);
router.patch('/:id/unlock', protect, authorize('admin'), unlockSession);

module.exports = router;
