const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadContent } = require('../config/multer');
const {
  uploadMaterial,
  getMaterials,
  getPendingMaterials,
  proxyHtml,
  approveMaterial,
  rejectMaterial,
} = require('../controllers/materialController');

router.get('/', protect, getMaterials);
router.get('/pending', protect, authorize('admin'), getPendingMaterials);
// Proxy endpoint: re-serves HTML explainers with correct text/html MIME type
// (Cloudinary stores raw files which may be served as text/plain)
router.get('/proxy/:id', protect, proxyHtml);
router.post('/', protect, authorize('admin', 'team_lead'), uploadContent, uploadMaterial);
router.patch('/:id/approve', protect, authorize('admin'), approveMaterial);
router.patch('/:id/reject', protect, authorize('admin'), rejectMaterial);

module.exports = router;
