import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import JobCard from '../../components/JobCard';
import SearchBar from '../../components/SearchBar';
import Filters from '../../components/Filters';
import Pagination from '../../components/Pagination';

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    department: '',
    jobType: '',
    location: '',
  });

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 6,
      });

      if (searchTerm) params.append('search', searchTerm);
      if (filters.department) params.append('eligibilityCriteria.allowedDepartments', filters.department);
      if (filters.jobType) params.append('jobType', filters.jobType);
      if (filters.location) params.append('location', filters.location);

      const res = await api.get(`/jobs?${params.toString()}`);
      setJobs(res.data.data?.jobs || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      setError('Failed to fetch job postings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [currentPage, filters]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchJobs();
  };

  const handleResetFilters = () => {
    setFilters({ department: '', jobType: '', location: '' });
    setSearchTerm('');
    setCurrentPage(1);
  };

  return (
    <div className="jobs-page">
      <div className="page-header">
        <h1>Campus Job Postings</h1>
        <p className="text-muted">Browse and apply to current full-time and internship openings.</p>
      </div>

      <div className="toolbar-section mt-3">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={handleSearch}
          placeholder="Search jobs by title or skills required..."
        />
        <Filters
          filters={filters}
          onChange={(newFilters) => {
            setCurrentPage(1);
            setFilters(newFilters);
          }}
          onReset={handleResetFilters}
        />
      </div>

      <ErrorMessage message={error} onRetry={fetchJobs} />

      {loading ? (
        <Loading message="Loading opportunities..." />
      ) : (
        <>
          <div className="cards-grid mt-3">
            {jobs.length > 0 ? (
              jobs.map((job) => <JobCard key={job._id} job={job} />)
            ) : (
              <p className="text-muted">No jobs matching your search and filter criteria.</p>
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default JobsPage;