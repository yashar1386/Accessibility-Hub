import React from 'react';
import styles from './ResourceCard.module.css';
import { Link } from 'react-router-dom';

const ResourceCard = ({ resource }) => {
    // Determine tag style based on content type
    const getTagClass = (type) => {
        switch (type) {
            case 'Video':
                return styles.tagVideo; 
            case 'Blueprint':
                return styles.tagBlueprint; 
            case 'Case Study':
                return styles.tagCaseStudy; 
            default:
                return styles.tagGuide; 
        }
    };

    return (
        <div className={styles.card}>
            <span className={`${styles.tag} ${getTagClass(resource.type)}`}>
                {resource.type}
            </span>
            <h3 className={styles.title}>{resource.title}</h3>
            <p className={styles.description}>{resource.description}</p>
            <div className={styles.meta}>
                <span>{resource.businessType}</span> | <span>{resource.issue}</span>
            </div>
            <Link 
                to={`/resource/${resource.id}`} 
                className={styles.button}
            >
                Access Resource
            </Link>
        </div>
    );
};

export default ResourceCard;