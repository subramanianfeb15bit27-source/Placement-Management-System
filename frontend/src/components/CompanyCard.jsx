import React from 'react';
import { Link } from 'react-router-dom';

const CompanyCard = ({ company }) => {
  return (
    <div className="card company-card">
      <div className="company-card-header">
        <div>
          <h3 className="company-name">{company.name}</h3>
          <span className="company-industry">{company.industry || 'Technology'}</span>
        </div>
      </div>
      <p className="company-description">
        {company.description
          ? company.description.length > 110
            ? `${company.description.substring(0, 110)}...`
            : company.description
          : 'No description provided.'}
      </p>
      <div className="company-card-meta">
        <span>📍 {company.address || 'Location N/A'}</span>
        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="company-website-link"
          >
            Visit Website ↗
          </a>
        )}
      </div>
      <div className="card-footer">
        <Link to={`/companies/${company._id}`} className="btn btn-outline btn-sm btn-block">
          View Company Details
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;