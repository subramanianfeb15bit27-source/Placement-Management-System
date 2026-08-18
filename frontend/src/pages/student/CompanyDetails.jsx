import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import JobCard from '../../components/JobCard';

const CompanyDetails = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [companyJobs, setCompanyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const [companyRes, jobsRes] = await Promise.all([
          api.get(`/companies/${id}`),
          api.get(`/jobs?company=${id}`),
        ]);
        setCompany(companyRes.data.data.company);
        setCompanyJobs(jobsRes.data.data?.jobs || []);
      } catch (err) {
        setError('Failed to load company information.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <Loading message="Loading company details..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!company) return <p>Company not found.</p>;

  return (
    <div className="company-details-page">
      <Link to="/companies" className="btn btn-outline btn-sm mb-3">
        ← Back to Companies
      </Link>

      <div className="card company-hero-card">
        <div className="company-hero-header">
          <div>
            <h1>{company.name}</h1>
            <span className="badge badge-info">{company.industry || 'Enterprise'}</span>
          </div>
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit Website ↗
            </a>
          )}
        </div>
        <p className="mt-2 text-muted">{company.description}</p>
        <div className="company-meta-grid mt-3">
          <div>
            <span className="label">Headquarters:</span>
            <p className="font-semibold">{company.address || 'N/A'}</p>
          </div>
          <div>
            <span className="label">HR Contact Person:</span>
            <p className="font-semibold">{company.hrContactName || 'HR Team'}</p>
          </div>
          <div>
            <span className="label">HR Email:</span>
            <p className="font-semibold">{company.hrEmail || 'N/A'}</p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h2>Active Opportunities at {company.name}</h2>
        <div className="cards-grid mt-2">
          {companyJobs.length > 0 ? (
            companyJobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p className="text-muted">No open job positions listed for this company right now.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;