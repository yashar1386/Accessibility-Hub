import React, { useState } from 'react';
import styles from './ResourceForm.module.css';
import { filterOptions } from '../utils/MockResources';

// Form component for C (Create) and U (Update) operations
const ResourceForm = ({ resourceToEdit, onSubmit, onCancel }) => {
    
    // Set initial state based on whether we are editing or creating
    const [formData, setFormData] = useState(resourceToEdit || {
        title: '',
        description: '',
        // Use 'url' for video/doc link OR 'content' for text articles
        contentLink: '', 
        longContent: '', 
        type: filterOptions.contentTypes[0] || 'Guide',
        issue: filterOptions.issueCategories[0] || 'Physical Entry',
        businessType: filterOptions.businessTypes[0] || 'Any',
    });

    const isEdit = !!resourceToEdit;

    // Handles changes for all standard input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation check (can be expanded)
        if (!formData.title || !formData.description) {
             alert('Title and description are required.');
             return;
        }

        onSubmit(formData);
    };
    
    // Logic to determine which dynamic field to show
    const isLinkRequired = formData.type === 'Video' || formData.type === 'Blueprint' || formData.type === 'Case Study';
    const isLongTextRequired = formData.type === 'Guide';


    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>{isEdit ? 'Edit Existing Resource' : 'Create New Resource'}</h2>
            
            {/* Standard Fields */}
            <label className={styles.label}>Title</label>
            <input 
                type="text" 
                name="title" 
                value={formData.title} 
                onChange={handleChange} 
                className={styles.input} 
                placeholder="E.g., How to Implement Braille Menus"
                required 
            />

            <label className={styles.label}>Description (Short Summary)</label>
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="A short summary of the resource content."
                required
            />
            
            {/* Type Selector (Controls Conditional Fields below) */}
            <label className={styles.label}>Content Type</label>
            <select name="type" value={formData.type} onChange={handleChange} className={styles.select}>
                {filterOptions.contentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
            
            {/* --- CONDITIONAL CONTENT INPUTS --- */}
            
            {/* Input 1: For external links (Video, Blueprint, Case Study) */}
            {isLinkRequired && (
                <>
                    <label className={styles.label}>{formData.type} Link (URL or File Path)</label>
                    <input 
                        type="url" 
                        name="contentLink" 
                        value={formData.contentLink} 
                        onChange={handleChange} 
                        className={styles.input} 
                        placeholder="e.g., https://youtube.com/video-id OR /docs/blueprint-pdf.pdf"
                        required 
                    />
                </>
            )}

            {/* Input 2: For direct text content (Guide) */}
            {isLongTextRequired && (
                <>
                    <label className={styles.label}>Guide Content (Full Article Text)</label>
                    <textarea
                        name="longContent"
                        value={formData.longContent}
                        onChange={handleChange}
                        className={styles.textarea}
                        placeholder="Type the full guide content here, supporting markdown for formatting."
                        required 
                    />
                </>
            )}

            {/* Standard Category Selectors */}
            <label className={styles.label}>Target Issue Category</label>
            <select name="issue" value={formData.issue} onChange={handleChange} className={styles.select}>
                {filterOptions.issueCategories.map(issue => (
                    <option key={issue} value={issue}>{issue}</option>
                ))}
            </select>

            <label className={styles.label}>Target Business Type</label>
            <select name="businessType" value={formData.businessType} onChange={handleChange} className={styles.select}>
                {filterOptions.businessTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
            
            <div className={styles.actions}>
                <button type="submit" className={styles.primaryButton}>
                    {isEdit ? 'Save Changes' : 'Publish Resource'}
                </button>
                <button type="button" onClick={onCancel} className={styles.secondaryButton}>
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default ResourceForm;