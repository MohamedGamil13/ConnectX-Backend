const User = require('../models/User');

// POST /api/users/:userId/unlock-session (admin only)
exports.unlockSessionForUser = async (req, res) => {
  try {
    const sessionNumber = Number(req.body.sessionNumber);
    if (!sessionNumber || sessionNumber < 1) {
      return res.status(400).json({ success: false, message: 'Valid sessionNumber is required' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { $addToSet: { unlockedSessions: sessionNumber } },
      { new: true }
    ).select('name email role unlockedSessions');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/users/:userId/unlock-session/:sessionNumber (admin only)
exports.revokeSessionForUser = async (req, res) => {
  try {
    const sessionNumber = Number(req.params.sessionNumber);
    if (!sessionNumber || sessionNumber < 1) {
      return res.status(400).json({ success: false, message: 'Valid sessionNumber is required' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { $pull: { unlockedSessions: sessionNumber } },
      { new: true }
    ).select('name email role unlockedSessions');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
