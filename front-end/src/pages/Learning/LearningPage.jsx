
import React, { useState, useMemo } from 'react';
import styles from './LearningPage.module.css';
import ResourceCard from '../../components/ResourceCard';
import ResourceFilterBar from '../../components/ResourceFilterBar';
import { MockResources } from '../../utils/MockResources'; 

const LearningPage = () => {
    // State to hold the current filter selections
    const [filters, setFilters] = useState({ 
        businessType: '', 
        issueCategory: '', 
        contentType: '', 
        searchQuery: '' 
    });

   
    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    // Use useMemo to efficiently filter the resources array whenever the filters change
    const filteredResources = useMemo(() => {
        let result = MockResources;

        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            result = result.filter(r => 
                r.title.toLowerCase().includes(query) || 
                r.description.toLowerCase().includes(query)
            );
        }

   
        if (filters.businessType) {
            result = result.filter(r => r.businessType === filters.businessType);
        }
        
   
        if (filters.contentType) {
            result = result.filter(r => r.type === filters.contentType);
        }


        if (filters.issueCategory) {
            result = result.filter(r => r.issue === filters.issueCategory);
        }
        
        return result;
    }, [filters]); 

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Learning Resources Library </h1>
                <p className={styles.subtitle}>Find step-by-step guides, videos, and blueprints to improve accessibility and meet compliance standards.</p>
            </header>
            
            <ResourceFilterBar 
                currentFilters={filters} 
                onFilterChange={handleFilterChange} 
            />
            
            <div className={styles.resourceGrid}>
                {filteredResources.map(resource => (
                    <ResourceCard key={resource.id} resource={resource} />
                ))}
                
                {filteredResources.length === 0 && (
                    <p className={styles.noResults}>No resources match your current filters. Try broadening your search!</p>
                )}
            </div>
        </div>
    );
};

export default LearningPage;