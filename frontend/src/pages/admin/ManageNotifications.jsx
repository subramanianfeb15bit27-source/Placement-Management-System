import React, { useState } from 'react';
import api from '../../services/api';
import ErrorMessage from '../../components/ErrorMessage';

const ManageNotifications = () => {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    targetAudience: 'All Students',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    setSuccessMsg('');

    if (!formData.title || !formData.message) {
      setError('Both Notification Title and Message content are required.');
      setSending(false);
      return;
    }

    try {
      await api.post('/notifications', formData);
      setSuccessMsg('Notification successfully broadcast to all target recipients!');
      setFormData({ title: '', message: '', targetAudience: 'All Students' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to dispatch notification broadcast.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="manage-notifications-page">
      <div className="page-header">
        <h1>Broadcast System Notifications</h1>
        <p className="text-muted">Send urgent placement announcements and drive schedule alerts.</p>
      </div>

      <ErrorMessage message={error} />
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="card admin-form-card mt-3">
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="title">Notification Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              placeholder="e.g. Google India Aptitude Round Details"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="targetAudience">Target Audience</label>
            <select
              id="targetAudience"
              name="targetAudience"
              className="form-input"
              value={formData.targetAudience}
              onChange={handleChange}
            >
              <option value="All Students">All Registered Students</option>
              <option value="CSE/IT Only">CSE & IT Departments</option>
              <option value="Shortlisted Candidates">Shortlisted Candidates Only</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Announcement Message *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              className="form-input"
              placeholder="Enter the full announcement text, instructions, and dates..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-3" disabled={sending}>
            {sending ? 'Broadcasting Notice...' : 'Send Broadcast Notification'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ManageNotifications;