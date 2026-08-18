import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import CompanyCard from '../../components/CompanyCard';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';

const CompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(
        `/companies?page=${currentPage}&limit=6${
          searchTerm ? `&search=${encodeURIComponent(searchTerm)}` : ''
        }`
      );
      const fetchedCompanies = res.data.data?.companies || [];
      setCompanies(fetchedCompanies);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load companies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [currentPage]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchCompanies();
  };

  return (
    <div className="companies-page">
      <div className="page-header">
        <h1>Recruiting Enterprises</h1>
        <p className="text-muted">Explore partner companies actively hiring from campus.</p>
      </div>

      <div className="toolbar-section mt-3">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={handleSearch}
          placeholder="Search companies by name or industry..."
        />
      </div>

      <ErrorMessage message={error} onRetry={fetchCompanies} />

      {loading ? (
        <Loading message="Loading companies..." />
      ) : (
        <>
          <div className="cards-grid mt-3">
            {companies.length > 0 ? (
              companies.map((company) => (
                <CompanyCard key={company._id} company={company} />
              ))
            ) : (
              <p className="text-muted">No companies found matching your search.</p>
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

export default CompaniesPage;