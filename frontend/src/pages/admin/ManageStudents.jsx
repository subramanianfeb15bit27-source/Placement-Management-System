import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loading from '../../components/Loading';
import ErrorMessage from '../../components/ErrorMessage';
import StudentTable from '../../components/admin/StudentTable';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [departmentFilter, setDepartmentFilter] = useState('');

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
      });
      if (searchTerm) params.append('search', searchTerm);
      if (departmentFilter) params.append('department', departmentFilter);

      const res = await api.get(`/students?${params.toString()}`);
      setStudents(res.data.data?.students || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      setError('Could not load student roster.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [currentPage, departmentFilter]);

  const handleToggleEligibility = async (student) => {
    try {
      const updatedEligibility = student.isEligible === false ? true : false;
      await api.put(`/students/${student._id}/eligibility`, {
        isEligible: updatedEligibility,
      });
      fetchStudents();
    } catch (err) {
      setError('Failed to update student eligibility permissions.');
    }
  };

  return (
    <div className="manage-students-page">
      <div className="page-header">
        <h1>Student Roster & Eligibility Management</h1>
        <p className="text-muted">Review student academic qualifications and manage portal access permissions.</p>
      </div>

      <div className="toolbar-section mt-3">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={() => {
            setCurrentPage(1);
            fetchStudents();
          }}
          placeholder="Search students by name or enrollment number..."
        />
        <div className="filters-container">
          <div className="filter-group">
            <label htmlFor="dept">Filter by Department</label>
            <select
              id="dept"
              className="form-input"
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
            </select>
          </div>
        </div>
      </div>

      <ErrorMessage message={error} onRetry={fetchStudents} />

      {loading ? (
        <Loading message="Loading student records..." />
      ) : (
        <>
          <div className="card mt-3">
            <StudentTable
              students={students}
              onToggleEligibility={handleToggleEligibility}
            />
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

export default ManageStudents;