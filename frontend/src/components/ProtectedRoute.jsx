import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';
import Loading from './Loading';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loading message="Checking authentication..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/student-login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to default role dashboard if unauthorized for this route
    if (user?.role === ROLES.ADMIN) {
      return <Navigate to="/admin-dashboard" replace />;
    }
    return <Navigate to="/student-dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;