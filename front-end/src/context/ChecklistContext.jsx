import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axiosConfig';

const ChecklistContext = createContext();

export const useChecklist = () => {
  const context = useContext(ChecklistContext);
  if (!context) throw new Error('useChecklist must be used within ChecklistProvider');
  return context;
};

export const ChecklistProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [hideCompleted, setHideCompleted] = useState(false);

  useEffect(() => {
    fetchItems();
    
  }, []);

  const fetchItems = async () => {
    try {
      const response = await api.get('/checklist/items');
      setItems(response.data);
    } catch (error) {
      console.error('Failed to fetch checklist items', error);
    }
  };

 const toggleItem = async (id) => {
  try {
    const item = items.find(i => i.id === id);
    const response = await api.put(`/checklist/items/${id}`, {
      text: item.text,   // include the current text
      done: !item.done
    });
    setItems(prev => prev.map(i => i.id === id ? response.data : i));
  } catch (error) {
    console.error('Toggle failed', error);
  }
};

  const addNewItem = async (text) => {
    if (!text.trim()) return;
    try {
      const response = await api.post('/checklist/items', { text, done: false });
      setItems(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Add item failed', error);
    }
  };

  const deleteItem = async (id) => {
    try {
      await api.delete(`/checklist/items/${id}`);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (error) {
      console.error('Delete failed', error);
    }
  };

  const uploadFile = async (id, file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await api.post(`/checklist/items/${id}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setItems(prev => prev.map(i => i.id === id ? response.data : i));
    } catch (error) {
      console.error('File upload failed', error);
    }
  };

  // Progress calculation based on items
  const progress = items.length > 0 ? (items.filter(i => i.done).length / items.length) * 100 : 0;
  const progressColor = progress <= 40 ? 'red' : progress <= 70 ? 'yellow' : 'green';
  const statusText = progress <= 40 ? 'Needs Attention' : progress <= 70 ? 'On Track' : 'Excellent';

  const value = {
    items,
    hideCompleted,
    progress: Math.round(progress),
    progressColor,
    statusText,
    toggleItem,
    addNewItem,
    deleteItem,
    uploadFile,
    setHideCompleted,
  };

  return (
    <ChecklistContext.Provider value={value}>
      {children}
    </ChecklistContext.Provider>
  );
};