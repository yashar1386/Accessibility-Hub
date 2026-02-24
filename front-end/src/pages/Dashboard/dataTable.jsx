// components/DataTable.jsx
import { useState } from 'react';
import './dataTable.css'; 

const DataTable = ({ data, onDelete, onEdit, onCreate }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium',
    reports: 0,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openCreateModal = () => {
    setEditingIssue(null);
    setFormData({ title: '', description: '', severity: 'medium', reports: 0 });
    setShowModal(true);
  };

  const openEditModal = (issue) => {
    setEditingIssue(issue);
    setFormData({
      title: issue.title,
      description: issue.description,
      severity: issue.severity,
      reports: issue.reports,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingIssue) {
      onEdit(editingIssue.id, formData);
    } else {
      onCreate(formData);
    }
    setShowModal(false);
  };

  return (
    <div className="data-table-container">
      <button className="primary-btn" onClick={openCreateModal}>
        + Add New Issue
      </button>

      <table className="issues-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Severity</th>
            <th>Reports</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((issue) => (
            <tr key={issue.id}>
              <td>{issue.title}</td>
              <td>{issue.description}</td>
              <td className={`severity-${issue.severity}`}>{issue.severity}</td>
              <td>{issue.reports}</td>
              <td>
                <button className="edit-btn" onClick={() => openEditModal(issue)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => onDelete(issue.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for Create/Edit */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editingIssue ? 'Edit Issue' : 'New Issue'}</h3>
            <form onSubmit={handleSubmit}>
              <label>
                Title:
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <label>
                Description:
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <label>
                Severity:
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleInputChange}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </label>
              <label>
                Reports:
                <input
                  type="number"
                  name="reports"
                  value={formData.reports}
                  onChange={handleInputChange}
                  min="0"
                  required
                />
              </label>
              <div className="modal-actions">
                <button type="submit" className="primary-btn">
                  Save
                </button>
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;