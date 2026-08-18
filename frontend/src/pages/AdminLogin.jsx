import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';
import { ROLES } from '../utils/constants';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [validationError, setValidationError] = useState('');
  const { login, error, loading, setError } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setValidationError('');
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setValidationError('Please enter your administrative email and password.');
      return;
    }

    const result = await login(formData.email, formData.password);
    if (result.success) {
      if (result.user.role !== ROLES.ADMIN) {
        setValidationError('Access denied. This portal is strictly for Placement Officers.');
        return;
      }
      navigate('/admin-dashboard');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card admin-auth-card">
        <div className="auth-header">
          <span className="badge badge-admin">Admin Portal</span>
          <h2>Placement Officer Login</h2>
          <p>Manage company profiles, job postings, and student schedules</p>
        </div>

        <ErrorMessage message={validationError || error} />

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="email">Admin Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="e.g. admin@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Enter admin password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-admin btn-block"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Sign In as Placement Officer'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Student? <Link to="/student-login">Go to Student Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;