const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  completeTask,
  getTaskHistory
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { validateTask } = require('../middleware/validation');

// Protected routes
router.get('/', protect, getTasks);
router.get('/:id', protect, getTask);
router.post('/', protect, validateTask, createTask);
router.post('/:id/complete', protect, completeTask);
router.get('/history', protect, getTaskHistory);

module.exports = router;
