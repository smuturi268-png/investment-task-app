// Payment Transaction Model
// Tracks all financial transactions in the system

const paymentSchema = {
  userId: { type: String, required: true },
  type: { type: String, enum: ['task-completion', 'referral-bonus', 'level-upgrade', 'withdrawal'], required: true },
  
  // Amount Details
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  description: String,
  
  // Related References
  taskId: String, // For task-completion payments
  referralId: String, // For referral bonuses
  levelId: String, // For level upgrades
  
  // Transaction Status
  status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  
  // Payment Method
  paymentMethod: { type: String, enum: ['internal-balance', 'stripe', 'paypal', 'bank-transfer'] },
  transactionId: String, // External payment gateway ID
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  completedAt: Date,
  
  // Notes
  notes: String,
  errorMessage: String // If payment failed
};

module.exports = { paymentSchema };
