const Admin = require('../models/Admin');
const Employee = require('../models/Employee');
const { generateToken, generateRefreshToken } = require('../utils/generateToken');

// Check if any admin exists in database
exports.checkAdminExists = async (req, res) => {
  try {
    const adminCount = await Admin.countDocuments();
    res.json({ adminExists: adminCount > 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Public signup - Only available when no admin exists
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if any admin already exists
    const adminCount = await Admin.countDocuments();
    if (adminCount > 0) {
      return res.status(403).json({ message: 'Signup is disabled. Please contact administrator.' });
    }

    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await Admin.create({ name, email, password, role: 'super-admin' });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        userType: 'admin',
        token: generateToken(admin._id),
        refreshToken: generateRefreshToken(admin._id)
      });
    }
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Add admin by existing admin
exports.addAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await Admin.create({ name, email, password });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        userType: 'admin',
        message: 'Admin added successfully'
      });
    }
  } catch (error) {
    console.error('Add admin error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    if (userType === 'admin') {
      // Admin login
      const admin = await Admin.findOne({ email });

      if (admin && (await admin.matchPassword(password))) {
        res.json({
          _id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          userType: 'admin',
          token: generateToken(admin._id),
          refreshToken: generateRefreshToken(admin._id)
        });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
    } else if (userType === 'employee') {
      // Employee login
      const employee = await Employee.findOne({ email }).populate('department', 'name');

      if (employee && (await employee.matchPassword(password))) {
        res.json({
          _id: employee._id,
          name: employee.name,
          email: employee.email,
          phone: employee.phone,
          department: employee.department,
          position: employee.position,
          salary: employee.salary,
          joinDate: employee.joinDate,
          status: employee.status,
          leaveStatus: employee.leaveStatus,
          role: 'employee',
          userType: 'employee',
          token: generateToken(employee._id),
          refreshToken: generateRefreshToken(employee._id)
        });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
    } else {
      res.status(400).json({ message: 'Invalid user type' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    if (req.user.userType === 'admin') {
      const admin = await Admin.findById(req.user._id).select('-password');
      res.json({ ...admin.toObject(), userType: 'admin' });
    } else {
      const employee = await Employee.findById(req.user._id).select('-password').populate('department');
      res.json({ ...employee.toObject(), userType: 'employee' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    if (req.user.userType === 'admin') {
      const admin = await Admin.findById(req.user._id);

      if (admin) {
        admin.name = req.body.name || admin.name;
        admin.email = req.body.email || admin.email;
        
        if (req.body.password) {
          admin.password = req.body.password;
        }

        const updatedAdmin = await admin.save();

        res.json({
          _id: updatedAdmin._id,
          name: updatedAdmin.name,
          email: updatedAdmin.email,
          role: updatedAdmin.role,
          userType: 'admin'
        });
      }
    } else {
      const employee = await Employee.findById(req.user._id);

      if (employee) {
        employee.name = req.body.name || employee.name;
        employee.email = req.body.email || employee.email;
        employee.phone = req.body.phone || employee.phone;
        
        if (req.body.password) {
          employee.password = req.body.password;
        }

        const updatedEmployee = await employee.save();

        res.json({
          _id: updatedEmployee._id,
          name: updatedEmployee.name,
          email: updatedEmployee.email,
          phone: updatedEmployee.phone,
          userType: 'employee'
        });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};