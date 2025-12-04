import React, { useState, useEffect } from "react";
import styles from "./Checklist.module.css";

function Checklist() {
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

  {/* Loads up temporrary checklist */}
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("checklistItems");
    return saved ? JSON.parse(saved) : initialItems;
  });

  {/* Load saved toggle state */}
  const [hideCompleted, setHideCompleted] = useState(() => {
    const saved = localStorage.getItem("hideCompleted");
    return saved === "true" ? true : false;
  });

  const [newItem, setNewItem] = useState("");

  {/* Save checklist whenever it changes */}
  useEffect(() => {
    localStorage.setItem("checklistItems", JSON.stringify(items));
  }, [items]);

  {/* Save hideCompleted toggle */}
  useEffect(() => {
    localStorage.setItem("hideCompleted", hideCompleted);
  }, [hideCompleted]);

  {/* Toggle completion */}
  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  {/* Add a new item */}
  const addNewItem = () => {
    if (!newItem.trim()) return;

    const newEntry = {
      id: Date.now(),
      text: newItem.trim(),
      done: false,
      file: null,
    };

    setItems((prev) => [...prev, newEntry]);
    setNewItem("");
  };

  {/* Delete item */}
  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  {/* File upload */}
  const uploadFile = (id, file) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, file: file.name } : item
      )
    );
  };

  const progress =
    (items.filter((i) => i.done).length / items.length) * 100;

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <header className={styles.header}>
        <h1 className={styles.title} style={{ color: "white" }}>
          Compliance Checklist
        </h1>
        <p className={styles.subtitle}>
          Track accessibility requirements and see progress in real time.
        </p>
      </header>

      {/* PROGRESS BAR */}
      <div className={styles.progressCard}>
        <span className={styles.progressLabel}>Overall Progress</span>

        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <span className={styles.progressPercent}>
          {Math.round(progress)}%
        </span>
      </div>

      {/* ADD NEW ITEM */}
      <div style={{ marginBottom: "1.5rem", display: "flex", gap: "10px" }}>
        <input
          className={styles.addInput}
          type="text"
          placeholder="Add a new item…"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={addNewItem}
          style={{
            background: "var(--primary)",
            color: "white",
            border: "none",
            padding: "0 18px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          + Add
        </button>
      </div>

      {/* HIDE COMPLETED TOGGLE */}
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "1.2rem",
          color: "white",
        }}
      >
        <input
          type="checkbox"
          checked={hideCompleted}
          onChange={() => setHideCompleted(!hideCompleted)}
        />
        Hide completed items
      </label>

      {/* CHECKLIST ITEMS */}
      <div className={styles.checklistContainer}>
        {items
          .filter((i) => (hideCompleted ? !i.done : true))
          .map((item) => (
            <div
              key={item.id}
              className={`${styles.itemCard} ${
                item.done ? styles.completed : ""
              }`}
              onClick={() => toggleItem(item.id)}
            >
              {/* CHECK */}
              <div className={styles.checkbox}>
                {item.done && <div className={styles.checkmark}>✔</div>}
              </div>

              {/* TEXT */}
              <p className={styles.itemText}>{item.text}</p>

              {/* FILE UPLOAD */}
              <input
                type="file"
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => uploadFile(item.id, e.target.files[0])}
                style={{ marginLeft: "auto" }}
              />

              {/* DELETE BUTTON */}
              <button
                className={styles.deleteBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  deleteItem(item.id);
                }}
              >
                ✖
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Checklist;