const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getDashboard,
  completeInternship,
  getEarnings
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/dashboard', protect, getDashboard);
router.get('/earnings', protect, getEarnings);
router.post('/complete-internship', protect, completeInternship);

module.exports = router;
