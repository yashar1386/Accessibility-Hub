// front-end/src/pages/Learning/ResourceDetailPage.jsx

import React from 'react';
import { useParams } from 'react-router-dom';
import { MockResources } from '../../utils/MockResources'; 
// Note: In a real app, you would fetch the data from the backend using the ID.

const ResourceDetailPage = () => {
    // Get the dynamic ID from the URL
    const { resourceId } = useParams();

    // Use the ID to find the resource (for frontend testing)
    const resource = MockResources.find(r => r.id === parseInt(resourceId));

    if (!resource) {
        return <h1>Resource Not Found</h1>;
    }

    // Determine content display (in a real app, this would embed a video player or load a large article)
    const contentPlaceholder = (resource.type === 'Video') 
        ? "Video Player Placeholder" 
        : `Full ${resource.type} Content Here`;

    return (
        <div style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: '#0077B6' }}>{resource.title}</h1>
            <p style={{ fontSize: '0.9em', color: '#666' }}>Type: {resource.type} | Issue: {resource.issue}</p>
            <hr />
            
            <div style={{ border: '2px dashed #ccc', padding: '50px', minHeight: '300px', textAlign: 'center' }}>
                <h2>{contentPlaceholder}</h2>
                <p>This is where the detailed training material for the business user would load.</p>
            </div>
            
            {/* Action button linking to the Planning Feature */}
            <button 
                style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#00B894', color: 'white', border: 'none', borderRadius: '5px' }}
            >
                Start Improvement Plan based on this Guide
            </button>
        </div>
    );
};

export default ResourceDetailPage;