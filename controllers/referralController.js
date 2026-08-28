const User = require('../models/User');
const Referral = require('../models/Referral');
const Payment = require('../models/Payment');
const crypto = require('crypto');

// @desc    Get user's referrals
// @route   GET /api/referrals/my-referrals
// @access  Private
exports.getMyReferrals = async (req, res) => {
  try {
    const userId = req.user._id;
    const referrals = await Referral.find({ referrerId: userId })
      .populate('referredUserId', 'email firstName lastName currentLevel')
      .sort({ referralDate: -1 });

    const stats = {
      totalReferrals: referrals.length,
      activeReferrals: referrals.filter(r => r.status === 'active').length,
      completedReferrals: referrals.filter(r => r.bonusStatus === 'completed').length,
      totalBonusEarned: referrals.reduce((sum, r) => sum + (r.bonusStatus === 'completed' ? r.bonusAmount : 0), 0)
    };

    res.status(200).json({
      success: true,
      stats,
      referrals
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get referral bonus history
// @route   GET /api/referrals/bonus-history
// @access  Private
exports.getBonusHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const bonuses = await Payment.find({
      userId,
      type: 'referral-bonus',
      status: 'completed'
    }).sort({ completedAt: -1 });

    const totalBonusEarned = bonuses.reduce((sum, bonus) => sum + bonus.amount, 0);

    res.status(200).json({
      success: true,
      totalBonusEarned,
      count: bonuses.length,
      bonuses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Generate referral link/code
// @route   POST /api/referrals/generate
// @access  Private
exports.generateReferralLink = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.referralCode) {
      user.referralCode = crypto.randomBytes(4).toString('hex').toUpperCase();
      await user.save();
    }

    const referralLink = `${process.env.APP_URL || 'http://localhost:3000'}/register?ref=${user.referralCode}`;

    res.status(200).json({
      success: true,
      referralCode: user.referralCode,
      referralLink
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Complete referral (when referred user reaches certain milestone)
// @route   POST /api/referrals/:referralId/complete
// @access  Private
exports.completeReferral = async (req, res) => {
  try {
    const { referralId } = req.params;

    const referral = await Referral.findById(referralId);
    if (!referral) {
      return res.status(404).json({ error: 'Referral not found' });
    }

    if (referral.bonusStatus === 'completed') {
      return res.status(400).json({ error: 'Bonus already completed' });
    }

    // Get referral user info to determine bonus amount
    const referredUser = await User.findById(referral.referredUserId);
    const referrer = await User.findById(referral.referrerId);

    // Calculate bonus based on referred user's level
    const referralBonusPercentage = process.env.REFERRAL_BONUS_PERCENTAGE || 10;
    const bonusAmount = Math.round((referral.bonusAmount * (referralBonusPercentage / 100)) * 100) / 100;

    // Create payment for referrer
    const payment = await Payment.create({
      userId: referral.referrerId,
      referralId: referral._id,
      type: 'referral-bonus',
      amount: bonusAmount,
      status: 'completed',
      paymentMethod: 'internal-balance',
      description: `Referral bonus from ${referredUser.firstName} ${referredUser.lastName}`,
      completedAt: new Date()
    });

    // Update referral
    referral.bonusStatus = 'completed';
    referral.completionDate = new Date();
    referral.referredUserLevel = referredUser.currentLevel;
    await referral.save();

    // Update referrer balance
    referrer.currentBalance += bonusAmount;
    referrer.referralBonusEarned += bonusAmount;
    referrer.totalReferrals = (await Referral.countDocuments({ referrerId: referrer._id, bonusStatus: 'completed' }));
    await referrer.save();

    res.status(200).json({
      success: true,
      message: 'Referral bonus credited',
      payment,
      bonusAmount,
      referrerNewBalance: referrer.currentBalance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Track referral when user registers with code
// @route   POST /api/referrals/track
// @access  Public
exports.trackReferral = async (req, res) => {
  try {
    const { referralCode, newUserId } = req.body;

    if (!referralCode || !newUserId) {
      return res.status(400).json({ error: 'Referral code and user ID required' });
    }

    // Find referrer by code
    const referrer = await User.findOne({ referralCode });
    if (!referrer) {
      return res.status(404).json({ error: 'Invalid referral code' });
    }

    // Create referral record
    const referral = await Referral.create({
      referrerId: referrer._id,
      referredUserId: newUserId,
      referralCode,
      bonusAmount: 5, // Default bonus amount
      bonusStatus: 'pending',
      referralSource: 'code',
      activationDate: new Date()
    });

    // Update referred user's referrer
    const newUser = await User.findByIdAndUpdate(
      newUserId,
      { referredBy: referrer._id },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: 'Referral tracked successfully',
      referral
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
