const Leave = require('../models/Leave');
const Employee = require('../models/Employee');
const Admin = require('../models/Admin');
const Notification = require('../models/Notification');

exports.createLeave = async (req, res) => {
  try {
    const leaveData = { ...req.body };
    
    // If employee is creating leave, use their ID
    if (req.user.userType === 'employee') {
      leaveData.employee = req.user._id;
    }
    
    const leave = await Leave.create(leaveData);
    const populatedLeave = await Leave.findById(leave._id)
      .populate('employee', 'name email department position');
    
    // Create notification for all admins
    const admins = await Admin.find();
    for (const admin of admins) {
      await Notification.create({
        recipient: admin._id,
        recipientModel: 'Admin',
        type: 'leave_request',
        title: 'New Leave Request',
        message: `${populatedLeave.employee.name} has requested ${populatedLeave.leaveType} leave`,
        relatedId: leave._id
      });
    }
    
    res.status(201).json(populatedLeave);
  } catch (error) {
    console.error('Create leave error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Only admin can update leave status
    if (req.user.userType !== 'admin') {
      return res.status(403).json({ message: 'Only admin can approve/reject leaves' });
    }
    
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('employee');
    
    if (leave) {
      // Update employee leave status
      if (status === 'approved') {
        await Employee.findByIdAndUpdate(leave.employee._id, { 
          leaveStatus: 'on-leave' 
        });
        
        // Create notification for employee
        await Notification.create({
          recipient: leave.employee._id,
          recipientModel: 'Employee',
          type: 'leave_approved',
          title: 'Leave Approved',
          message: `Your ${leave.leaveType} leave request has been approved`,
          relatedId: leave._id
        });
      } else if (status === 'rejected') {
        await Employee.findByIdAndUpdate(leave.employee._id, { 
          leaveStatus: 'active' 
        });
        
        // Create notification for employee
        await Notification.create({
          recipient: leave.employee._id,
          recipientModel: 'Employee',
          type: 'leave_rejected',
          title: 'Leave Rejected',
          message: `Your ${leave.leaveType} leave request has been rejected`,
          relatedId: leave._id
        });
      }
      
      res.json(leave);
    } else {
      res.status(404).json({ message: 'Leave request not found' });
    }
  } catch (error) {
    console.error('Update leave status error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const { status } = req.query;
    
    let query = {};
    
    // If employee, show only their leaves
    if (req.user.userType === 'employee') {
      query.employee = req.user._id;
    }
    
    if (status) {
      query.status = status;
    }

    const leaves = await Leave.find(query)
      .populate('employee', 'name email department position')
      .sort({ createdAt: -1 });

    res.json(leaves);
  } catch (error) {
    console.error('Get leaves error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndDelete(req.params.id);
    
    if (leave) {
      res.json({ message: 'Leave request deleted successfully' });
    } else {
      res.status(404).json({ message: 'Leave request not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};