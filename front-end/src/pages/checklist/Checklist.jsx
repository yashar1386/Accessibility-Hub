import React, { useState } from "react";
import styles from "./Checklist.module.css";
import { useChecklist } from "../../context/ChecklistContext"; 

function Checklist() {
  const {
    items,
    hideCompleted,
    progress,
    progressColor,
    statusText,
    toggleItem,
    addNewItem,
    deleteItem,
    uploadFile,
    setHideCompleted,
  } = useChecklist();

  const [newItem, setNewItem] = useState("");

  const handleAddNewItem = () => {
    addNewItem(newItem);
    setNewItem("");
  };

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
            style={{ 
              width: `${progress}%`,
              backgroundColor: progressColor 
            }}
          ></div>
        </div>
        <span className={styles.progressPercent}>
          {progress}% - {statusText}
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
          onClick={handleAddNewItem}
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