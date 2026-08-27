const request = require('supertest');
const app = require('../../server');
const User = require('../../models/User');
const Task = require('../../models/Task');
const Payment = require('../../models/Payment');

describe('Task Controller', () => {
  let server;
  let token;
  let userId;
  let task;

  beforeAll(() => {
    server = app.listen(5002);
  });

  afterAll(async () => {
    await server.close();
  });

  beforeEach(async () => {
    await User.deleteMany({});
    await Task.deleteMany({});
    await Payment.deleteMany({});

    // Create and authenticate a user
    const newUser = {
      email: 'taskuser@example.com',
      password: 'password123',
      firstName: 'Task',
      lastName: 'User'
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(newUser);

    token = res.body.token;
    userId = res.body.user.id;

    // Create a test task
    task = await Task.create({
      title: 'Test Task',
      description: 'This is a test task',
      category: 'survey',
      minLevel: 0,
      maxLevel: 9,
      availableToInterns: true,
      paymentAmount: 5.00,
      totalSlots: 10,
      status: 'open'
    });
  });

  describe('GET /api/tasks', () => {
    it('should get available tasks for intern user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.tasks).toBeDefined();
      expect(Array.isArray(res.body.tasks)).toBe(true);
    });

    it('should require authentication', async () => {
      const res = await request(app)
        .get('/api/tasks');

      expect(res.statusCode).toBe(401);
    });
  });

  describe('POST /api/tasks/:id/complete', () => {
    it('should complete a task and credit payment', async () => {
      const res = await request(app)
        .post(`/api/tasks/${task._id}/complete`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.earnings).toBe(5.00);

      // Verify payment was created
      const payment = await Payment.findOne({ taskId: task._id, userId });
      expect(payment).toBeDefined();
      expect(payment.amount).toBe(5.00);

      // Verify user balance was updated
      const updatedUser = await User.findById(userId);
      expect(updatedUser.currentBalance).toBe(5.00);
      expect(updatedUser.totalEarnings).toBe(5.00);
    });

    it('should not allow completing task twice', async () => {
      // Complete task first time
      await request(app)
        .post(`/api/tasks/${task._id}/complete`)
        .set('Authorization', `Bearer ${token}`);

      // Try to complete again
      const res = await request(app)
        .post(`/api/tasks/${task._id}/complete`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.error).toBeDefined();
    });
  });

  describe('GET /api/tasks/history', () => {
    beforeEach(async () => {
      // Complete a task
      await request(app)
        .post(`/api/tasks/${task._id}/complete`)
        .set('Authorization', `Bearer ${token}`);
    });

    it('should return user task completion history', async () => {
      const res = await request(app)
        .get('/api/tasks/history')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.tasks).toBeDefined();
      expect(res.body.count).toBeGreaterThan(0);
    });
  });
});
