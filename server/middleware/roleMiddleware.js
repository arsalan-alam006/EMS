exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.userType === 'admin') {
    next();
  } else {
    console.log('Access denied. User:', req.user); // Debug log
    res.status(403).json({ message: 'Access denied. Admin only.' });
  }
};

exports.employeeOnly = (req, res, next) => {
  if (req.user && req.user.userType === 'employee') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Employee only.' });
  }
};