import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const InterviewManagement = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scheduling, setScheduling] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    applicationId: '',
    interviewType: 'Technical',
    roundNumber: 1,
    scheduledDate: '',
    meetingLink: '',
    interviewerName: 'Senior Tech Lead',
  });

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const res = await api.get('/applications');
        setApplications(res.data.data?.applications || []);
      } catch (err) {
        setError('Could not load pending applications for scheduling.');
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setScheduling(true);
    setError(null);
    setSuccessMsg('');

    if (!formData.applicationId || !formData.scheduledDate) {
      setError('Please select an Application and specify the Interview Date & Time.');
      setScheduling(false);
      return;
    }

    try {
      await api.post('/interviews/schedule', {
        applicationId: formData.applicationId,
        interviewType: formData.interviewType,
        roundNumber: Number(formData.roundNumber),
        scheduledDate: new Date(formData.scheduledDate).toISOString(),
        meetingLink: formData.meetingLink,
        interviewerName: formData.interviewerName,
      });
      setSuccessMsg('Interview successfully scheduled! The candidate has been notified.');
      setFormData({
        applicationId: '',
        interviewType: 'Technical',
        roundNumber: 1,
        scheduledDate: '',
        meetingLink: '',
        interviewerName: 'Senior Tech Lead',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to schedule interview round.');
    } finally {
      setScheduling(false);
    }
  };

  if (loading) return <Loading message="Loading candidate application roster..." />;

  return (
    <div className="admin-interviews-page">
      <div className="page-header">
        <h1>Schedule Interview Sessions</h1>
        <p className="text-muted">Assign technical and HR interview slots for submitted student applications.</p>
      </div>

      <ErrorMessage message={error} />
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="card admin-form-card mt-3">
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="applicationId">Select Candidate Application *</label>
            <select
              id="applicationId"
              name="applicationId"
              className="form-input"
              value={formData.applicationId}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose an Application --</option>
              {applications.map((app) => {
                const studentName = typeof app.student === 'object' ? app.student.name : 'Candidate';
                const jobTitle = typeof app.job === 'object' ? app.job.title : 'Position';
                return (
                  <option key={app._id} value={app._id}>
                    {studentName} - {jobTitle} (Status: {app.status || 'Pending'})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="interviewType">Interview Round Type</label>
              <select
                id="interviewType"
                name="interviewType"
                className="form-input"
                value={formData.interviewType}
                onChange={handleChange}
              >
                <option value="Technical">Technical Round</option>
                <option value="HR">HR / Managerial Round</option>
                <option value="Aptitude">Aptitude Test</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="roundNumber">Round Number</label>
              <input
                type="number"
                min="1"
                max="5"
                id="roundNumber"
                name="roundNumber"
                className="form-input"
                value={formData.roundNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid-2-cols">
            <div className="form-group">
              <label htmlFor="scheduledDate">Scheduled Date & Time *</label>
              <input
                type="datetime-local"
                id="scheduledDate"
                name="scheduledDate"
                className="form-input"
                value={formData.scheduledDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="interviewerName">Interviewer Name / Panel</label>
              <input
                type="text"
                id="interviewerName"
                name="interviewerName"
                className="form-input"
                placeholder="e.g. Senior Tech Lead"
                value={formData.interviewerName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="meetingLink">Virtual Meeting URL (Google Meet / Zoom)</label>
            <input
              type="url"
              id="meetingLink"
              name="meetingLink"
              className="form-input"
              placeholder="https://meet.google.com/xyz-abc-def"
              value={formData.meetingLink}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block mt-3" disabled={scheduling}>
            {scheduling ? 'Scheduling Session...' : 'Confirm & Schedule Interview'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default InterviewManagement;