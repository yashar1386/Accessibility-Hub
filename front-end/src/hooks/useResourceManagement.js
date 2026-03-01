import { useState, useCallback, useEffect } from 'react';
import api from '../api/axiosConfig';

export const useResourceManagement = () => {
  const [resources, setResources] = useState([]);

  const fetchResources = useCallback(async () => {
    try {
      const response = await api.get('/resources');
      setResources(response.data);
    } catch (error) {
      console.error('Failed to fetch resources', error);
    }
  }, []);

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  const addResource = useCallback(async (newResource) => {
    try {
      const response = await api.post('/resources', newResource);
      setResources(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Failed to add resource', error);
    }
  }, []);

  const editResource = useCallback(async (id, updatedFields) => {
    try {
      const response = await api.put(`/resources/${id}`, updatedFields);
      setResources(prev => prev.map(r => r.id === id ? response.data : r));
    } catch (error) {
      console.error('Failed to update resource', error);
    }
  }, []);

  const removeResource = useCallback(async (id) => {
    try {
      await api.delete(`/resources/${id}`);
      setResources(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      console.error('Failed to delete resource', error);
    }
  }, []);

  return { allResources: resources, addResource, editResource, removeResource };
};