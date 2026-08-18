import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import DashboardCard from '../../components/DashboardCard';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    metrics: {
      totalStudents: 0,
      totalCompanies: 0,
      activeJobs: 0,
      placedStudents: 0,
    },
    applicationStats: [],
  });

  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/admin/dashboard-stats');
      if (res.data?.data) {
        setStats(res.data.data);
      }
    } catch (err) {
      setError('Failed to fetch placement analytics. Please verify server connectivity.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  if (loading) return <Loading message="Loading placement officer analytics..." />;

  const { metrics, applicationStats } = stats;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-welcome">
        <div>
          <h1>Placement Officer Dashboard</h1>
          <p className="text-muted">Real-time enterprise recruitment metrics and student application analytics.</p>
        </div>
        <div className="dashboard-quick-actions">
          <Link to="/admin/jobs/new" className="btn btn-primary btn-sm">
            + Post New Job
          </Link>
          <Link to="/admin/companies/new" className="btn btn-admin btn-sm">
            + Add Company
          </Link>
        </div>
      </div>

      <ErrorMessage message={error} onRetry={fetchDashboardStats} />

      <div className="dashboard-grid mt-3">
        <DashboardCard
          title="Total Students"
          value={metrics.totalStudents || 0}
          subtitle="Registered candidates"
          badgeText="Active Portal Users"
          badgeType="info"
        />
        <DashboardCard
          title="Partner Companies"
          value={metrics.totalCompanies || 0}
          subtitle="Enterprise recruiters"
          badgeText="Verified"
          badgeType="primary"
        />
        <DashboardCard
          title="Active Job Openings"
          value={metrics.activeJobs || 0}
          subtitle="Currently hiring on campus"
          badgeText="Open Positions"
          badgeType="warning"
        />
        <DashboardCard
          title="Placed Students"
          value={metrics.placedStudents || 0}
          subtitle="Final offers secured"
          badgeText="Success Rate"
          badgeType="success"
        />
      </div>

      <div className="admin-analytics-section mt-4">
        <div className="grid-2-cols">
          <div className="card analytics-card">
            <h3>Application Status Breakdown</h3>
            <p className="text-muted text-sm">Distribution of student applications across recruitment rounds.</p>
            <div className="status-bars-list mt-3">
              {applicationStats && applicationStats.length > 0 ? (
                applicationStats.map((item) => (
                  <div key={item._id} className="status-bar-item">
                    <div className="status-bar-label">
                      <span>{item._id || 'Pending'}</span>
                      <span className="font-bold">{item.count}</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${Math.min(100, item.count * 15)}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted mt-2">No application data recorded yet.</p>
              )}
            </div>
          </div>

          <div className="card admin-links-card">
            <h3>Administrative Management Modules</h3>
            <p className="text-muted text-sm">Select a module to manage campus placement workflows.</p>
            <div className="module-links-grid mt-3">
              <Link to="/admin/companies" className="module-link-box">
                <h4>🏢 Manage Companies</h4>
                <p>Add, edit, or remove recruiting partner companies.</p>
              </Link>
              <Link to="/admin/jobs" className="module-link-box">
                <h4>📋 Manage Job Postings</h4>
                <p>Create job opportunities and define CGPA eligibility criteria.</p>
              </Link>
              <Link to="/admin/students" className="module-link-box">
                <h4>🎓 Student Roster & Eligibility</h4>
                <p>Review student academic records and control portal permissions.</p>
              </Link>
              <Link to="/admin/interviews" className="module-link-box">
                <h4>📅 Schedule Interviews</h4>
                <p>Schedule technical and HR rounds for shortlisted candidates.</p>
              </Link>
              <Link to="/admin/notifications" className="module-link-box">
                <h4>📢 Broadcast Notifications</h4>
                <p>Send system-wide alerts to students regarding placement schedules.</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;