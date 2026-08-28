# Investment Task App

An innovative investment platform that provides micro-tasks to users based on their investment level, offering tiered rewards and a referral system.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/smuturi268-png/investment-task-app.git
cd investment-task-app

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..

# Configure environment
cp .env.example .env
# Edit .env with your settings
```

### Running Locally

#### Option 1: Separate Terminals

**Terminal 1 - Backend:**
```bash
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# App runs on http://localhost:3000
```

#### Option 2: Docker Compose
```bash
docker-compose up -d
# API: http://localhost:5000
# Frontend: http://localhost:3000
# MongoDB: localhost:27017
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

---

## 📊 Features

### 📈 Core Features
- **9-Level System**: Users progress through 9 investment levels
- **Task-Based Income**: Users complete tasks and receive micro-payments
- **4-Day Internship Program**: New users complete training before accessing paid tasks
- **Referral Bonus System**: Earn bonuses by referring new users
- **Level-Based Task Access**: Tasks available based on current investment level
- **Payment Processing**: Stripe integration for level upgrades and withdrawals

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

---

## 🏗️ Architecture

### Backend Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs
- **Payment Processing**: Stripe API
- **Testing**: Jest + Supertest

### Frontend Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: Context API
- **Styling**: CSS3 with responsive design

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment Ready**: Heroku, AWS, DigitalOcean

---

## 📁 Project Structure

```
investment-task-app/
├── server.js                   # Main backend entry
├── package.json                # Backend dependencies
├── jest.config.js              # Test configuration
├── Dockerfile                  # Backend Docker image
├── docker-compose.yml          # Multi-service setup
├── .env                        # Environment variables
│
├── models/                     # Mongoose schemas
│   ├── User.js                # User model with auth
│   ├── Task.js                # Task definitions
│   ├── Level.js               # Investment levels
│   ├── Payment.js             # Payments & transactions
│   └── Referral.js            # Referral tracking
│
├── controllers/                # Business logic
│   ├── authController.js      # Auth endpoints
│   ├── taskController.js      # Task operations
│   ├── paymentController.js   # Payment handling
│   ├── referralController.js  # Referral logic
│   └── userController.js      # User management
│
├── routes/                     # API routes
│   ├── auth.js                # Auth endpoints
│   ├── tasks.js               # Task endpoints
│   ├── payments.js            # Payment endpoints
│   ├── referrals.js           # Referral endpoints
│   └── users.js               # User endpoints
│
├── middleware/                 # Custom middleware
│   ├── auth.js                # JWT verification
│   └── validation.js          # Input validation
│
├── config/
│   └── database.js            # DB connection
│
├── tests/                     # Test suite
│   ├── auth.test.js           # Auth tests
│   ├── task.test.js           # Task tests
│   └── setup.js               # Test setup
│
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── context/          # Context API
│   │   ├── services/         # API services
│   │   ├── styles/           # CSS files
│   │   ├── App.jsx           # Main app
│   │   └── main.jsx          # Entry point
│   ├── index.html            # HTML template
│   ├── package.json          # Frontend deps
│   ├── vite.config.js        # Vite config
│   └── Dockerfile            # Frontend Docker
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml         # GitHub Actions
│
├── API.md                     # API documentation
├── DEPLOYMENT.md              # Deployment guide
└── README.md                  # This file
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register       # Register new user
POST   /api/auth/login          # Login user
GET    /api/auth/me             # Get current user
POST   /api/auth/logout         # Logout user
```

### Tasks
```
GET    /api/tasks               # Get available tasks
GET    /api/tasks/:id           # Get task details
POST   /api/tasks               # Create task (admin)
POST   /api/tasks/:id/complete  # Complete task
GET    /api/tasks/history       # Task completion history
```

### Payments
```
GET    /api/payments/history    # Payment history
POST   /api/payments/upgrade-level    # Upgrade level
POST   /api/payments/withdraw   # Request withdrawal
GET    /api/payments/config     # Stripe config
```

### Referrals
```
GET    /api/referrals/my-referrals    # My referrals
GET    /api/referrals/bonus-history   # Bonus history
POST   /api/referrals/generate        # Generate link
POST   /api/referrals/:id/complete    # Complete referral
POST   /api/referrals/track           # Track referral
```

### Users
```
GET    /api/users/profile       # Get profile
PUT    /api/users/profile       # Update profile
GET    /api/users/dashboard     # User dashboard
GET    /api/users/earnings      # Earnings summary
POST   /api/users/complete-internship  # Complete internship
```

See `API.md` for complete documentation.

---

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer eyJhbGc...
```

Tokens are issued on registration and login, and are valid for 7 days.

---

## 🌍 Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development
APP_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/investment-task-app

# JWT
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key

# Email (optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Features
INTERNSHIP_DURATION_DAYS=4
REFERRAL_BONUS_PERCENTAGE=10
```

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Current test coverage:
- Auth endpoints (register, login, verification)
- Task completion with payment verification
- Protected route validation
- Error handling

---

## 🚀 Deployment

### Docker (Recommended)

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

### Manual Deployment

See `DEPLOYMENT.md` for detailed instructions for:
- Heroku
- AWS
- DigitalOcean
- Self-hosted

---

## 📚 Documentation

- **API Documentation**: See `API.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **Project Summary**: See `project-summary.md`

---

## 🛠️ Development Workflow

### Add a New Feature

1. Create a new branch
```bash
git checkout -b feature/your-feature-name
```

2. Implement the feature
3. Add/update tests
4. Commit changes
```bash
git commit -m "feat: Add your feature description"
```

5. Push to GitHub
```bash
git push origin feature/your-feature-name
```

6. Create a Pull Request

### Code Quality

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Ensure all tests pass before committing

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Make sure MongoDB is running:
- Local: mongod
- Atlas: Check connection string and IP whitelist
```

### Port Already in Use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Tests Failing
```bash
# Clear MongoDB test database
# Run tests with verbose output
npm test -- --verbose
```

### Frontend not connecting to API
- Check API_URL in .env
- Ensure backend is running
- Check CORS configuration
- Check browser console for errors

---

## 📈 Performance

- JWT-based stateless authentication
- MongoDB indexing for common queries
- Request/response compression
- Frontend code splitting with Vite
- CSS-in-JS optimizations
- Docker containerization for scalability

---

## 🔒 Security

- Password hashing with bcryptjs (10 salt rounds)
- JWT token validation on all protected routes
- Input validation and sanitization
- CORS protection
- Environment variable separation
- No secrets in version control
- MongoDB query injection prevention
- XSS protection with React

---

## 📊 Database Schema

### User
- Email, password, name, phone
- Current level (0-9)
- Earnings and balance tracking
- Referral code and tracking
- Internship completion status
- Account status (active/suspended)

### Task
- Title, description, instructions
- Level requirements (min-max)
- Payment amount
- Category (survey, testing, etc.)
- Slot tracking (assigned vs completed)
- Status (open, in-progress, completed, closed)

### Level
- Level number (1-9)
- Required investment amount
- Task availability and payment rates
- Features (priority tasks, bonuses, support)
- Benefits description

### Payment
- Transaction type (task, referral, level-up, withdrawal)
- Amount, status, currency
- Payment method tracking
- External transaction ID (Stripe)
- Timestamps

### Referral
- Referrer and referred user IDs
- Referral code used
- Bonus amount and status
- Timeline tracking
- Referral source (link, code, social)

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

MIT License - See LICENSE file for details

---

## 📞 Support

For issues and feature requests:
- GitHub Issues: https://github.com/smuturi268-png/investment-task-app/issues
- Email: support@yourdomain.com
- Discord: (coming soon)

---

## 🎯 Roadmap

### Current Release ✅
- Core app infrastructure
- User authentication
- Task management
- Payment processing
- Referral system
- React frontend
- Docker deployment

### Upcoming
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Leaderboards
- [ ] Task rating system
- [ ] User support chat
- [ ] API rate limiting

---

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: August 27, 2026

