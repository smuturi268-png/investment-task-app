const express = require('express');
const router = express.Router();
const {
  getPaymentHistory,
  upgradeLevel,
  requestWithdrawal,
  getConfig
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');
const { validateLevelUpgrade } = require('../middleware/validation');

// Public routes
router.get('/config', getConfig);

// Protected routes
router.get('/history', protect, getPaymentHistory);
router.post('/upgrade-level', protect, validateLevelUpgrade, upgradeLevel);
router.post('/withdraw', protect, requestWithdrawal);

module.exports = router;
