const mongoose = require('mongoose');

const levelSchema = new mongoose.Schema({
  levelNumber: { type: Number, required: true, min: 1, max: 9, unique: true },
  
  // Investment Requirements
  investmentAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  
  // Task Benefits
  taskAvailability: Number,
  averagePaymentPerTask: Number,
  maxEarningsPerDay: Number,
  
  // Features
  features: {
    priorityTasks: { type: Boolean, default: false },
    bonusTasks: { type: Boolean, default: false },
    earlyAccess: { type: Boolean, default: false },
    dedicatedSupport: { type: Boolean, default: false },
    referralBonusMultiplier: { type: Number, default: 1 }
  },
  
  // Description
  title: String,
  description: String,
  benefits: [String],
  
  // Status
  isActive: { type: Boolean, default: true },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Level', levelSchema);
