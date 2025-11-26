import { useState, useCallback } from 'react';
// The import path must be correct relative to the 'hooks' folder
import { MockResources } from '../utils/MockResources'; 

// Helper: Finds the next unique ID for new entries
const getNextId = (data) => {
    // Finds the largest ID currently in use
    const maxId = data.reduce((max, r) => Math.max(max, r.id), 0);
    return maxId + 1;
};

// Custom hook to handle all local resource data operations (simulates backend API)
export const useResourceManagement = () => {
    // CRITICAL FIX: Ensure initial state is always an array, defaulting to the mock data.
    const [resources, setResources] = useState(MockResources || []); 

    // Function to add a new resource (CREATE)
    const addResource = useCallback((newResource) => {
        const resourceWithId = {
            ...newResource,
            id: getNextId(resources),
        };
        setResources((prev) => [...prev, resourceWithId]);
        console.log("New resource published:", resourceWithId.title);
    }, [resources]);

    // Function to change an existing resource (UPDATE)
    const editResource = useCallback((id, updatedFields) => {
        setResources((prev) =>
            prev.map((resource) =>
                resource.id === id ? { ...resource, ...updatedFields } : resource
            )
        );
        console.log(`Resource ID ${id} changes saved.`);
    }, []);

    // Function to remove a resource (DELETE)
    const removeResource = useCallback((id) => {
        setResources((prev) => prev.filter((resource) => resource.id !== id));
        console.log(`Resource ID ${id} deleted.`);
    }, []);

    return {
        allResources: resources, 
        addResource,
        editResource,
        removeResource,
    };
};