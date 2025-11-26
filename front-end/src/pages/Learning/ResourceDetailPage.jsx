
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MockResources } from '../../utils/MockResources'; 


const ResourceDetailPage = () => {
  
    const { resourceId } = useParams();

    
    const resource = MockResources.find(r => r.id === parseInt(resourceId));
    // Fix for type mismatch: convert the URL parameter to a Number
    const idToFind = Number(resourceId); 

    // Find the resource
    const resource = MockResources.find(r => r.id === idToFind);

    if (!resource) {
        return (
            <div style={{ padding: '30px', textAlign: 'center' }}>
                <h1>Resource Not Found</h1>
                <p>The requested resource could not be found or may have been deleted.</p>
                <Link to="/learn" style={{ color: '#0077B6', textDecoration: 'none', fontWeight: 'bold' }}>&larr; Back to Library</Link>
            </div>
        );
    }

    // Determine the main content to display
    let mainContent;
    let contentLabel;

    if (resource.type === 'Guide') {
        contentLabel = "Full Guide Content (Text)";
        // Use longContent if available, otherwise use description
        mainContent = resource.longContent || resource.description; 
    } else {
        contentLabel = `${resource.type} Link/Reference`;
        // Use contentLink if available, otherwise use description
        mainContent = resource.contentLink || 'Content link not provided. See description for summary.'; 
    }


    return (
        <div style={{ padding: '30px', maxWidth: '900px', margin: '0 auto', background: '#FFFFFF', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            
            <Link to="/learn" style={{ float: 'right', color: '#0077B6', textDecoration: 'none', fontWeight: 'bold' }}>&larr; Back to Library</Link>
            <h1 style={{ color: '#1E272E' }}>{resource.title}</h1>
            <p style={{ fontSize: '0.9em', color: '#666', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                **Summary:** {resource.description} | Type: {resource.type}
            </p>
            
            
            <div style={{ padding: '20px', borderLeft: '4px solid #00B894', background: '#f0fff7', marginTop: '30px' }}>
                <h3 style={{ color: '#1E272E', marginTop: 0 }}>{contentLabel}</h3>
                <p style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', background: '#e9f9f2', padding: '10px' }}>
                    {mainContent}
                </p>
                
                {resource.type !== 'Guide' && (
                    <a href={mainContent} target="_blank" rel="noopener noreferrer" style={{ color: '#0077B6', fontWeight: 'bold' }}>
                        {resource.type === 'Video' ? 'Watch Video' : 'View Document'}
                    </a>
                )}
            </div>
            
            
            <button 
                style={{ marginTop: '30px', padding: '12px 25px', backgroundColor: '#00B894', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Start Improvement Plan based on this Guide
            </button>
            
            <p style={{ marginTop: '20px', fontSize: '0.8em', color: '#888' }}>
                Applies to: {resource.businessType} | Issue: {resource.issue}
            </p>
        </div>
    );
};

export default ResourceDetailPage;