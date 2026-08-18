import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search...', onSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="form-input search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
      {onSearch && (
        <button type="button" className="btn btn-primary btn-search" onClick={onSearch}>
          Search
        </button>
      )}
    </div>
  );
};

export default SearchBar;