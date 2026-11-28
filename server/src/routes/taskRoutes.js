const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadTask } = require('../config/multer');
const {
  submitTask,
  getSubmissions,
  getMySubmission,
  gradeSubmission,
} = require('../controllers/taskController');

router.post('/:sessionId/submit', protect, uploadTask, submitTask);
router.get('/:sessionId/my-submission', protect, getMySubmission);
router.get('/:sessionId/submissions', protect, authorize('admin'), getSubmissions);
router.patch('/submissions/:id/grade', protect, authorize('admin'), gradeSubmission);

module.exports = router;
