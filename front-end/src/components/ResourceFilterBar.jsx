import React, { useRef, useEffect } from 'react';
import styles from './ResourceFilterBar.module.css';
import { filterOptions } from '../utils/MockResources';

const ResourceFilterBar = ({ currentFilters, onFilterChange }) => {
    const inputRef = useRef(null);
    const debounceRef = useRef(null);
    const renders = useRef(0);

    renders.current += 1;

    useEffect(() => {
        console.debug('[ResourceFilterBar] mount - renderCount:', renders.current);
        return () => console.debug('[ResourceFilterBar] unmount');
    }, []);

    const DEBOUNCE_MS = 1200;

    const flushSearch = (value) => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
            debounceRef.current = null;
        }
        onFilterChange('searchQuery', value);
    };

    const restoreRef = useRef(null);

    const handleInput = () => {
        const el = inputRef.current;
        if (!el) return;
        const value = el.value;
        const start = el.selectionStart;
        const end = el.selectionEnd;

        
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => flushSearch(value), DEBOUNCE_MS);

        
        if (restoreRef.current) clearTimeout(restoreRef.current);
        restoreRef.current = setTimeout(() => {
            const cur = inputRef.current;
            if (!cur) return;
            try {
                cur.focus();
                if (typeof cur.setSelectionRange === 'function') cur.setSelectionRange(start, end);
            } catch (e) {
                
            }
        }, 0);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'searchQuery') return; 
        onFilterChange(name, value);
    };

   
    return (
        <div className={styles.filterBar}>
            <input
                ref={inputRef}
                type="text"
                name="searchQuery"
                placeholder="Search resources by keyword..."
                defaultValue={currentFilters.searchQuery || ''}
                onInput={handleInput}
                onBlur={() => {
                    console.debug('[ResourceFilterBar] input blur, activeElement:', document.activeElement && document.activeElement.tagName, document.activeElement);
                    flushSearch(inputRef.current ? inputRef.current.value : '');
                }}
                onFocus={() => console.debug('[ResourceFilterBar] input focus')}
                className={styles.searchInput}
            />

            <select name="businessType" onChange={handleChange} value={currentFilters.businessType} className={styles.filterSelect}>
                <option value="">All Business Types</option>
                {filterOptions.businessTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>

            <select name="issueCategory" onChange={handleChange} value={currentFilters.issueCategory} className={styles.filterSelect}>
                <option value="">All Issue Categories</option>
                {filterOptions.issueCategories.map(issue => (
                    <option key={issue} value={issue}>{issue}</option>
                ))}
            </select>

            <select name="contentType" onChange={handleChange} value={currentFilters.contentType} className={styles.filterSelect}>
                <option value="">All Content Types</option>
                {filterOptions.contentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
        </div>
    );
};

const areEqual = (prev, next) => {
    
    return prev.currentFilters.businessType === next.currentFilters.businessType
        && prev.currentFilters.issueCategory === next.currentFilters.issueCategory
        && prev.currentFilters.contentType === next.currentFilters.contentType
        && prev.onFilterChange === next.onFilterChange;
};

export default React.memo(ResourceFilterBar, areEqual);