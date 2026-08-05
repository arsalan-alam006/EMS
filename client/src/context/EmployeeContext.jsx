import React, { createContext, useState, useContext } from 'react';
import api from '../utils/api';

const EmployeeContext = createContext();

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployee must be used within EmployeeProvider');
  }
  return context;
};

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.get('/employees');
      setEmployees(response.data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch employees'
      };
    } finally {
      setLoading(false);
    }
  };

  const createEmployee = async (data) => {
    try {
      const response = await api.post('/employees', data);
      setEmployees([...employees, response.data]);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create employee'
      };
    }
  };

  const updateEmployee = async (id, data) => {
    try {
      const response = await api.put(`/employees/${id}`, data);
      setEmployees(employees.map(emp => emp._id === id ? response.data : emp));
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update employee'
      };
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await api.delete(`/employees/${id}`);
      setEmployees(employees.filter(emp => emp._id !== id));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete employee'
      };
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await api.get('/departments');
      setDepartments(response.data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch departments'
      };
    }
  };

  const createDepartment = async (data) => {
    try {
      const response = await api.post('/departments', data);
      setDepartments([...departments, response.data]);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create department'
      };
    }
  };

  const updateDepartment = async (id, data) => {
    try {
      const response = await api.put(`/departments/${id}`, data);
      setDepartments(departments.map(dept => dept._id === id ? response.data : dept));
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update department'
      };
    }
  };

  const deleteDepartment = async (id) => {
    try {
      await api.delete(`/departments/${id}`);
      setDepartments(departments.filter(dept => dept._id !== id));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete department'
      };
    }
  };

  const value = {
    employees,
    departments,
    loading,
    fetchEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    fetchDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment
  };

  return <EmployeeContext.Provider value={value}>{children}</EmployeeContext.Provider>;
};