const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: String,
  profilePicture: String,
  
  // Account Status
  currentLevel: { type: Number, default: 0, min: 0, max: 9 },
  internshipStartDate: Date,
  internshipCompletionDate: Date,
  internshipCompleted: { type: Boolean, default: false },
  accountStatus: { type: String, enum: ['active', 'suspended', 'inactive'], default: 'active' },
  
  // Financial
  totalEarnings: { type: Number, default: 0 },
  currentBalance: { type: Number, default: 0 },
  withdrawnAmount: { type: Number, default: 0 },
  
  // Referral
  referralCode: { type: String, unique: true, sparse: true },
  referredBy: mongoose.Schema.Types.ObjectId,
  totalReferrals: { type: Number, default: 0 },
  referralBonusEarned: { type: Number, default: 0 },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  lastLoginAt: Date,
  
  // Preferences
  emailNotifications: { type: Boolean, default: true },
  twoFactorEnabled: { type: Boolean, default: false }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
