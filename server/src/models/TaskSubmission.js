const mongoose = require('mongoose');

const taskSubmissionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: true,
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    filename: { type: String, required: true },     // stored filename on disk
    originalName: { type: String, required: true }, // original upload filename
    size: { type: Number },
    // grading
    grade: { type: Number, default: null },
    gradedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    gradedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// One submission per user per session (upsert if re-submitted)
taskSubmissionSchema.index({ sessionId: 1, submittedBy: 1 }, { unique: true });

module.exports = mongoose.model('TaskSubmission', taskSubmissionSchema);
