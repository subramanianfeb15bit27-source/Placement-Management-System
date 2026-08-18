import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const StudentRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrollmentNumber: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  });
  const [validationError, setValidationError] = useState('');
  const { register, error, loading, setError } = useAuth();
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
    const { name, email, enrollmentNumber, password, confirmPassword } = formData;

    if (!name || !email || !enrollmentNumber || !password || !confirmPassword) {
      setValidationError('Please fill in all mandatory fields.');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters long.');
      return;
    }

    const payload = {
      name,
      email,
      enrollmentNumber,
      password,
      role: 'student',
    };

    const result = await register(payload);
    if (result.success) {
      navigate('/student-dashboard');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Student Registration</h2>
          <p>Create an account to participate in campus placements</p>
        </div>

        <ErrorMessage message={validationError || error} />

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">College Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="e.g. john.doe@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="enrollmentNumber">Enrollment Number</label>
            <input
              type="text"
              id="enrollmentNumber"
              name="enrollmentNumber"
              className="form-input"
              placeholder="e.g. ENG2026001"
              value={formData.enrollmentNumber}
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
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="form-input"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Register as Student'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already registered? <Link to="/student-login">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentRegister;