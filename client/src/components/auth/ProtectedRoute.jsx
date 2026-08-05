import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly, employeeOnly }) => {
  const { isAuthenticated, isAdmin, isEmployee, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  if (adminOnly && !isAdmin) {
    return <Navigate to="/employee-dashboard" replace />;
  }

  if (employeeOnly && !isEmployee) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;