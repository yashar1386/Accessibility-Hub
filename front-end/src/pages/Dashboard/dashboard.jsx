
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useChecklist } from "../../context/ChecklistContext";
import { issueService } from "../../services/dashboardService";
import DataTable from "./dataTable";
import "./dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { progress, progressColor } = useChecklist();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const userName = user?.name || "User";

  useEffect(() => {
    loadIssues();
  }, []);

  const loadIssues = () => {
    const data = issueService.getIssues();
    setIssues(data);
    setLoading(false);
  };

  const handleCreate = (newIssue) => {
    const created = issueService.createIssue(newIssue);
    setIssues((prev) => [...prev, created]);
  };

  const handleEdit = (id, updatedFields) => {
    const updated = issueService.updateIssue(id, updatedFields);
    if (updated) {
      setIssues((prev) =>
        prev.map((issue) => (issue.id === id ? updated : issue))
      );
    }
  };

  const handleDelete = (id) => {
    issueService.deleteIssue(id);
    setIssues((prev) => prev.filter((issue) => issue.id !== id));
  };

  const overallScore = issues.length
    ? Math.round((issues.filter((i) => i.severity !== 'high').length / issues.length) * 100)
    : 72;
  const activeIssues = issues.length;
  const urgentIssues = issues.filter((i) => i.severity === 'high').length;

  return (
    <>
      {/* Welcome section */}
      <section className="welcome-section">
        <h2>Welcome back, {userName}!</h2>
        <p>Here's your current accessibility status</p>
        <button onClick={logout}>Logout</button>
      </section>

      {/* Metric row */}
      <section className="metric-row">
        <div className="metric-card">
          <h3>OVERALL SCORE</h3>
          <p className="metric-value primary">{overallScore}%</p>
          <p className="metric-sub green">+8% This month</p>
        </div>
        <div className="metric-card">
          <h3>ACTIVE ISSUES</h3>
          <p className="metric-value red">{activeIssues}</p>
          <p className="metric-sub red">{urgentIssues} Urgent</p>
        </div>
        <div className="metric-card">
          <h3>COMPLIANCE STATUS</h3>
          <p className={`metric-value ${progressColor}`}>{progress}%</p>
          <p className={`metric-sub ${progressColor}`}>
            {progress <= 40 ? 'Needs Work' : progress <= 70 ? 'On Track' : 'Excellent'}
          </p>
        </div>
      </section>

      {/* Main grid */}
      <section className="main-grid">
        <div className="progress-card">
          <h3>PROGRESS OVER TIME</h3>
          <div className="fake-chart">
            <div className="chart-bar h-20"></div>
            <div className="chart-bar h-40"></div>
            <div className="chart-bar h-60"></div>
            <div className="chart-bar h-50"></div>
            <div className="chart-bar h-70"></div>
            <div className="chart-bar h-90"></div>
          </div>
          <div className="chart-months">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>

        <div className="common-issues-card">
          <h3>MANAGE ISSUES</h3>
          {loading ? (
            <p>Loading issues...</p>
          ) : (
            <DataTable
              data={issues}
              onCreate={handleCreate}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </section>

      {/* Bottom grid */}
      <section className="bottom-grid">
        <div className="quick-card">
          <h3>QUICK ACTIONS</h3>
          <Link to="/dashboard/checklist" className="secondary-btn">Complete Checklist</Link>
          <Link to="/dashboard/plan" className="secondary-btn">Create Improvement Plan</Link>
          <Link to="/dashboard/learn" className="secondary-btn">View Learning Resources</Link>
          <Link to="/dashboard/report" className="secondary-btn">Generate Report</Link>
        </div>
        <div className="activity-card">
          <h3>RECENT ACTIVITY</h3>
          <p>Issue resolved: Door width — 2 hours ago</p>
          <p>New issue: Bathroom access — 5 hours ago</p>
          <p>Checklist item completed — 1 day ago</p>
        </div>
      </section>
    </>
  );
};

export default Dashboard;