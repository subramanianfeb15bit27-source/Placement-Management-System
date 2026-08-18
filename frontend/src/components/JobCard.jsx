import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const companyName = typeof job.company === 'object' ? job.company.name : 'Partner Company';
  const deadlineDate = job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Open';

  return (
    <div className="card job-card">
      <div className="job-card-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company-name">{companyName}</p>
        </div>
        <span className="badge badge-success">{job.jobType || 'Full-time'}</span>
      </div>

      <div className="job-card-details">
        <div className="job-detail-item">
          <span className="label">Package:</span>
          <span className="value font-semibold">{job.salaryPackage || 'Not Disclosed'}</span>
        </div>
        <div className="job-detail-item">
          <span className="label">Location:</span>
          <span className="value">{job.location || 'On-site'}</span>
        </div>
        <div className="job-detail-item">
          <span className="label">Min CGPA:</span>
          <span className="value">{job.eligibilityCriteria?.cgpaRequired || 'N/A'}</span>
        </div>
        <div className="job-detail-item">
          <span className="label">Deadline:</span>
          <span className="value">{deadlineDate}</span>
        </div>
      </div>

      {job.skillsRequired && job.skillsRequired.length > 0 && (
        <div className="job-skills-container">
          {job.skillsRequired.slice(0, 4).map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
          {job.skillsRequired.length > 4 && (
            <span className="skill-tag skill-tag-more">
              +{job.skillsRequired.length - 4}
            </span>
          )}
        </div>
      )}

      <div className="card-footer">
        <Link to={`/jobs/${job._id}`} className="btn btn-primary btn-sm btn-block">
          View & Apply
        </Link>
      </div>
    </div>
  );
};

export default JobCard;