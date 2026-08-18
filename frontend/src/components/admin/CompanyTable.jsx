import React from 'react';
import { Link } from 'react-router-dom';

const CompanyTable = ({ companies, onEdit, onDelete }) => {
  if (!companies || companies.length === 0) {
    return <p className="text-muted mt-2">No companies found in the database.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Industry</th>
            <th>HR Contact</th>
            <th>HR Email</th>
            <th>Website</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company._id}>
              <td className="font-semibold">{company.name}</td>
              <td>{company.industry || 'N/A'}</td>
              <td>{company.hrContactName || 'N/A'}</td>
              <td>{company.hrEmail || 'N/A'}</td>
              <td>
                {company.website ? (
                  <a href={company.website} target="_blank" rel="noopener noreferrer" className="link-primary">
                    Visit ↗
                  </a>
                ) : (
                  'N/A'
                )}
              </td>
              <td className="table-actions">
                <Link to={`/admin/companies/edit/${company._id}`} className="btn btn-outline btn-sm">
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(company)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyTable;