const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema({
  referrerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  referredUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  referralCode: { type: String, required: true },
  
  // Bonus Details
  bonusAmount: { type: Number, required: true },
  bonusStatus: { type: String, enum: ['pending', 'completed', 'forfeited'], default: 'pending' },
  
  // Milestone-based Bonuses
  referredUserLevel: Number,
  bonusMultiplier: { type: Number, default: 1 },
  
  // Timeline
  referralDate: { type: Date, default: Date.now },
  activationDate: Date,
  completionDate: Date,
  
  // Status
  status: { type: String, enum: ['active', 'inactive', 'fraud-flagged'], default: 'active' },
  
  // Metadata
  referralSource: { type: String, enum: ['link', 'code', 'social'] },
  notes: String,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Referral', referralSchema);
