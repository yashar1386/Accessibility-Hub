// front-end/src/components/ResourceFilterBar.jsx

import React from 'react';
import styles from './ResourceFilterBar.module.css';
import { filterOptions } from '../utils/MockResources'; 

const ResourceFilterBar = ({ currentFilters, onFilterChange }) => {

    const handleChange = (e) => {
        onFilterChange(e.target.name, e.target.value);
    };

    return (
        <div className={styles.filterBar}>
            {/* Search Input */}
            <input
                type="text"
                name="searchQuery"
                placeholder="Search resources by keyword..."
                value={currentFilters.searchQuery}
                onChange={handleChange}
                className={styles.searchInput}
            />

            {/* Business Type Filter */}
            <select name="businessType" onChange={handleChange} value={currentFilters.businessType} className={styles.filterSelect}>
                <option value="">All Business Types</option>
                {filterOptions.businessTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
            
            {/* Issue Category Filter */}
            <select name="issueCategory" onChange={handleChange} value={currentFilters.issueCategory} className={styles.filterSelect}>
                <option value="">All Issue Categories</option>
                {filterOptions.issueCategories.map(issue => (
                    <option key={issue} value={issue}>{issue}</option>
                ))}
            </select>


            {/* Content Type Filter */}
            <select name="contentType" onChange={handleChange} value={currentFilters.contentType} className={styles.filterSelect}>
                <option value="">All Content Types</option>
                {filterOptions.contentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
        </div>
    );
};

export default ResourceFilterBar;