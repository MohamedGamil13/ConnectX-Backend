const path = require('path');
const Material = require('../models/Material');
const Session = require('../models/Session');
const User = require('../models/User');
const { notifyAdminsOfPendingUpload } = require('../config/mailer');

// POST /api/materials
// Admin → approved immediately; Team Lead → pending + Gmail notification
exports.uploadMaterial = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { sessionId, contentType = 'material' } = req.body;
    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'sessionId is required' });
    }

    const session = await Session.findById(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    const isAdmin = req.user.role === 'admin';
    const status = isAdmin ? 'approved' : 'pending';

    const material = await Material.create({
      sessionId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      contentType,
      uploadedBy: req.user._id,
      status,
      approvedBy: isAdmin ? req.user._id : null,
    });

    // Notify all admins if uploaded by team_lead
    if (!isAdmin) {
      try {
        const admins = await User.find({ role: 'admin' }).select('email');
        const adminEmails = admins.map((a) => a.email).filter(Boolean);
        const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
        await notifyAdminsOfPendingUpload(adminEmails, {
          uploaderName: req.user.name,
          uploaderRole: req.user.role,
          sessionTitle: session.title,
          sessionNumber: session.sessionNumber,
          originalName: req.file.originalname,
          approvalLink: `${clientUrl}/admin/queue`,
        });
      } catch (mailErr) {
        // Don't fail the upload if email fails; just log it
        console.error('Gmail notification failed:', mailErr.message);
      }
    }

    await material.populate('uploadedBy', 'name role');
    res.status(201).json({ success: true, data: material });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/materials?sessionId=&contentType=
// Returns approved materials for a session (all roles)
exports.getMaterials = async (req, res) => {
  try {
    const filter = { status: 'approved' };
    if (req.query.sessionId) filter.sessionId = req.query.sessionId;
    if (req.query.contentType) filter.contentType = req.query.contentType;

    const materials = await Material.find(filter)
      .populate('uploadedBy', 'name role')
      .sort({ createdAt: 1 });

    res.json({ success: true, data: materials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/materials/pending  (admin only)
exports.getPendingMaterials = async (req, res) => {
  try {
    const materials = await Material.find({ status: 'pending' })
      .populate('uploadedBy', 'name role email')
      .populate('sessionId', 'title sessionNumber')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: materials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/materials/:id/approve  (admin only)
exports.approveMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    material.status = 'approved';
    material.approvedBy = req.user._id;
    await material.save();

    res.json({ success: true, data: material });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/materials/:id/reject  (admin only)
exports.rejectMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    material.status = 'rejected';
    material.rejectedReason = req.body.reason || '';
    await material.save();

    res.json({ success: true, data: material });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
