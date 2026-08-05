const express = require('express');
const router = express.Router();
const {
  markAttendance,
  getAttendance,
  updateAttendance,
  getTodayAttendance
} = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(adminOnly);

router.post('/', markAttendance);
router.get('/', getAttendance);
router.get('/today', getTodayAttendance);
router.put('/:id', updateAttendance);

module.exports = router;