const express = require('express');
const router = express.Router();
const {
  createLeave,
  getAllLeaves,
  updateLeaveStatus,
  deleteLeave
} = require('../controllers/leaveController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

// Protect all routes
router.use(protect);

// Employees can create and view their own leaves
router.post('/', createLeave);
router.get('/', getAllLeaves);

// Only admin can update leave status
router.put('/:id/status', adminOnly, updateLeaveStatus);
router.delete('/:id', adminOnly, deleteLeave);

module.exports = router;