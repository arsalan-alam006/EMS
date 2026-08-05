const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Employee = require('../models/Employee');

exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Try to find admin first
      let user = await Admin.findById(decoded.id).select('-password');
      
      if (user) {
        req.user = user.toObject();
        req.user.userType = 'admin';
        req.admin = user; // Add this for backward compatibility
      } else {
        // Try to find employee
        user = await Employee.findById(decoded.id).select('-password').populate('department');
        if (user) {
          req.user = user.toObject();
          req.user.userType = 'employee';
        }
      }
      
      if (req.user) {
        next();
      } else {
        res.status(401).json({ message: 'Not authorized, user not found' });
      }
    } catch (error) {
      console.error('Auth middleware error:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};