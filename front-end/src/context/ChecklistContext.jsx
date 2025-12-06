import React, { createContext, useState, useEffect, useContext } from 'react';

const ChecklistContext = createContext();

export const useChecklist = () => {
  const context = useContext(ChecklistContext);
  if (!context) {
    throw new Error('useChecklist must be used within a ChecklistProvider');
  }
  return context;
};

export const ChecklistProvider = ({ children }) => {
  const initialItems = [
    { id: 1, text: "Does the page look good", done: false, file: null },
    { id: 2, text: "Keyboard nav still need some work tbh", done: false, file: null },
    { id: 3, text: "Checkbox working ", done: false, file: null },
    { id: 4, text: "Does the toggle button break when it hasa filee in it", done: false, file: null },
    { id: 5, text: "Does the progress bar work", done: false, file: null },
    { id: 6, text: "Does the refresh keep suff saved", done: false, file: null },
    { id: 7, text: "Does the upload file work", done: false, file: null },
    { id: 8, text: "does the delete button still work", done: false, file: null },
  ];

  // Load from localStorage or use initial items
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("checklistItems");
    return saved ? JSON.parse(saved) : initialItems;
  });

  const [hideCompleted, setHideCompleted] = useState(() => {
    const saved = localStorage.getItem("hideCompleted");
    return saved === "true";
  });

  // Calculate progress
  const progress = items.length > 0 ? 
    (items.filter((i) => i.done).length / items.length) * 100 : 0;

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem("checklistItems", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("hideCompleted", hideCompleted);
  }, [hideCompleted]);

  
  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const addNewItem = (text) => {
    if (!text.trim()) return;
    
    const newEntry = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      file: null,
    };
    
    setItems((prev) => [...prev, newEntry]);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const uploadFile = (id, file) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, file: file.name } : item
      )
    );
  };

  const getProgressColor = () => {
    if (progress <= 40) return 'red';
    if (progress <= 70) return 'yellow';
    return 'green';
  };

  const getStatusText = () => {
    if (progress <= 40) return 'Needs Attention';
    if (progress <= 70) return 'On Track';
    return 'Excellent';
  };

  const value = {
    items,
    hideCompleted,
    progress: Math.round(progress),
    progressColor: getProgressColor(),
    statusText: getStatusText(),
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