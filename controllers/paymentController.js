const Payment = require('../models/Payment');
const User = require('../models/User');
const Level = require('../models/Level');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Get user's payment history
// @route   GET /api/payments/history
// @access  Private
exports.getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const payments = await Payment.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Upgrade user level
// @route   POST /api/payments/upgrade-level
// @access  Private
exports.upgradeLevel = async (req, res) => {
  try {
    const { levelNumber, paymentMethodId } = req.body;
    const userId = req.user._id;

    // Validate level
    const newLevel = await Level.findOne({ levelNumber, isActive: true });
    if (!newLevel) {
      return res.status(404).json({ error: 'Level not found' });
    }

    const user = await User.findById(userId);

    // Check if user is trying to downgrade
    if (levelNumber <= user.currentLevel) {
      return res.status(400).json({ error: 'You can only upgrade to a higher level' });
    }

    // Process payment with Stripe
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(newLevel.investmentAmount * 100), // Amount in cents
        currency: 'usd',
        payment_method: paymentMethodId,
        confirm: true
      });

      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({ error: 'Payment failed' });
      }

      // Create payment record
      const payment = await Payment.create({
        userId,
        levelId: newLevel._id,
        type: 'level-upgrade',
        amount: newLevel.investmentAmount,
        status: 'completed',
        paymentMethod: 'stripe',
        transactionId: paymentIntent.id,
        description: `Upgraded to level ${levelNumber}`
      });

      // Update user level
      user.currentLevel = levelNumber;
      await user.save();

      res.status(200).json({
        success: true,
        message: `Successfully upgraded to level ${levelNumber}`,
        user,
        payment
      });
    } catch (stripeError) {
      res.status(400).json({ error: stripeError.message });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Request withdrawal
// @route   POST /api/payments/withdraw
// @access  Private
exports.requestWithdrawal = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (amount <= 0) {
      return res.status(400).json({ error: 'Withdrawal amount must be greater than 0' });
    }

    if (amount > user.currentBalance) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Create withdrawal payment record
    const payment = await Payment.create({
      userId,
      type: 'withdrawal',
      amount,
      status: 'pending',
      description: 'Withdrawal request',
      paymentMethod: 'bank-transfer'
    });

    // Deduct from current balance (it will be restored if withdrawal fails)
    user.currentBalance -= amount;
    user.withdrawnAmount += amount;
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Withdrawal request submitted',
      payment,
      remainingBalance: user.currentBalance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get Stripe publishable key
// @route   GET /api/payments/config
// @access  Public
exports.getConfig = async (req, res) => {
  try {
    res.status(200).json({
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
