// Level Configuration Model
// Defines what each investment level provides

const levelSchema = {
  levelNumber: { type: Number, required: true, min: 1, max: 9, unique: true },
  
  // Investment Requirements
  investmentAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  
  // Task Benefits
  taskAvailability: { type: Number }, // Number of tasks available per day
  averagePaymentPerTask: { type: Number },
  maxEarningsPerDay: { type: Number },
  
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
  benefits: [String], // Array of benefit descriptions
  
  // Status
  isActive: { type: Boolean, default: true },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
};

// Example levels:
// Level 1: $10 investment → 2 tasks/day, $0.50-1 per task
// Level 5: $50 investment → 5 tasks/day, $1-2 per task
// Level 9: $200+ investment → 10+ tasks/day, $3-5+ per task

module.exports = { levelSchema };
