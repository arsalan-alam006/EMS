import React, { createContext, useState, useContext, useEffect } from 'react';
import { tokenService } from '../utils/tokenService';
import api from '../utils/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const storedUser = tokenService.getUser();
    const token = tokenService.getToken();
    
    if (storedUser && token) {
      setUser(storedUser);
      console.log('Loaded user from storage:', storedUser); // Debug log
    }
    setLoading(false);
  };

  const login = async (email, password, userType) => {
    try {
      const response = await api.post('/auth/login', { email, password, userType });
      const { token, refreshToken, ...userData } = response.data;
      
      console.log('Login response:', userData); // Debug log
      
      tokenService.setToken(token);
      tokenService.setUser(userData);
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error.response?.data);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await api.post('/auth/signup', { name, email, password });
      const { token, refreshToken, ...userData } = response.data;
      
      console.log('Signup response:', userData); // Debug log
      
      tokenService.setToken(token);
      tokenService.setUser(userData);
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Signup error:', error.response?.data);
      return {
        success: false,
        message: error.response?.data?.message || 'Signup failed'
      };
    }
  };

  const logout = () => {
    tokenService.logout();
    setUser(null);
  };

  const updateProfile = async (data) => {
    try {
      const response = await api.put('/auth/profile', data);
      tokenService.setUser(response.data);
      setUser(response.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Update failed'
      };
    }
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.userType === 'admin',
    isEmployee: user?.userType === 'employee'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};