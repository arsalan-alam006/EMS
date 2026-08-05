const Salary = require('../models/Salary');
const Employee = require('../models/Employee');
const Notification = require('../models/Notification');

exports.createSalary = async (req, res) => {
  try {
    const salary = await Salary.create(req.body);
    const populatedSalary = await Salary.findById(salary._id)
      .populate('employee', 'name email department position');
    
    // Create notification for employee
    await Notification.create({
      recipient: req.body.employee,
      recipientModel: 'Employee',
      type: 'salary_added',
      title: 'Salary Processed',
      message: `Your salary for ${req.body.month} ${req.body.year} has been processed`,
      relatedId: salary._id
    });
    
    res.status(201).json(populatedSalary);
  } catch (error) {
    console.error('Create salary error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getSalaries = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    let query = {};
    
    // If employee, show only their salary
    if (req.user.userType === 'employee') {
      query.employee = req.user._id;
    }
    
    if (month) query.month = month;
    if (year) query.year = parseInt(year);

    const salaries = await Salary.find(query)
      .populate('employee', 'name email department position')
      .sort({ year: -1, month: -1 });

    res.json(salaries);
  } catch (error) {
    console.error('Get salaries error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.updateSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('employee');
    
    if (salary) {
      res.json(salary);
    } else {
      res.status(404).json({ message: 'Salary record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    
    if (salary) {
      res.json({ message: 'Salary record deleted successfully' });
    } else {
      res.status(404).json({ message: 'Salary record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};