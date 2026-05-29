/**
 * Meeting Model - MongoDB Schema
 */

const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema({
  participants: [{
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    hourlyCost: {
      type: Number,
      required: true,
      min: 0
    },
    id: {
      type: Number,
      required: true
    }
  }],
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 480
  },
  totalCost: {
    type: Number,
    required: true
  },
  yearlyCost: {
    type: Number,
    required: true
  },
  agenda: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 500
  },
  currency: {
    type: String,
    default: '$',
    enum: ['$', '€', '£', '¥', '₹']
  },
  recommendation: {
    score: {
      type: Number,
      min: 1,
      max: 10
    },
    message: String,
    type: {
      type: String,
      enum: ['success', 'warning', 'error', 'info']
    },
    warnings: [String],
    suggestions: [String]
  },
  savedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better query performance
meetingSchema.index({ savedAt: -1 });

module.exports = mongoose.model('Meeting', meetingSchema);
