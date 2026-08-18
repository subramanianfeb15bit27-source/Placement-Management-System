import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState(null);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data.data.job);
      } catch (err) {
        setError('Could not load job details.');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    setApplying(true);
    setError(null);
    try {
      await api.post('/applications/apply', { jobId: id });
      setApplySuccess(true);
      setTimeout(() => {
        navigate('/my-applications');
      }, 1800);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Application failed. Ensure your profile is complete and CGPA is eligible.'
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <Loading message="Loading job details..." />;
  if (!job) return <ErrorMessage message="Job posting not found." />;

  const companyName = typeof job.company === 'object' ? job.company.name : 'Partner Enterprise';

  return (
    <div className="job-details-page">
      <Link to="/jobs" className="btn btn-outline btn-sm mb-3">
        ← Back to Jobs
      </Link>

      <div className="card job-hero-card">
        <div className="job-hero-header">
          <div>
            <h1>{job.title}</h1>
            <p className="job-company-name-lg">{companyName}</p>
          </div>
          <span className="badge badge-success badge-lg">{job.jobType || 'Full-time'}</span>
        </div>

        <ErrorMessage message={error} />
        {applySuccess && (
          <div className="alert alert-success">
            🎉 Application submitted successfully! Redirecting to applications page...
          </div>
        )}

        <div className="job-meta-banner mt-3">
          <div className="meta-item">
            <span className="label">Salary Package:</span>
            <span className="value font-bold">{job.salaryPackage || 'Competitive'}</span>
          </div>
          <div className="meta-item">
            <span className="label">Job Location:</span>
            <span className="value">{job.location || 'Bangalore / Hybrid'}</span>
          </div>
          <div className="meta-item">
            <span className="label">Minimum CGPA:</span>
            <span className="value">{job.eligibilityCriteria?.cgpaRequired || '0.0'}</span>
          </div>
          <div className="meta-item">
            <span className="label">Deadline:</span>
            <span className="value">
              {job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Open'}
            </span>
          </div>
        </div>

        <div className="job-description-section mt-4">
          <h3>Job Role & Responsibilities</h3>
          <p className="mt-1">{job.description}</p>
        </div>

        <div className="job-eligibility-section mt-4">
          <h3>Eligibility Criteria</h3>
          <ul className="eligibility-list mt-1">
            <li>
              <strong>Allowed Departments:</strong>{' '}
              {job.eligibilityCriteria?.allowedDepartments?.join(', ') || 'All Departments'}
            </li>
            <li>
              <strong>Minimum CGPA Required:</strong>{' '}
              {job.eligibilityCriteria?.cgpaRequired || 'None'} / 10.0
            </li>
            <li>
              <strong>Active Backlogs Permitted:</strong>{' '}
              {job.eligibilityCriteria?.noActiveBacklogs ? 'No Active Backlogs Permitted' : 'Permitted'}
            </li>
          </ul>
        </div>

        {job.skillsRequired && job.skillsRequired.length > 0 && (
          <div className="job-skills-section mt-4">
            <h3>Required Technical Skills</h3>
            <div className="job-skills-container mt-1">
              {job.skillsRequired.map((skill, idx) => (
                <span key={idx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="job-apply-footer mt-4">
          <button
            onClick={handleApply}
            disabled={applying || applySuccess}
            className="btn btn-primary btn-lg"
          >
            {applying ? 'Submitting Application...' : 'Apply for this Opportunity'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;