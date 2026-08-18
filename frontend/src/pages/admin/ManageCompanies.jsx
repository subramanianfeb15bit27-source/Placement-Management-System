import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import CompanyTable from '../../components/admin/CompanyTable';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';

const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(
        `/companies?page=${currentPage}&limit=8${
          searchTerm ? `&search=${encodeURIComponent(searchTerm)}` : ''
        }`
      );
      setCompanies(res.data.data?.companies || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      setError('Failed to load companies list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [currentPage]);

  const handleDeleteClick = (company) => {
    setSelectedCompany(company);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedCompany) return;
    try {
      await api.delete(`/companies/${selectedCompany._id}`);
      setIsConfirmOpen(false);
      setSelectedCompany(null);
      fetchCompanies();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete company.');
      setIsConfirmOpen(false);
    }
  };

  return (
    <div className="manage-companies-page">
      <div className="page-header-flex">
        <div>
          <h1>Manage Partner Companies</h1>
          <p className="text-muted">Create, update, and manage enterprise recruitment profiles.</p>
        </div>
        <Link to="/admin/companies/new" className="btn btn-primary">
          + Add New Company
        </Link>
      </div>

      <div className="toolbar-section mt-3">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={() => {
            setCurrentPage(1);
            fetchCompanies();
          }}
          placeholder="Search by company name or industry..."
        />
      </div>

      <ErrorMessage message={error} onRetry={fetchCompanies} />

      {loading ? (
        <Loading message="Loading partner companies..." />
      ) : (
        <>
          <div className="card mt-3">
            <CompanyTable
              companies={companies}
              onDelete={handleDeleteClick}
            />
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
        title="Delete Company"
        message={`Are you sure you want to permanently remove "${selectedCompany?.name}"? All associated job postings may be affected.`}
        confirmText="Delete Company"
      />
    </div>
  );
};

export default ManageCompanies;