const User = require('../models/User');
const Task = require('../models/Task');
const Payment = require('../models/Payment');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, emailNotifications, profilePicture } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        firstName: firstName || user.firstName,
        lastName: lastName || user.lastName,
        phone: phone || user.phone,
        profilePicture: profilePicture || user.profilePicture,
        emailNotifications: emailNotifications !== undefined ? emailNotifications : user.emailNotifications,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get user dashboard
// @route   GET /api/users/dashboard
// @access  Private
exports.getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    // Get user's completed tasks count
    const completedTasksCount = await Task.countDocuments({
      completedBy: user._id
    });

    // Get pending payments
    const pendingPayments = await Payment.find({
      userId: user._id,
      status: 'pending'
    });

    // Get recent earnings
    const recentEarnings = await Payment.find({
      userId: user._id,
      status: 'completed',
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    }).sort({ createdAt: -1 }).limit(5);

    // Calculate stats
    const totalRecentEarnings = recentEarnings.reduce((sum, payment) => sum + payment.amount, 0);

    // Check internship status
    const internshipDaysRemaining = user.internshipCompleted ? 0 : 4; // Simplified
    if (!user.internshipCompleted && user.internshipStartDate) {
      const daysElapsed = Math.floor((Date.now() - user.internshipStartDate) / (1000 * 60 * 60 * 24));
      internshipDaysRemaining = Math.max(0, 4 - daysElapsed);
    }

    res.status(200).json({
      success: true,
      dashboard: {
        user: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          level: user.currentLevel,
          referralCode: user.referralCode
        },
        financials: {
          currentBalance: user.currentBalance,
          totalEarnings: user.totalEarnings,
          withdrawnAmount: user.withdrawnAmount,
          referralBonusEarned: user.referralBonusEarned
        },
        stats: {
          completedTasks: completedTasksCount,
          totalReferrals: user.totalReferrals,
          recentEarnings: totalRecentEarnings,
          pendingPayments: pendingPayments.length
        },
        internship: {
          completed: user.internshipCompleted,
          daysRemaining: internshipDaysRemaining
        },
        recentTransactions: recentEarnings
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Complete internship
// @route   POST /api/users/complete-internship
// @access  Private
exports.completeInternship = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user.internshipCompleted) {
      return res.status(400).json({ error: 'Internship already completed' });
    }

    // Check if 4 days have passed (simplified check)
    if (user.internshipStartDate) {
      const daysElapsed = Math.floor((Date.now() - user.internshipStartDate) / (1000 * 60 * 60 * 24));
      if (daysElapsed < 4) {
        return res.status(400).json({ 
          error: `Please wait ${4 - daysElapsed} more day(s) to complete internship` 
        });
      }
    }

    user.internshipCompleted = true;
    user.internshipCompletionDate = new Date();
    user.currentLevel = 1; // Set to level 1 after internship
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Internship completed successfully! You can now complete paid tasks.',
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get user's earnings summary
// @route   GET /api/users/earnings
// @access  Private
exports.getEarnings = async (req, res) => {
  try {
    const userId = req.user._id;
    const { period = '30' } = req.query; // days

    const daysAgo = Math.floor(Date.now() - period * 24 * 60 * 60 * 1000);

    const earnings = await Payment.find({
      userId,
      type: 'task-completion',
      status: 'completed',
      createdAt: { $gte: new Date(daysAgo) }
    }).sort({ createdAt: -1 });

    const totalEarnings = earnings.reduce((sum, payment) => sum + payment.amount, 0);

    // Group by day
    const byDay = {};
    earnings.forEach(payment => {
      const day = payment.createdAt.toISOString().split('T')[0];
      if (!byDay[day]) byDay[day] = { count: 0, total: 0 };
      byDay[day].count += 1;
      byDay[day].total += payment.amount;
    });

    res.status(200).json({
      success: true,
      period: `${period} days`,
      totalEarnings,
      transactionCount: earnings.length,
      averagePerDay: earnings.length > 0 ? (totalEarnings / Object.keys(byDay).length).toFixed(2) : 0,
      byDay,
      transactions: earnings
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
