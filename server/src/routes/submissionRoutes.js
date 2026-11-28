const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { gradeSubmission } = require('../controllers/taskController');

router.patch('/:id/grade', protect, authorize('admin'), gradeSubmission);

module.exports = router;
