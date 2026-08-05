const { body, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin validation rules
exports.adminValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

// Employee validation rules
exports.employeeValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('position').notEmpty().withMessage('Position is required'),
  body('salary').isNumeric().withMessage('Salary must be a number')
];

// Department validation rules
exports.departmentValidation = [
  body('name').notEmpty().withMessage('Department name is required')
];

// Attendance validation rules
exports.attendanceValidation = [
  body('employee').notEmpty().withMessage('Employee is required'),
  body('date').notEmpty().withMessage('Date is required'),
  body('status').isIn(['present', 'absent', 'half-day', 'late']).withMessage('Invalid status')
];

// Salary validation rules
exports.salaryValidation = [
  body('employee').notEmpty().withMessage('Employee is required'),
  body('month').notEmpty().withMessage('Month is required'),
  body('year').isNumeric().withMessage('Year must be a number'),
  body('basicSalary').isNumeric().withMessage('Basic salary must be a number'),
  body('netSalary').isNumeric().withMessage('Net salary must be a number')
];

// Leave validation rules
exports.leaveValidation = [
  body('employee').notEmpty().withMessage('Employee is required'),
  body('leaveType').isIn(['sick', 'casual', 'annual', 'unpaid']).withMessage('Invalid leave type'),
  body('fromDate').notEmpty().withMessage('From date is required'),
  body('toDate').notEmpty().withMessage('To date is required'),
  body('reason').notEmpty().withMessage('Reason is required')
];