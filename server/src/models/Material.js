const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: true,
    },
    filename: { type: String, default: '' },           // stored filename on disk (empty when using Cloudinary)
    originalName: { type: String, required: true },   // original upload filename
    fileUrl: { type: String, default: '' },            // Cloudinary secure_url (or /uploads local path)
    mimetype: { type: String },
    size: { type: Number },
    // 'material' = downloadable doc/ppt/pdf/zip; 'interactive' = html explainer
    contentType: {
      type: String,
      enum: ['material', 'interactive'],
      default: 'material',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    rejectedReason: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Material', materialSchema);
