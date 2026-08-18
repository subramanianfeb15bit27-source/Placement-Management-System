import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import DashboardCard from '../../components/DashboardCard';
import JobCard from '../../components/JobCard';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalApplications: 0,
    interviewsScheduled: 0,
    activeJobsCount: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [profile, setProfile] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, appsRes, interviewsRes, jobsRes] = await Promise.all([
        api.get('/students/profile'),
        api.get('/applications/my-applications'),
        api.get('/interviews/my-interviews'),
        api.get('/jobs?limit=3'),
      ]);

      const studentProfile = profileRes.data.data.student;
      const myApplications = appsRes.data.data?.applications || [];
      const myInterviews = interviewsRes.data.data?.interviews || [];
      const fetchedJobs = jobsRes.data.data?.jobs || [];

      setProfile(studentProfile);
      setStats({
        totalApplications: myApplications.length,
        interviewsScheduled: myInterviews.length,
        activeJobsCount: jobsRes.data.total || fetchedJobs.length,
      });
      setRecentJobs(fetchedJobs);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) return <Loading message="Loading your dashboard..." />;

  return (
    <div className="student-dashboard">
      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user?.name}!</h1>
          <p className="text-muted">
            Here is your campus placement activity overview.
          </p>
        </div>
        <div>
          <Link to="/profile" className="btn btn-outline btn-sm">
            View Profile
          </Link>
        </div>
      </div>

      <ErrorMessage message={error} onRetry={fetchDashboardData} />

      {!profile?.isProfileComplete && (
        <div className="alert alert-warning mt-2">
          <span>
            ⚠️ Your profile is incomplete. You must complete your profile and add a resume link before applying to jobs.
          </span>
          <Link to="/profile/edit" className="btn btn-sm btn-primary">
            Complete Now
          </Link>
        </div>
      )}

      <div className="dashboard-grid mt-3">
        <DashboardCard
          title="Profile Status"
          value={profile?.isProfileComplete ? 'Complete' : 'Pending'}
          subtitle={`CGPA: ${profile?.cgpa || 'Not Set'}`}
          badgeText={profile?.isProfileComplete ? 'Ready' : 'Action Required'}
          badgeType={profile?.isProfileComplete ? 'success' : 'danger'}
        />
        <DashboardCard
          title="Applications"
          value={stats.totalApplications}
          subtitle="Total submitted"
          badgeText="Track Status"
          badgeType="primary"
        />
        <DashboardCard
          title="Interviews"
          value={stats.interviewsScheduled}
          subtitle="Upcoming technical & HR rounds"
          badgeText="Scheduled"
          badgeType="warning"
        />
        <DashboardCard
          title="Active Job Openings"
          value={stats.activeJobsCount}
          subtitle="Currently hiring on campus"
          badgeText="Browse All"
          badgeType="info"
        />
      </div>

      <div className="dashboard-section mt-4">
        <div className="section-header-flex">
          <h2>Latest Opportunities</h2>
          <Link to="/jobs" className="btn btn-outline btn-sm">
            View All Jobs →
          </Link>
        </div>
        <div className="cards-grid mt-2">
          {recentJobs.length > 0 ? (
            recentJobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p className="text-muted">No active job postings right now.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;