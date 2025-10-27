import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, isLoading } = useContext(AuthContext);
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1b2e]">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate 
        to="/login" 
        replace 
        state={{ 
          from: location,
          message: 'Please login to access the admin panel' 
        }} 
      />
    );
  }

  if (user.role !== 'admin') {
    return (
      <Navigate 
        to="/dashboard" 
        replace 
        state={{ 
          message: 'Access denied. Admin privileges required.' 
        }} 
      />
    );
  }

  return children;
};

export default AdminRoute;
