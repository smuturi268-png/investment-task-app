const express = require('express');
const router = express.Router();
const {
  getMyReferrals,
  getBonusHistory,
  generateReferralLink,
  completeReferral,
  trackReferral
} = require('../controllers/referralController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/track', trackReferral);

// Protected routes
router.get('/my-referrals', protect, getMyReferrals);
router.get('/bonus-history', protect, getBonusHistory);
router.post('/generate', protect, generateReferralLink);
router.post('/:referralId/complete', protect, completeReferral);

module.exports = router;
