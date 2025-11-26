// front-end/src/pages/Learning/LearningPage.jsx

import React, { useState, useMemo } from 'react';
import styles from './LearningPage.module.css'; 
import { Link } from 'react-router-dom';

// CUD Imports (The files needed to make it work)
import { useResourceManagement } from '../../hooks/useResourceManagement';
import ResourceCard from '../../components/ResourceCard';
import ResourceFilterBar from '../../components/ResourceFilterBar';
import ResourceForm from '../../components/ResourceForm';

const LearningPage = () => {
    // Fetch data and CUD actions from the custom hook
    const { 
        allResources, 
        addResource, 
        editResource, 
        removeResource 
    } = useResourceManagement();
    
    // State to manage the view mode: 'cards' (default), 'table', or 'form'
    const [viewMode, setViewMode] = useState('cards'); 
    const [resourceToEdit, setResourceToEdit] = useState(null); 

    // Filter state for the public card view
    const [filters, setFilters] = useState({ 
        businessType: '', 
        issueCategory: '', 
        contentType: '', 
        searchQuery: '' 
    });

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    // Memoized filtering logic
    const visibleResources = useMemo(() => {
        // Ensure starting data is allResources (or an empty array if undefined)
        let result = allResources || [];

        // Apply filtering logic here...
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            result = result.filter(r => 
                r.title.toLowerCase().includes(query) || 
                r.description.toLowerCase().includes(query)
            );
        }
        if (filters.businessType) { result = result.filter(r => r.businessType === filters.businessType); }
        if (filters.contentType) { result = result.filter(r => r.type === filters.contentType); }
        if (filters.issueCategory) { result = result.filter(r => r.issue === filters.issueCategory); }
        
        return result;
    }, [allResources, filters]);


    // --- CUD Action Handlers ---

    const handleFormSubmit = (formData) => {
        if (resourceToEdit) {
            editResource(formData.id, formData);
        } else {
            addResource(formData);
        }
        setViewMode('table'); 
        setResourceToEdit(null);
    };

    const handleResourceDelete = (id) => {
        if (window.confirm('Are you absolutely sure you want to delete this resource? This is permanent.')) { 
             removeResource(id);
        }
    };

    // --- RENDER FUNCTIONS ---
    
    const renderResourceForm = () => (
        <ResourceForm
            resourceToEdit={resourceToEdit}
            onSubmit={handleFormSubmit}
            onCancel={() => setViewMode('table')}
        />
    );

    const renderManagementTable = () => (
        <div className={styles.managementContainer}>
            <header className={styles.managementHeader}>
                <h2 className={styles.managementTitle}>Resource Management (CUD Demo)</h2>
                <div className={styles.managementActions}>
                    <button onClick={() => setViewMode('cards')} className={styles.switchButton}>
                        &larr; Back to Public View
                    </button>
                    <button onClick={() => { setResourceToEdit(null); setViewMode('form'); }} className={styles.createButton}>
                        + Create New Resource
                    </button>
                </div>
            </header>

            <table className={styles.resourceTable}>
                {/* Table implementation */}
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {/* CRITICAL FIX: Ensure mapping uses a defensive check */}
                    {(allResources || []).map((resource) => (
                        <tr key={resource.id}>
                            <td>{resource.id}</td>
                            <td>{resource.title}</td>
                            <td>{resource.type}</td>
                            <td>
                                <button onClick={() => { setResourceToEdit(resource); setViewMode('form'); }} className={styles.actionButton}>
                                    Edit
                                </button>
                                <button onClick={() => handleResourceDelete(resource.id)} className={`${styles.actionButton} ${styles.deleteButton}`}>
                                    Delete
                                </button>
                                <Link to={`/resource/${resource.id}`} className={styles.actionButton} style={{ marginLeft: '10px' }}>View</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {(!allResources || allResources.length === 0) && (
                <p className={styles.emptyMessage}>No resources found. Time to add some helpful guides!</p>
            )}
        </div>
    );
    
    // Renders the default Public Cards View (R)
    const renderPublicCards = () => (
        <>
            <ResourceFilterBar 
                currentFilters={filters} 
                onFilterChange={handleFilterChange} 
            />
            
            <div className={styles.resourceGrid}>
                {/* CRITICAL FIX: Ensure mapping uses a defensive check */}
                {(visibleResources || []).map(resource => (
                    <ResourceCard key={resource.id} resource={resource} />
                ))}
                
                {(!visibleResources || visibleResources.length === 0) && (
                    <p className={styles.noResults}>No resources match your current selection.</p>
                )}
            </div>
        </>
    );

    // --- MAIN RENDER ---
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Learning Resources Library 📚</h1>
                <div className={styles.headerActions}>
                    <p className={styles.subtitle}>Find guides, videos, and blueprints to improve accessibility.</p>
                    {/* Toggle button to switch to Admin/CUD Mode */}
                    {viewMode === 'cards' && (
                        <button onClick={() => setViewMode('table')} className={styles.cudToggle}>
                            Manage Resources (CUD Demo) &rarr;
                        </button>
                    )}
                </div>
            </header>
            
            {/* Conditional rendering based on viewMode state */}
            {viewMode === 'form' && renderResourceForm()}
            {viewMode === 'table' && renderManagementTable()}
            {viewMode === 'cards' && renderPublicCards()}
        </div>
    );
};

export default LearningPage;