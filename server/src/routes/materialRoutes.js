const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadContent } = require('../config/multer');
const {
  uploadMaterial,
  getMaterials,
  getPendingMaterials,
  approveMaterial,
  rejectMaterial,
} = require('../controllers/materialController');

router.get('/', protect, getMaterials);
router.get('/pending', protect, authorize('admin'), getPendingMaterials);
router.post('/', protect, authorize('admin', 'team_lead'), uploadContent, uploadMaterial);
router.patch('/:id/approve', protect, authorize('admin'), approveMaterial);
router.patch('/:id/reject', protect, authorize('admin'), rejectMaterial);

module.exports = router;
