// ============================================================
// Search Bar Component
// Search input with category filter dropdown
// ============================================================

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { categories } from '../utils/demoData';

const SearchBar = ({ searchQuery, onSearchChange, categoryFilter, onCategoryChange }) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search items by name or location..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          id="search-input"
        />
        {searchQuery && (
          <button
            className="search-clear"
            onClick={() => onSearchChange('')}
            id="search-clear-btn"
          >
            <X size={16} />
          </button>
        )}
        <button
          className={`filter-toggle ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
          id="filter-toggle-btn"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {showFilters && (
        <div className="filter-chips">
          <button
            className={`filter-chip ${categoryFilter === '' ? 'active' : ''}`}
            onClick={() => onCategoryChange('')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`filter-chip ${categoryFilter === cat.value ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
