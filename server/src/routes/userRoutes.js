const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  unlockSessionForUser,
  revokeSessionForUser,
} = require('../controllers/userController');

router.post('/:userId/unlock-session', protect, authorize('admin'), unlockSessionForUser);
router.delete('/:userId/unlock-session/:sessionNumber', protect, authorize('admin'), revokeSessionForUser);

module.exports = router;
