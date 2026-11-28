const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    sessionNumber: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    rootCategory: {
      type: String,
      enum: ['Logic', 'External Services & Systems', 'Data'],
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    isUnlocked: {
      type: Boolean,
      default: false,
    },
    taskOpened: {
      type: Boolean,
      default: false,
    },
    taskTitle: {
      type: String,
      default: '',
    },
    taskPrompt: {
      type: String,
      default: '',
    },
    taskDueDate: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
