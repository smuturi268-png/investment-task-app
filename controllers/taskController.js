const Task = require('../models/Task');
const User = require('../models/User');
const Payment = require('../models/Payment');

// @desc    Get all available tasks for current user
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    const user = req.user;
    let query = {};

    // Interns can only see tasks where availableToInterns is true
    if (!user.internshipCompleted) {
      query.availableToInterns = true;
    } else {
      // Regular users see tasks within their level range
      query.$or = [
        { minLevel: { $lte: user.currentLevel }, maxLevel: { $gte: user.currentLevel } },
        { availableToInterns: true }
      ];
    }

    query.status = 'open';

    const tasks = await Task.find(query).sort({ priority: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Create new task (Admin only)
// @route   POST /api/tasks
// @access  Private/Admin
exports.createTask = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Complete a task
// @route   POST /api/tasks/:id/complete
// @access  Private
exports.completeTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user._id;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Check if user is eligible
    const user = await User.findById(userId);
    if (!user.internshipCompleted && !task.availableToInterns) {
      return res.status(403).json({ error: 'You are not eligible for this task yet' });
    }

    if (user.currentLevel < task.minLevel || user.currentLevel > task.maxLevel) {
      return res.status(403).json({ error: 'Your level does not match this task requirements' });
    }

    // Check if already completed
    if (task.completedBy.includes(userId)) {
      return res.status(400).json({ error: 'You have already completed this task' });
    }

    // Update task
    task.completedSlots += 1;
    task.completedBy.push(userId);
    if (task.completedSlots >= task.totalSlots) {
      task.status = 'completed';
    }
    await task.save();

    // Create payment record
    const payment = await Payment.create({
      userId,
      taskId,
      type: 'task-completion',
      amount: task.paymentAmount,
      status: 'completed',
      description: `Completed task: ${task.title}`,
      paymentMethod: 'internal-balance'
    });

    // Update user balance and earnings
    user.currentBalance += task.paymentAmount;
    user.totalEarnings += task.paymentAmount;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Task completed successfully',
      earnings: task.paymentAmount,
      newBalance: user.currentBalance,
      payment
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get user's task history
// @route   GET /api/tasks/history
// @access  Private
exports.getTaskHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const tasks = await Task.find({ completedBy: userId }).sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
