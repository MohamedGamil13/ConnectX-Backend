const RoadmapNode = require('../models/RoadmapNode');
const User = require('../models/User');

/**
 * GET /api/roadmap
 * Returns all roadmap nodes. For the requesting user, marks each node's
 * status as 'completed' (session <= highestAttendedSession) or 'locked'.
 */
const getRoadmap = async (req, res, next) => {
  try {
    const nodes = await RoadmapNode.find().sort({ rootCategory: 1, order: 1 });
    const isStaff = req.user.role === 'admin' || req.user.role === 'team_lead';
    const highest = isStaff ? 13 : req.user.highestAttendedSession || 0;

    const nodesWithStatus = nodes.map((node) => ({
      _id: node._id,
      title: node.title,
      description: node.description,
      rootCategory: node.rootCategory,
      sessionNumber: node.sessionNumber,
      order: node.order,
      status: isStaff || node.sessionNumber <= highest ? 'completed' : 'locked',
    }));

    // Group by rootCategory
    const roots = {
      Logic: { index: '01', title: 'Logic', nodes: [] },
      'External Services & Systems': {
        index: '02',
        title: 'External Services & Systems',
        nodes: [],
      },
      Data: { index: '03', title: 'Data', nodes: [] },
    };

    nodesWithStatus.forEach((node) => {
      if (roots[node.rootCategory]) {
        roots[node.rootCategory].nodes.push(node);
      }
    });

    return res.json({ roadmap: Object.values(roots), highestAttendedSession: highest });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/roadmap/nodes  (admin only)
 * Adds a new roadmap node to a root category.
 */
const addNode = async (req, res, next) => {
  try {
    const { title, description, rootCategory, sessionNumber } = req.body;

    if (!title || !rootCategory || !sessionNumber) {
      return res.status(400).json({ message: 'title, rootCategory, and sessionNumber are required' });
    }

    const validRoots = ['Logic', 'External Services & Systems', 'Data'];
    if (!validRoots.includes(rootCategory)) {
      return res.status(400).json({ message: 'Invalid rootCategory' });
    }

    // Auto-assign order: max order in that root + 1
    const lastNode = await RoadmapNode.findOne({ rootCategory }).sort('-order');
    const order = lastNode ? lastNode.order + 1 : 1;

    const node = await RoadmapNode.create({
      title,
      description: description || '',
      rootCategory,
      sessionNumber: Number(sessionNumber),
      order,
    });

    return res.status(201).json({ node });
  } catch (err) {
    next(err);
  }
};

module.exports = { getRoadmap, addNode };
