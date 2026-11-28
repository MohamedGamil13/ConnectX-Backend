const express = require('express');
const { getRoadmap, addNode } = require('../controllers/roadmapController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getRoadmap);
router.post('/nodes', protect, authorize('admin'), addNode);

module.exports = router;
