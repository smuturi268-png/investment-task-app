const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['task-completion', 'referral-bonus', 'level-upgrade', 'withdrawal'], required: true },
  
  // Amount Details
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  description: String,
  
  // Related References
  taskId: mongoose.Schema.Types.ObjectId,
  referralId: mongoose.Schema.Types.ObjectId,
  levelId: mongoose.Schema.Types.ObjectId,
  
  // Transaction Status
  status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  
  // Payment Method
  paymentMethod: { type: String, enum: ['internal-balance', 'stripe', 'paypal', 'bank-transfer'] },
  transactionId: String,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  completedAt: Date,
  
  // Notes
  notes: String,
  errorMessage: String
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
