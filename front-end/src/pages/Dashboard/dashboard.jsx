import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useChecklist } from "../../context/ChecklistContext";
import { issueService, chartService, activityService } from "../../services/dashboardService";
import DataTable from "./dataTable";
import "./dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { progress, progressColor } = useChecklist();
  const [issues, setIssues] = useState([]);
  const [chart, setChart] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const userName = user?.name || "User";

 
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const issuesData = issueService.getIssues();
    const chartData = chartService.getChart();
    const activitiesData = activityService.getActivities();
    setIssues(issuesData);
    setChart(chartData);
    setActivities(activitiesData);
    setLoading(false);
  };

 
  const refreshData = () => {
    setIssues(issueService.getIssues());
    setChart(chartService.getChart());
    setActivities(activityService.getActivities());
  };

 
  const handleCreate = (newIssue) => {
    issueService.createIssue(newIssue);
    refreshData();
  };

  const handleEdit = (id, updatedFields) => {
    issueService.updateIssue(id, updatedFields);
    refreshData();
  };

  const handleDelete = (id) => {
    issueService.deleteIssue(id);
    refreshData();
  };

  
  const overallScore = issues.length
    ? Math.round(
        (issues.filter((i) => i.severity !== 'high').length / issues.length) * 100
      )
    : 72;
  const activeIssues = issues.length;
  const urgentIssues = issues.filter((i) => i.severity === 'high').length;

  
  const getMonthlyChange = () => {
    if (!chart || chart.scores.length < 2) return 0;
    const lastMonth = chart.scores[chart.scores.length - 1];
    const prevMonth = chart.scores[chart.scores.length - 2];
    return Math.round(lastMonth - prevMonth);
  };
  const monthlyChange = getMonthlyChange();

  
  const formatTimestamp = (timestamp) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'just now';
  };

  return (
    <>
      {/* Welcome section */}
      <section className="welcome-section">
        <h2>Welcome back, {userName}!</h2>
        <p>Here's your current accessibility status</p>
        <button onClick={logout}>Logout</button>
      </section>

     
      <section className="metric-row">
        <div className="metric-card">
          <h3>OVERALL SCORE</h3>
          <p className="metric-value primary">{overallScore}%</p>
          <p className={`metric-sub ${monthlyChange >= 0 ? 'green' : 'red'}`}>
            {monthlyChange >= 0 ? '+' : ''}{monthlyChange}% This month
          </p>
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
            {chart && chart.scores.map((score, idx) => (
              <div
                key={idx}
                className="chart-bar"
                style={{ height: `${score}%` }}
              ></div>
            ))}
          </div>
          <div className="chart-months">
            {chart && chart.months.map((month, idx) => (
              <span key={idx}>{month}</span>
            ))}
          </div>
        </div>

        {/* Issues table with full CRUD */}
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

      <section className="bottom-grid">
        <div className="quick-card">
          <h3>QUICK ACTIONS</h3>
          <Link to="/dashboard/checklist" className="secondary-btn">Complete Checklist</Link>
          <Link to="/dashboard/learn" className="secondary-btn">View Learning Resources</Link>
        </div>

        
        <div className="activity-card">
          <h3>RECENT ACTIVITY</h3>
          {activities.map((act) => (
            <p key={act.id}>
              {act.description} — {formatTimestamp(act.timestamp)}
            </p>
          ))}
        </div>
      </section>
    </>
  );
};

export default Dashboard;