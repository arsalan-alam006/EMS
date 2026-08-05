const Employee = require('../models/Employee');

exports.createEmployee = async (req, res) => {
  try {
    const { password, ...employeeData } = req.body;
    
    // Set default password if not provided
    const employee = await Employee.create({
      ...employeeData,
      password: password || 'employee123' // Default password
    });
    
    // Remove password from response
    const employeeResponse = employee.toObject();
    delete employeeResponse.password;
    
    res.status(201).json(employeeResponse);
  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getAllEmployees = async (req, res) => {
  try {
    const { department } = req.query;
    
    let query = {};
    if (department) {
      query.department = department;
    }
    
    const employees = await Employee.find(query)
      .select('-password')
      .populate('department', 'name');
    res.json(employees);
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .select('-password')
      .populate('department');
    if (employee) {
      res.json(employee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { password, ...updateData } = req.body;
    
    const employee = await Employee.findById(req.params.id);
    
    if (employee) {
      Object.assign(employee, updateData);
      
      if (password) {
        employee.password = password;
      }
      
      await employee.save();
      
      const employeeResponse = employee.toObject();
      delete employeeResponse.password;
      
      res.json(employeeResponse);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    
    if (employee) {
      res.json({ message: 'Employee deleted successfully' });
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};