const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadAttendance } = require('../config/multer');
const { importAttendance } = require('../controllers/attendanceController');

router.post('/import', protect, authorize('admin'), uploadAttendance, importAttendance);

module.exports = router;
