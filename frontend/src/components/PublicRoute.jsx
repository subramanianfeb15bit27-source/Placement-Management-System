import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';

const PublicRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    if (user?.role === ROLES.ADMIN) {
      return <Navigate to="/admin-dashboard" replace />;
    }
    return <Navigate to="/student-dashboard" replace />;
  }

  return children;
};

export default PublicRoute;