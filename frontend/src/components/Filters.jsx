import React from 'react';

const Filters = ({ filters, onChange, onReset }) => {
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="filters-container">
      <div className="filter-group">
        <label htmlFor="department">Department</label>
        <select
          id="department"
          name="department"
          className="form-input"
          value={filters.department || ''}
          onChange={handleSelectChange}
        >
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="jobType">Job Type</label>
        <select
          id="jobType"
          name="jobType"
          className="form-input"
          value={filters.jobType || ''}
          onChange={handleSelectChange}
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          className="form-input"
          placeholder="e.g. Bangalore"
          value={filters.location || ''}
          onChange={(e) => onChange({ ...filters, location: e.target.value })}
        />
      </div>

      <div className="filter-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;