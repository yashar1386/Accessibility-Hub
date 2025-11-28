import { useState, useCallback } from 'react';
import { MockResources } from '../utils/MockResources';

const getNextId = data => {
    const maxId = data.reduce((max, r) => Math.max(max, r.id), 0);
    return maxId + 1;
};

export const useResourceManagement = () => {
    const [resources, setResources] = useState(MockResources || []);

    const addResource = useCallback(newResource => {
        setResources(prev => {
            const id = getNextId(prev);
            return [...prev, { ...newResource, id }];
        });
    }, []);

    const editResource = useCallback((id, updatedFields) => {
        setResources(prev => prev.map(resource => (resource.id === id ? { ...resource, ...updatedFields } : resource)));
    }, []);

    const removeResource = useCallback(id => {
        setResources(prev => prev.filter(resource => resource.id !== id));
    }, []);

    return { allResources: resources, addResource, editResource, removeResource };
};