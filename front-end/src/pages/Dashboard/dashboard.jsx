import React from "react";
import { Link } from "react-router-dom"; 
import "./dashboard.css";
import { useAuthContext } from "../../context/AuthContext";
import { useChecklist } from "../../context/ChecklistContext";


const Dashboard = () => {
  // Fake user + dummy metrics
  const { user, logout } = useAuthContext();
  const { progress, progressColor, statusText } = useChecklist();

  const userName = user?.name || "User";
  const businessName = "Accessibility Business Ltd"; 


const getColorClass = (percentage) => {
    if (percentage <= 40) return 'red';
    if (percentage <= 70) return 'yellow';
    return 'green';
  };


  return (
    <div className="dashboard-container">

      
      <header className="dashboard-header">
        <div className="logo">ACCESSIBILITY HUB</div>
        <div className="business-info">
          {businessName} <span className="user-icon">👤</span>
        </div>
      </header>

      
     
      <nav className="subnav">
        <Link to="/dashboard" className="active">Dashboard</Link>
        <Link to="/learn">Learn</Link>
        <Link to="/plan">Plan</Link>
        <Link to="/checklist">Checklist</Link>
      </nav>

      
      <section className="welcome-section">
        <h2>Welcome back, {userName}! </h2>
        <p>Here's your current accessibility status</p>
         <button onClick={logout}>Logout</button>
      </section>

      
      <section className="metric-row">
        <div className="metric-card">
          <h3>OVERALL SCORE</h3>
          <p className="metric-value primary">72%</p>
          <p className="metric-sub green"> +8% This month</p>
        </div>

        <div className="metric-card">
          <h3>ACTIVE ISSUES</h3>
          <p className="metric-value red">12</p>
          <p className="metric-sub red"> 3 Urgent</p>
        </div>

        <div className="metric-card">
          <h3>COMPLIANCE STATUS</h3>
          <p className={`metric-value ${progressColor}`}>
            {progress}%
          </p>
          <p className={`metric-sub ${progressColor}`}>
            {progress <= 40 ? 'Needs Work' : 
             progress <= 70 ? 'On Track' : 'Excellent'}
          </p>
        </div>
      </section>

      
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
          <h3>COMMON ISSUES</h3>

          <div className="issue">
            <h4>Narrow Doorways</h4>
            <p>Main entrance below 32 inches wide</p>
            <p className="severity red">High Severity • 8 reports</p>
            
            <Link to="/plan" className="primary-btn">Add to Plan</Link> 
          </div>

          <div className="issue">
            <h4>No Braille Menus</h4>
            <p>Missing accessible menu formats</p>
            <p className="severity yellow">Medium Severity • 5 reports</p>
            <Link to="/plan" className="primary-btn">Add to Plan</Link>
          </div>
        </div>
      </section>

      
      <section className="bottom-grid">

        
        <div className="quick-card">
          <h3>QUICK ACTIONS</h3>
          <Link to="/checklist" className="secondary-btn"> Complete Checklist</Link>
          <Link to="/plan" className="secondary-btn"> Create Improvement Plan</Link>
          <Link to="/learn" className="secondary-btn"> View Learning Resources</Link>
          <Link to="/report" className="secondary-btn">Generate Report</Link> {/*Create report functionality later */}
        </div>

     
        <div className="activity-card">
          <h3>RECENT ACTIVITY</h3>
{/*Make these dynamic */}
          <p> Issue resolved: Door width — 2 hours ago</p>
          <p> New issue: Bathroom access — 5 hours ago</p>
          <p> Checklist item completed — 1 day ago</p>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;