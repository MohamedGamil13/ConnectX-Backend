const mongoose = require('mongoose');

const roadmapNodeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    rootCategory: {
      type: String,
      enum: ['Logic', 'External Services & Systems', 'Data'],
      required: true,
    },
    sessionNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RoadmapNode', roadmapNodeSchema);
