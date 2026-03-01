import React, { useState } from 'react';
import styles from './ResourceForm.module.css';
import { filterOptions } from '../utils/MockResources';

// Mapping from display strings to backend enum values
const typeMap = {
  'Guide': 'Guide',
  'Video': 'Video',
  'Blueprint': 'Blueprint',
  'Case Study': 'CaseStudy',
  'Quiz': 'Quiz'
};

const issueMap = {
  'Physical Entry': 'PhysicalEntry',
  'Customer Service': 'CustomerService',
  'Digital Accessibility': 'DigitalAccessibility',
  'Restrooms': 'Restrooms',
  'Seating & Tables': 'SeatingTables'
};

const businessTypeMap = {
  'Retail Store': 'RetailStore',
  'Restaurant': 'Restaurant',
  'Office': 'Office',
  'Any': 'Any'
};

const ResourceForm = ({ resourceToEdit, onSubmit, onCancel }) => {
    const defaultFormData = {
        title: '',
        description: '',
        contentLink: '',
        longContent: '',
        quizData: [],
        type: filterOptions.contentTypes[0] || 'Guide',
        issueCategory: filterOptions.issueCategories[0] || 'Physical Entry',  // renamed from 'issue'
        businessType: filterOptions.businessTypes[0] || 'Any',
    };

    const [formData, setFormData] = useState(resourceToEdit || defaultFormData);
    const isEdit = !!resourceToEdit;

    const handleChange = e => {
        const { name, value } = e.target;
        if (name === 'type') {
            setFormData(prev => ({
                ...prev,
                [name]: value,
                quizData: value === 'Quiz' ? prev.quizData || [{ question: '', options: ['', '', '', ''], correctAnswerIndex: 0 }] : [],
                longContent: '',
                contentLink: '',
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleAddQuestion = () => setFormData(prev => ({ ...prev, quizData: [...(prev.quizData || []), { question: '', options: ['', '', '', ''], correctAnswerIndex: 0 }] }));
    const handleQuestionChange = (index, field, value) => {
        const newQuizData = [...formData.quizData];
        newQuizData[index][field] = value;
        setFormData(prev => ({ ...prev, quizData: newQuizData }));
    };
    const handleOptionChange = (qIndex, oIndex, value) => {
        const newQuizData = [...formData.quizData];
        newQuizData[qIndex].options[oIndex] = value;
        setFormData(prev => ({ ...prev, quizData: newQuizData }));
    };
    const handleCorrectAnswerChange = (qIndex, index) => {
        const newQuizData = [...formData.quizData];
        newQuizData[qIndex].correctAnswerIndex = index;
        setFormData(prev => ({ ...prev, quizData: newQuizData }));
    };
    const handleRemoveQuestion = index => setFormData(prev => ({ ...prev, quizData: prev.quizData.filter((_, i) => i !== index) }));

    const handleSubmit = e => {
        e.preventDefault();
        if (!formData.title || !formData.description) return alert('Title and description are required.');
        if (formData.type === 'Quiz' && (!formData.quizData || formData.quizData.length === 0)) return alert('Quiz type requires at least one question.');

        // Map the display values to backend enums
        const payload = {
            ...formData,
            type: typeMap[formData.type],
            issueCategory: issueMap[formData.issueCategory],  
            businessType: businessTypeMap[formData.businessType],
        };
        
        delete payload.issue;
        onSubmit(payload);
    };

    const isLinkRequired = formData.type === 'Video' || formData.type === 'Blueprint' || formData.type === 'Case Study';
    const isLongTextRequired = formData.type === 'Guide';
    const isQuizRequired = formData.type === 'Quiz';

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>{isEdit ? 'Edit Existing Resource' : 'Create New Resource'}</h2>

            <label className={styles.label}>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className={styles.input} placeholder="E.g., How to Implement Braille Menus" required />

            <label className={styles.label}>Description (Short Summary)</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className={styles.textarea} placeholder="A short summary of the resource content." required />

            <label className={styles.label}>Content Type</label>
            <select name="type" value={formData.type} onChange={handleChange} className={styles.select}>
                {filterOptions.contentTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>

            {isLinkRequired && (
                <>
                    <label className={styles.label}>{formData.type} Link (URL or File Path)</label>
                    <input type="url" name="contentLink" value={formData.contentLink} onChange={handleChange} className={styles.input} placeholder="e.g., https://youtube.com/video-id" required />
                </>
            )}

            {isLongTextRequired && (
                <>
                    <label className={styles.label}>Guide Content (Full Article Text)</label>
                    <textarea name="longContent" value={formData.longContent} onChange={handleChange} className={styles.textarea} placeholder="Type the full guide content here, supporting markdown for formatting." required />
                </>
            )}

            {isQuizRequired && (
                <div className={styles.quizBuilder}>
                    <h3 className={styles.quizTitle}>Quiz Builder ({formData.quizData.length} Questions)</h3>
                    {(formData.quizData || []).map((q, qIndex) => (
                        <div key={qIndex} className={styles.questionCard}>
                            <div className={styles.questionHeader}>
                                <label className={styles.label}>Question {qIndex + 1}</label>
                                <button type="button" onClick={() => handleRemoveQuestion(qIndex)} className={styles.removeQuestionBtn}>Remove</button>
                            </div>
                            <input type="text" value={q.question} onChange={e => handleQuestionChange(qIndex, 'question', e.target.value)} className={styles.input} placeholder="e.g., What is the minimum width for a public corridor?" required />

                            <h4 className={styles.optionsTitle}>Options (Select Correct Answer)</h4>
                            {(q.options || []).map((option, oIndex) => (
                                <div key={oIndex} className={styles.optionGroup}>
                                    <input type="radio" name={`correct-${qIndex}`} checked={q.correctAnswerIndex === oIndex} onChange={() => handleCorrectAnswerChange(qIndex, oIndex)} id={`q${qIndex}o${oIndex}`} className={styles.radioInput} />
                                    <label htmlFor={`q${qIndex}o${oIndex}`} className={styles.optionLabel}>Option {oIndex + 1}</label>
                                    <input type="text" value={option} onChange={e => handleOptionChange(qIndex, oIndex, e.target.value)} className={styles.optionInput} placeholder={`Option ${oIndex + 1} text`} required />
                                </div>
                            ))}
                        </div>
                    ))}
                    <button type="button" onClick={handleAddQuestion} className={styles.addQuestionBtn}>+ Add Question</button>
                </div>
            )}

            <label className={styles.label}>Target Issue Category</label>
            <select name="issueCategory" value={formData.issueCategory} onChange={handleChange} className={styles.select}>
                {filterOptions.issueCategories.map(issue => <option key={issue} value={issue}>{issue}</option>)}
            </select>

            <label className={styles.label}>Target Business Type</label>
            <select name="businessType" value={formData.businessType} onChange={handleChange} className={styles.select}>
                {filterOptions.businessTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>

            <div className={styles.actions}>
                <button type="submit" className={styles.primaryButton}>{isEdit ? 'Save Changes' : 'Publish Resource'}</button>
                <button type="button" onClick={onCancel} className={styles.secondaryButton}>Cancel</button>
            </div>
        </form>
    );
};

export default ResourceForm;