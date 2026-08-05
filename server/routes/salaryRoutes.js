const express = require('express');
const router = express.Router();
const {
  createSalary,
  getSalaries,
  updateSalary,
  deleteSalary
} = require('../controllers/salaryController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

router.use(protect);

// Employees can view their own salaries
router.get('/', getSalaries);

// Only admin can create, update, delete
router.post('/', adminOnly, createSalary);
router.put('/:id', adminOnly, updateSalary);
router.delete('/:id', adminOnly, deleteSalary);

module.exports = router;