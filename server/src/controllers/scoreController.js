const User = require('../models/User');
const InteractivityLog = require('../models/InteractivityLog');

const ALLOWED_POINTS = [5, 10, 20];

// GET /api/scores/me (all authenticated users — strict privacy: own scores only)
exports.getMyScores = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('name email role highestAttendedSession scores');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const logs = await InteractivityLog.find({ userId: req.user._id })
      .populate('grantedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        userId: user._id,
        name: user.name,
        role: user.role,
        highestAttendedSession: user.highestAttendedSession || 0,
        scores: {
          attendance: user.scores?.attendance || 0,
          tasks: user.scores?.tasks || 0,
          interactivity: user.scores?.interactivity || 0,
          total: user.scores?.total || 0,
        },
        logs,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/scores/all (admin only)
exports.getAllScores = async (req, res) => {
  try {
    const users = await User.find()
      .select('name email role highestAttendedSession unlockedSessions scores')
      .sort({ 'scores.total': -1, name: 1 });

    res.json({
      success: true,
      data: users.map((u) => ({
        _id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        highestAttendedSession: u.highestAttendedSession || 0,
        unlockedSessions: u.unlockedSessions || [],
        attendance: u.scores?.attendance || 0,
        tasks: u.scores?.tasks || 0,
        interactivity: u.scores?.interactivity || 0,
        total: u.scores?.total || 0,
      })),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/scores/:userId/interactivity (admin only)
// Strictly validates points is 5, 10, or 20
exports.addInteractivityPoints = async (req, res) => {
  try {
    const points = Number(req.body.points);
    if (!ALLOWED_POINTS.includes(points)) {
      return res.status(400).json({
        success: false,
        message: 'Points must strictly be 5, 10, or 20',
      });
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const log = await InteractivityLog.create({
      userId: user._id,
      points,
      grantedBy: req.user._id,
      note: req.body.note || '',
    });

    user.scores.interactivity = (user.scores.interactivity || 0) + points;
    user.scores.total =
      (user.scores.attendance || 0) +
      (user.scores.tasks || 0) +
      (user.scores.interactivity || 0);
    await user.save();

    res.status(201).json({
      success: true,
      data: {
        userId: user._id,
        scores: user.scores,
        log,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
