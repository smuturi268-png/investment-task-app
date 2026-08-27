// Referral Model
// Tracks referrals and bonuses earned

const referralSchema = {
  referrerId: { type: String, required: true }, // User who referred
  referredUserId: { type: String, required: true }, // User who was referred
  referralCode: { type: String, required: true }, // Code used
  
  // Bonus Details
  bonusAmount: { type: Number, required: true },
  bonusStatus: { type: String, enum: ['pending', 'completed', 'forfeited'], default: 'pending' },
  
  // Milestone-based Bonuses
  referredUserLevel: { type: Number }, // Level of referred user when referral completed
  bonusMultiplier: { type: Number, default: 1 },
  
  // Timeline
  referralDate: { type: Date, default: Date.now },
  activationDate: Date, // When referred user activated account
  completionDate: Date, // When bonus was credited
  
  // Status
  status: { type: String, enum: ['active', 'inactive', 'fraud-flagged'], default: 'active' },
  
  // Metadata
  referralSource: { type: String, enum: ['link', 'code', 'social'] },
  notes: String
};

module.exports = { referralSchema };
