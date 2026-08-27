// User Model Schema
// Fields:
// - Basic Info: email, password, firstName, lastName, phone
// - Account Status: currentLevel (1-9), internshipCompleted, accountStatus
// - Financial: totalEarnings, currentBalance, withdrawnAmount
// - Referral: referralCode, referredBy (parent referrer)
// - Timestamps: createdAt, updatedAt, lastLoginAt

const userSchema = {
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: String,
  lastName: String,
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
  referralCode: { type: String, unique: true },
  referredBy: { type: String }, // Reference to referrer's userId
  totalReferrals: { type: Number, default: 0 },
  referralBonusEarned: { type: Number, default: 0 },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  lastLoginAt: Date,
  
  // Preferences
  emailNotifications: { type: Boolean, default: true },
  twoFactorEnabled: { type: Boolean, default: false }
};

module.exports = { userSchema };
