import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EmployeeProvider } from './context/EmployeeContext';
import LandingPage from './components/landing/LandingPage';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import EmployeeDashboardLayout from './components/employees/EmployeeDashboardLayout';
import Dashboard from './components/dashboard/Dashboard';
import EmployeeList from './components/employees/EmployeeList';
import DepartmentList from './components/departments/DepartmentList';
import AttendancePanel from './components/attendance/AttendancePanel';
import AttendanceReport from './components/attendance/AttendanceReport';
import SalaryPanel from './components/salary/SalaryPanel';
import LeavePanel from './components/leaves/LeavePanel';
import Settings from './components/settings/Settings';
import AdminPanel from './components/admin/AdminPanel';
import AttritionPanel from './components/attrition/AttritionPanel';

// Employee Dashboard Components
import EmployeeDashboard from './components/employees/EmployeeDashboard';
import EmployeeProfile from './components/employees/EmployeeProfile';
import EmployeeLeaves from './components/employees/EmployeeLeaves';
import EmployeeSalary from './components/employees/EmployeeSalary';
import EmployeeSettings from './components/employees/EmployeeSettings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EmployeeProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Dashboard Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute adminOnly>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="employees" element={<EmployeeList />} />
              <Route path="departments" element={<DepartmentList />} />
              <Route path="attrition" element={<AttritionPanel />} />
              <Route path="leaves" element={<LeavePanel />} />
              <Route path="salary" element={<SalaryPanel />} />
              <Route path="attendance" element={<AttendancePanel />} />
              <Route path="attendance-report" element={<AttendanceReport />} />
              <Route path="admin-management" element={<AdminPanel />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Employee Dashboard Routes */}
            <Route
              path="/employee-dashboard"
              element={
                <ProtectedRoute employeeOnly>
                  <EmployeeDashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<EmployeeDashboard />} />
              <Route path="profile" element={<EmployeeProfile />} />
              <Route path="leaves" element={<EmployeeLeaves />} />
              <Route path="salary" element={<EmployeeSalary />} />
              <Route path="settings" element={<EmployeeSettings />} />
            </Route>

            {/* 404 Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </EmployeeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;