import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          PlacementPortal
        </Link>
        <div className="navbar-links">
          {isAuthenticated ? (
            <>
              {user?.role === ROLES.ADMIN ? (
                <>
                  <Link to="/admin-dashboard" className="nav-link">
                    Dashboard
                  </Link>
                  <Link to="/admin/companies" className="nav-link">
                    Companies
                  </Link>
                  <Link to="/admin/jobs" className="nav-link">
                    Jobs
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/student-dashboard" className="nav-link">
                    Dashboard
                  </Link>
                  <Link to="/jobs" className="nav-link">
                    Browse Jobs
                  </Link>
                  <Link to="/my-applications" className="nav-link">
                    My Applications
                  </Link>
                </>
              )}
              <div className="user-profile-badge">
                <span className="user-name">{user?.name}</span>
                <span className="user-role-pill">{user?.role}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/student-login" className="nav-link">
                Student Login
              </Link>
              <Link to="/student-register" className="nav-link">
                Register
              </Link>
              <Link to="/admin-login" className="btn btn-primary btn-sm">
                Admin Portal
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;