const express = require('express');
const router = express.Router();
const { 
  signup, 
  login, 
  getProfile, 
  updateProfile, 
  addAdmin,
  checkAdminExists 
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

// Public routes
router.get('/check-admin-exists', checkAdminExists);
router.post('/signup', signup);
router.post('/login', login);

// Protected routes - Only admins can add new admins
router.post('/add-admin', protect, adminOnly, addAdmin);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;