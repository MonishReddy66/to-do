import React from 'react';
import './FilterBar.css';

const FilterBar = ({ filter, onFilterChange, sort, onSortChange }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="filter">Status:</label>
        <select
          id="filter"
          className="select filter-select"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="sort">Sort By:</label>
        <select
          id="sort"
          className="select filter-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="Newest">Newest</option>
          <option value="Oldest">Oldest</option>
          <option value="Priority">Priority</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
