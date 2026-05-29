const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    recordType: {
      type: String,
      enum: ['consultation', 'lab_test', 'imaging', 'diagnosis', 'treatment'],
      required: true,
    },
    title: String,
    description: String,
    findings: String,
    recommendations: String,
    attachments: [String], // File paths or URLs
    recordDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
