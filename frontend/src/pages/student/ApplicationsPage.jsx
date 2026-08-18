import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchApplications = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/applications/my-applications');
      setApplications(res.data.data?.applications || []);
    } catch (err) {
      setError('Failed to fetch your applications history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const getStatusBadgeType = (status) => {
    switch (status) {
      case 'Selected':
        return 'success';
      case 'Interviewing':
      case 'Shortlisted':
        return 'info';
      case 'Rejected':
        return 'danger';
      default:
        return 'warning';
    }
  };

  if (loading) return <Loading message="Loading applications..." />;

  return (
    <div className="applications-page">
      <div className="page-header">
        <h1>My Applications</h1>
        <p className="text-muted">Track the recruitment progress of all roles you have applied for.</p>
      </div>

      <ErrorMessage message={error} onRetry={fetchApplications} />

      {applications.length > 0 ? (
        <div className="table-responsive mt-3">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Job Role</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Current Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => {
                const jobTitle = typeof app.job === 'object' ? app.job.title : 'Position';
                const companyObj =
                  typeof app.job === 'object' && typeof app.job.company === 'object'
                    ? app.job.company
                    : null;
                const companyName = companyObj ? companyObj.name : 'Recruiting Partner';
                const appliedDate = app.appliedAt
                  ? new Date(app.appliedAt).toLocaleDateString()
                  : 'Recent';

                return (
                  <tr key={app._id}>
                    <td className="font-semibold">{jobTitle}</td>
                    <td>{companyName}</td>
                    <td>{appliedDate}</td>
                    <td>
                      <span className={`badge badge-${getStatusBadgeType(app.status)}`}>
                        {app.status || 'Pending'}
                      </span>
                    </td>
                    <td>
                      {typeof app.job === 'object' && app.job._id && (
                        <Link to={`/jobs/${app.job._id}`} className="btn btn-outline btn-sm">
                          View Job
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state-card mt-3">
          <h3>No Applications Submitted Yet</h3>
          <p className="text-muted">You haven't applied to any job openings on the campus portal.</p>
          <Link to="/jobs" className="btn btn-primary mt-2">
            Browse Job Postings
          </Link>
        </div>
      )}
    </div>
  );
};

export default ApplicationsPage;