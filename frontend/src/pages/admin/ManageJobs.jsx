import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import JobTable from '../../components/admin/JobTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(
        `/jobs?page=${currentPage}&limit=8${
          searchTerm ? `&search=${encodeURIComponent(searchTerm)}` : ''
        }`
      );
      setJobs(res.data.data?.jobs || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      setError('Failed to load job postings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [currentPage]);

  const handleDeleteClick = (job) => {
    setSelectedJob(job);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedJob) return;
    try {
      await api.delete(`/jobs/${selectedJob._id}`);
      setIsConfirmOpen(false);
      setSelectedJob(null);
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete job posting.');
      setIsConfirmOpen(false);
    }
  };

  return (
    <div className="manage-jobs-page">
      <div className="page-header-flex">
        <div>
          <h1>Manage Job Postings</h1>
          <p className="text-muted">Create job opportunities and define academic eligibility thresholds.</p>
        </div>
        <Link to="/admin/jobs/new" className="btn btn-primary">
          + Post New Job
        </Link>
      </div>

      <div className="toolbar-section mt-3">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={() => {
            setCurrentPage(1);
            fetchJobs();
          }}
          placeholder="Search by job title or skills required..."
        />
      </div>

      <ErrorMessage message={error} onRetry={fetchJobs} />

      {loading ? (
        <Loading message="Loading job postings..." />
      ) : (
        <>
          <div className="card mt-3">
            <JobTable jobs={jobs} onDelete={handleDeleteClick} />
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Job Opportunity"
        message={`Are you sure you want to delete the job posting for "${selectedJob?.title}"?`}
        confirmText="Delete Job"
      />
    </div>
  );
};

export default ManageJobs;