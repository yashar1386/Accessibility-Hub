import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useResourceManagement } from '../../hooks/useResourceManagement';
import ResourceCard from '../../components/ResourceCard';
import ResourceFilterBar from '../../components/ResourceFilterBar';
import ResourceForm from '../../components/ResourceForm';
import styles from './LearningPage.module.css';

const LearningPage = () => {
    const { allResources = [], addResource, editResource, removeResource } = useResourceManagement();

    const [mode, setMode] = useState('cards');
    const [editingResource, setEditingResource] = useState(null);

    const [filter, setFilter] = useState({
        businessType: '',
        issueCategory: '',
        contentType: '',
        searchQuery: '',
    });

    const onFilterChange = useCallback((name, value) => setFilter(prev => ({ ...prev, [name]: value })), [setFilter]);

    const filteredResources = useMemo(() => {
        const list = allResources || [];
        const q = (filter.searchQuery || '').trim().toLowerCase();
        return list.filter(r => {
            if (q) {
                const inText = (r.title || '').toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
                if (!inText) return false;
            }
            if (filter.businessType && r.businessType !== filter.businessType) return false;
            if (filter.contentType && r.type !== filter.contentType) return false;
            if (filter.issueCategory && r.issue !== filter.issueCategory) return false;
            return true;
        });
    }, [allResources, filter]);

    const onFormSubmit = data => {
        if (editingResource) {
            editResource(data.id, data);
        } else {
            addResource(data);
        }
        setMode('table');
        setEditingResource(null);
    };

    const confirmAndDelete = id => {
        if (window.confirm('Delete this resource?')) {
            removeResource(id);
        }
    };

    
    const FormView = () => (
        <ResourceForm resourceToEdit={editingResource} onSubmit={onFormSubmit} onCancel={() => setMode('table')} />
    );

    const ManagementView = () => (
        <div className={styles.managementContainer}>
            <header className={styles.managementHeader}>
                <h2 className={styles.managementTitle}>Manage Resources</h2>
                <div className={styles.managementActions}>
                    <button onClick={() => setMode('cards')} className={styles.switchButton}>
                        Back to public view
                    </button>
                    <button
                        onClick={() => {
                            setEditingResource(null);
                            setMode('form');
                        }}
                        className={styles.createButton}
                    >
                        + New resource
                    </button>
                </div>
            </header>

            <table className={styles.resourceTable}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {allResources.map(resource => (
                        <tr key={resource.id}>
                            <td>{resource.id}</td>
                            <td>{resource.title}</td>
                            <td>{resource.type}</td>
                            <td>
                                <div className={styles.actionButtonsContainer}>
                                    <button
                                        onClick={() => {
                                            setEditingResource(resource);
                                            setMode('form');
                                        }}
                                        className={`${styles.actionButton} ${styles.editButton}`}
                                    >
                                        Edit
                                    </button>
                                    <button onClick={() => confirmAndDelete(resource.id)} className={`${styles.actionButton} ${styles.deleteButton}`}>
                                        Delete
                                    </button>
                                    <Link to={`/resource/${resource.id}`} className={`${styles.actionButton} ${styles.viewLink}`}>
                                        View
                                    </Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {allResources.length === 0 && <p className={styles.emptyMessage}>No resources yet — add one to get started.</p>}
        </div>
    );

    const PublicCards = () => (
        <>
            <ResourceFilterBar currentFilters={filter} onFilterChange={onFilterChange} />

            <div className={styles.resourceGrid}>
                {filteredResources.map(resource => (
                    <ResourceCard key={resource.id} resource={resource} />
                ))}

                {filteredResources.length === 0 && <p className={styles.noResults}>No resources match your filters.</p>}
            </div>
        </>
    );

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Learning Resources</h1>
                <div className={styles.headerActions}>
                    <p className={styles.subtitle}>Guides, videos, and templates to help teams ship accessibly.</p>

                    {mode === 'cards' && (
                        <button onClick={() => setMode('table')} className={styles.cudToggle}>
                            Manage resources →
                        </button>
                    )}
                </div>
            </header>

            {mode === 'form' && <FormView />}
            {mode === 'table' && <ManagementView />}
            {mode === 'cards' && <PublicCards />}
        </div>
    );
};

export default LearningPage;