// Task Model Schema
// Represents tasks available to users based on their level

const taskSchema = {
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructions: { type: String },
  category: { type: String, enum: ['survey', 'testing', 'data-entry', 'review', 'research', 'content'], required: true },
  
  // Level Requirements
  minLevel: { type: Number, min: 1, max: 9 },
  maxLevel: { type: Number, min: 1, max: 9 },
  availableToInterns: { type: Boolean, default: false },
  
  // Compensation
  paymentAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  
  // Availability
  status: { type: String, enum: ['open', 'in-progress', 'completed', 'closed'], default: 'open' },
  totalSlots: { type: Number, required: true },
  completedSlots: { type: Number, default: 0 },
  
  // Duration
  estimatedDuration: { type: Number }, // in minutes
  deadline: { type: Date },
  
  // Task Management
  createdBy: String, // Admin/Task creator ID
  assignedUsers: [{ type: String }], // Array of user IDs assigned
  completedBy: [{ type: String }], // Array of user IDs who completed
  
  // Metadata
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  tags: [String],
  attachments: [String], // URLs or file paths
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
};

module.exports = { taskSchema };
