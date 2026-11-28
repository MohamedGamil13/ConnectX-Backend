const Session = require('../models/Session');

/**
 * GET /api/sessions
 * Returns all sessions. Locked sessions expose minimal info.
 */
const getSessions = async (req, res, next) => {
  try {
    const sessions = await Session.find().sort({ sessionNumber: 1 });
    return res.json({ sessions });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/sessions/:id
 * Returns a single session. Returns 403 if locked and user is not admin.
 */
const getSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found' });

    if (!session.isUnlocked && req.user.role === 'member') {
      return res.status(403).json({ message: 'Session is locked' });
    }

    return res.json({ session });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/sessions/:id/unlock  (admin only)
 * Unlocks a session so members can access it.
 */
const unlockSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found' });

    // Enforce sequential lock: session N can only be unlocked if session N-1 is unlocked (or N==1)
    if (session.sessionNumber > 1) {
      const prev = await Session.findOne({ sessionNumber: session.sessionNumber - 1 });
      if (!prev || !prev.isUnlocked) {
        return res.status(400).json({
          message: `Session ${session.sessionNumber - 1} must be unlocked first`,
        });
      }
    }

    session.isUnlocked = true;
    await session.save();

    return res.json({ message: 'Session unlocked', session });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/sessions  (admin only)
 * Creates a new session (auto-locked unless it's the first).
 */
const createSession = async (req, res, next) => {
  try {
    const { sessionNumber, title, rootCategory, description, taskTitle, taskPrompt, taskDueDate } =
      req.body;

    if (!sessionNumber || !title || !rootCategory) {
      return res
        .status(400)
        .json({ message: 'sessionNumber, title, and rootCategory are required' });
    }

    const existing = await Session.findOne({ sessionNumber });
    if (existing) {
      return res.status(409).json({ message: `Session ${sessionNumber} already exists` });
    }

    const isFirst = sessionNumber === 1;
    const session = await Session.create({
      sessionNumber,
      title,
      rootCategory,
      description: description || '',
      isUnlocked: isFirst,
      taskTitle: taskTitle || '',
      taskPrompt: taskPrompt || '',
      taskDueDate: taskDueDate || '',
    });

    return res.status(201).json({ session });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSessions, getSession, unlockSession, createSession };
