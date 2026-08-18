import React from 'react';
import { Link } from 'react-router-dom';

const JobTable = ({ jobs, onDelete }) => {
  if (!jobs || jobs.length === 0) {
    return <p className="text-muted mt-2">No job postings found.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Company</th>
            <th>Package</th>
            <th>Min CGPA</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const companyName = typeof job.company === 'object' ? job.company.name : 'Partner Enterprise';
            const deadline = job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Open';

            return (
              <tr key={job._id}>
                <td className="font-semibold">{job.title}</td>
                <td>{companyName}</td>
                <td>{job.salaryPackage || 'N/A'}</td>
                <td>{job.eligibilityCriteria?.cgpaRequired || '0.0'}</td>
                <td>{deadline}</td>
                <td>
                  <span className={`badge ${job.isActive ? 'badge-success' : 'badge-danger'}`}>
                    {job.isActive ? 'Active' : 'Closed'}
                  </span>
                </td>
                <td className="table-actions">
                  <Link to={`/admin/jobs/edit/${job._id}`} className="btn btn-outline btn-sm">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(job)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default JobTable;