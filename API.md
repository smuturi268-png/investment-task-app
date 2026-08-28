# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require Bearer token authentication:
```
Authorization: Bearer {token}
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890"
}
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "currentLevel": 0,
    "referralCode": "ABC12345"
  }
}
```

---

### Login User
**POST** `/auth/login`

Request:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "currentLevel": 1,
    "currentBalance": 50.00
  }
}
```

---

### Get Current User
**GET** `/auth/me`

Headers:
```
Authorization: Bearer {token}
```

Response:
```json
{
  "success": true,
  "user": {
    "id": "123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "currentLevel": 1,
    "currentBalance": 50.00,
    "totalEarnings": 100.00,
    "internshipCompleted": true
  }
}
```

---

## 📋 Task Endpoints

### Get Available Tasks
**GET** `/tasks`

Query Parameters:
- `category` (optional): Filter by category (survey, testing, data-entry, review, research, content)
- `level` (optional): Filter by required level
- `sort` (optional): Sort by (priority, payment, newest)

Response:
```json
{
  "success": true,
  "count": 5,
  "tasks": [
    {
      "_id": "task123",
      "title": "Customer Survey",
      "description": "Quick survey about your experience",
      "category": "survey",
      "minLevel": 0,
      "maxLevel": 9,
      "paymentAmount": 5.00,
      "estimatedDuration": 10,
      "status": "open",
      "completedSlots": 8,
      "totalSlots": 10
    }
  ]
}
```

---

### Complete Task
**POST** `/tasks/:id/complete`

Response:
```json
{
  "success": true,
  "message": "Task completed successfully",
  "earnings": 5.00,
  "newBalance": 55.00,
  "payment": {
    "_id": "payment123",
    "type": "task-completion",
    "amount": 5.00,
    "status": "completed"
  }
}
```

---

### Get Task History
**GET** `/tasks/history`

Response:
```json
{
  "success": true,
  "count": 3,
  "tasks": [
    {
      "_id": "task123",
      "title": "Customer Survey",
      "paymentAmount": 5.00,
      "completedAt": "2026-08-27T10:00:00Z"
    }
  ]
}
```

---

## 💰 Payment Endpoints

### Get Payment History
**GET** `/payments/history`

Response:
```json
{
  "success": true,
  "count": 10,
  "payments": [
    {
      "_id": "payment123",
      "type": "task-completion",
      "amount": 5.00,
      "description": "Completed task: Customer Survey",
      "status": "completed",
      "createdAt": "2026-08-27T10:00:00Z"
    }
  ]
}
```

---

### Upgrade Level
**POST** `/payments/upgrade-level`

Request:
```json
{
  "levelNumber": 2,
  "paymentMethodId": "pm_card_visa"
}
```

Response:
```json
{
  "success": true,
  "message": "Successfully upgraded to level 2",
  "user": {
    "currentLevel": 2
  },
  "payment": {
    "_id": "payment123",
    "type": "level-upgrade",
    "amount": 25.00,
    "status": "completed"
  }
}
```

---

### Request Withdrawal
**POST** `/payments/withdraw`

Request:
```json
{
  "amount": 50.00
}
```

Response:
```json
{
  "success": true,
  "message": "Withdrawal request submitted",
  "payment": {
    "_id": "payment123",
    "type": "withdrawal",
    "amount": 50.00,
    "status": "pending"
  },
  "remainingBalance": 5.00
}
```

---

## 👤 User Endpoints

### Get User Profile
**GET** `/users/profile`

Response:
```json
{
  "success": true,
  "user": {
    "_id": "user123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "currentLevel": 1,
    "currentBalance": 55.00,
    "totalEarnings": 100.00
  }
}
```

---

### Update User Profile
**PUT** `/users/profile`

Request:
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "9876543210",
  "emailNotifications": true
}
```

Response:
```json
{
  "success": true,
  "user": {
    "_id": "user123",
    "firstName": "Jane",
    "lastName": "Smith",
    "phone": "9876543210"
  }
}
```

---

### Get User Dashboard
**GET** `/users/dashboard`

Response:
```json
{
  "success": true,
  "dashboard": {
    "user": {
      "name": "John Doe",
      "email": "user@example.com",
      "level": 1,
      "referralCode": "ABC12345"
    },
    "financials": {
      "currentBalance": 55.00,
      "totalEarnings": 100.00,
      "withdrawnAmount": 45.00,
      "referralBonusEarned": 10.00
    },
    "stats": {
      "completedTasks": 20,
      "totalReferrals": 3,
      "recentEarnings": 50.00,
      "pendingPayments": 1
    },
    "internship": {
      "completed": true,
      "daysRemaining": 0
    },
    "recentTransactions": []
  }
}
```

---

### Get User Earnings
**GET** `/users/earnings?period=30`

Query Parameters:
- `period` (optional): Number of days (default: 30)

Response:
```json
{
  "success": true,
  "period": "30 days",
  "totalEarnings": 150.00,
  "transactionCount": 30,
  "averagePerDay": "5.00",
  "byDay": {
    "2026-08-27": {
      "count": 3,
      "total": 15.00
    }
  }
}
```

---

### Complete Internship
**POST** `/users/complete-internship`

Response:
```json
{
  "success": true,
  "message": "Internship completed successfully!",
  "user": {
    "internshipCompleted": true,
    "currentLevel": 1
  }
}
```

---

## 🎁 Referral Endpoints

### Get My Referrals
**GET** `/referrals/my-referrals`

Response:
```json
{
  "success": true,
  "stats": {
    "totalReferrals": 5,
    "activeReferrals": 3,
    "completedReferrals": 2,
    "totalBonusEarned": 20.00
  },
  "referrals": [
    {
      "_id": "ref123",
      "referredUserId": {
        "email": "friend@example.com",
        "firstName": "Friend",
        "currentLevel": 2
      },
      "bonusAmount": 10.00,
      "bonusStatus": "completed",
      "referralDate": "2026-08-01T00:00:00Z"
    }
  ]
}
```

---

### Generate Referral Link
**POST** `/referrals/generate`

Response:
```json
{
  "success": true,
  "referralCode": "ABC12345",
  "referralLink": "http://localhost:3000/register?ref=ABC12345"
}
```

---

### Get Bonus History
**GET** `/referrals/bonus-history`

Response:
```json
{
  "success": true,
  "totalBonusEarned": 25.00,
  "count": 5,
  "bonuses": [
    {
      "_id": "payment123",
      "type": "referral-bonus",
      "amount": 5.00,
      "status": "completed",
      "completedAt": "2026-08-27T10:00:00Z"
    }
  ]
}
```

---

## Error Responses

All endpoints return error responses with status codes:

```json
{
  "error": "Error message here"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error
