# Investment Task App

An innovative investment platform that provides micro-tasks to users based on their investment level, offering tiered rewards and a referral system.

## Features

### 📊 Core Features
- **9-Level System**: Users progress through 9 investment levels
- **Task-Based Income**: Users complete tasks and receive micro-payments
- **4-Day Internship Program**: New users complete an internship before accessing paid tasks
- **Referral Bonus System**: Earn bonuses by referring new users
- **Level-Based Task Access**: Tasks available based on current investment level

### 💼 User Journey
1. **Registration & Onboarding** → Join the platform
2. **4-Day Internship** → Complete training tasks (unpaid)
3. **Level Selection** → Choose starting investment level (1-9)
4. **Task Completion** → Complete tasks and earn payments
5. **Referral Bonuses** → Refer friends and earn additional bonuses
6. **Level Progression** → Upgrade to higher levels for better task rates

### 💰 Pricing Structure
- **Level 1-3**: Entry level - Lower investment, basic tasks
- **Level 4-6**: Intermediate - Medium investment, varied tasks
- **Level 7-9**: Premium - Higher investment, premium tasks with better rates

### 🎁 Referral System
- Earn bonuses for each successful referral
- Bonus amount based on referral's level
- Track referral performance in dashboard

## Project Structure

```
investment-task-app/
├── server.js                 # Main entry point
├── package.json              # Dependencies
├── .env.example              # Environment variables template
├── config/                   # Configuration files
│   ├── database.js          # MongoDB connection
│   └── payment.js           # Stripe/Payment config
├── models/                   # Database schemas
│   ├── User.js              # User model
│   ├── Task.js              # Task model
│   ├── Payment.js           # Payment transactions
│   ├── Referral.js          # Referral tracking
│   └── Level.js             # Level configuration
├── controllers/              # Business logic
│   ├── authController.js    # Auth & registration
│   ├── taskController.js    # Task management
│   ├── paymentController.js # Payment processing
│   ├── referralController.js# Referral system
│   └── userController.js    # User profile
├── routes/                   # API routes
│   ├── auth.js              # Auth endpoints
│   ├── tasks.js             # Task endpoints
│   ├── payments.js          # Payment endpoints
│   ├── referrals.js         # Referral endpoints
│   └── users.js             # User endpoints
├── middleware/               # Custom middleware
│   ├── auth.js              # Authentication checks
│   └── validation.js        # Input validation
└── utils/                    # Utility functions
    ├── email.js             # Email sending
    └── validators.js        # Data validators
```

## Installation

1. Clone the repository
   ```bash
   git clone https://github.com/smuturi268-png/investment-task-app.git
   cd investment-task-app
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Setup environment variables
   ```bash
   cp .env.example .env
   ```

4. Configure your `.env` file with:
   - MongoDB connection string
   - JWT secret
   - Stripe API keys
   - Email service credentials

5. Start the server
   ```bash
   npm run dev
   ```

## API Endpoints (Coming Soon)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get available tasks
- `POST /api/tasks/:id/complete` - Complete a task
- `GET /api/tasks/history` - User task history

### Payments
- `POST /api/payments/upgrade-level` - Upgrade investment level
- `GET /api/payments/history` - Payment history
- `POST /api/payments/withdraw` - Withdraw earnings

### Referrals
- `GET /api/referrals/my-referrals` - View referrals
- `GET /api/referrals/bonus-history` - Bonus history
- `POST /api/referrals/share` - Generate referral link

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/dashboard` - User dashboard

## Database Schema Overview

### User Model
- Email, password, phone
- Current level (1-9)
- Total earnings, balance
- Internship completion status
- Registration date
- Referral code

### Task Model
- Title, description, instructions
- Required level range
- Payment amount
- Task category
- Deadline
- Status (open, assigned, completed)

### Level Model
- Level number (1-9)
- Required investment amount
- Task availability
- Average payment per task
- Benefits/perks

### Referral Model
- Referrer ID, referral user ID
- Bonus amount earned
- Status (pending, completed)
- Date of referral

## Security Considerations

- JWT authentication
- Password hashing with bcryptjs
- Input validation
- Rate limiting
- Secure payment processing with Stripe
- HTTPS enforced in production

## Contributing

Contributions are welcome! Please create a feature branch and submit a pull request.

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please create an issue on GitHub.
