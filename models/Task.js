const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructions: String,
  category: { type: String, enum: ['survey', 'testing', 'data-entry', 'review', 'research', 'content'], required: true },
  
  // Level Requirements
  minLevel: { type: Number, min: 0, max: 9, required: true },
  maxLevel: { type: Number, min: 0, max: 9, required: true },
  availableToInterns: { type: Boolean, default: false },
  
  // Compensation
  paymentAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  
  // Availability
  status: { type: String, enum: ['open', 'in-progress', 'completed', 'closed'], default: 'open' },
  totalSlots: { type: Number, required: true },
  completedSlots: { type: Number, default: 0 },
  
  // Duration
  estimatedDuration: Number, // in minutes
  deadline: Date,
  
  // Task Management
  createdBy: mongoose.Schema.Types.ObjectId,
  assignedUsers: [mongoose.Schema.Types.ObjectId],
  completedBy: [mongoose.Schema.Types.ObjectId],
  
  // Metadata
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  tags: [String],
  attachments: [String],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
