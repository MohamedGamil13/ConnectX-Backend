const TaskSubmission = require('../models/TaskSubmission');
const User = require('../models/User');
const Session = require('../models/Session');
const {
  cloudinaryEnabled,
  uploadBufferToCloudinary,
  writeBufferToDisk,
} = require('../config/cloudinary');

// POST /api/tasks/:sessionId/submit  (all roles)
exports.submitTask = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No .zip file uploaded' });
    }

    const session = await Session.findById(req.params.sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    // --- Persist the file (Cloudinary or disk fallback) ---
    let fileUrl = '';
    let filename = '';

    if (cloudinaryEnabled()) {
      fileUrl = await uploadBufferToCloudinary(
        req.file.buffer,
        req.file.originalname,
        'connectx/tasks'
      );
      filename = require('path').basename(fileUrl);
    } else {
      const { filename: fn } = writeBufferToDisk(req.file.buffer, req.file.originalname, 'tasks');
      filename = fn;
      fileUrl = `/uploads/tasks/${fn}`;
    }

    // Upsert — allow re-submission
    const submission = await TaskSubmission.findOneAndUpdate(
      { sessionId: req.params.sessionId, submittedBy: req.user._id },
      {
        filename,
        originalName: req.file.originalname,
        fileUrl,
        size: req.file.size,
        grade: null,
        gradedBy: null,
        gradedAt: null,
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({ success: true, data: submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tasks/:sessionId/submissions  (admin only — list all submissions for a session)
exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await TaskSubmission.find({ sessionId: req.params.sessionId })
      .populate('submittedBy', 'name email role')
      .populate('gradedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: submissions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tasks/:sessionId/my-submission  (logged-in user's own submission)
exports.getMySubmission = async (req, res) => {
  try {
    const submission = await TaskSubmission.findOne({
      sessionId: req.params.sessionId,
      submittedBy: req.user._id,
    });
    res.json({ success: true, data: submission || null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/submissions/:id/grade  (admin only)
exports.gradeSubmission = async (req, res) => {
  try {
    const { grade } = req.body;
    if (grade === undefined || grade === null) {
      return res.status(400).json({ success: false, message: 'grade is required' });
    }

    const submission = await TaskSubmission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    submission.grade = Number(grade);
    submission.gradedBy = req.user._id;
    submission.gradedAt = new Date();
    await submission.save();

    // Update the submitting user's tasks score
    const user = await User.findById(submission.submittedBy);
    if (user) {
      // Sum all graded submissions for this user
      const allGraded = await TaskSubmission.find({
        submittedBy: user._id,
        grade: { $ne: null },
      });
      user.scores.tasks = allGraded.reduce((sum, s) => sum + (s.grade || 0), 0);
      user.scores.total =
        (user.scores.attendance || 0) +
        (user.scores.tasks || 0) +
        (user.scores.interactivity || 0);
      await user.save();
    }

    res.json({ success: true, data: submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
