import React from 'react';
import './dashboard.css';

function Dashboard() {

// placeholder data — replace with API-driven data later
return (
<main className="dashboardRoot">
<header className="dashboardHeader">
<h2>Welcome back, Business Admin </h2>
</header>

<section className="scoreCards">
<div className="card">
<h3>Overall Score</h3>
<p className="large">72%</p>
<p>🟢 +8%</p>
</div>

<div className="card">
<h3>Active Issues</h3>
<p className="large">12</p>
<p>🔴 3 Urgent</p>
</div>

<div className="card">
<h3>Compliance Status</h3>
<p className="large">65%</p>
<p>🟡 On Track</p>
</div>
</section>

<section className="mainGrid">
<div className="progressCard card">
<h3>Progress Over Time</h3>
<div className="chartPlaceholder">[Chart placeholder]</div>
</div>

<div className="commonIssues card">
<h3>Common Issues</h3>
<ul>
<li>🚪 Narrow doorways — 8 reports</li>
<li>📋 No Braille menus — 5 reports</li>
</ul>
</div>
</section>

<section className="actionsRow">
<button className="primary">Complete Checklist</button>
<button className="secondary">Create Improvement Plan</button>
</section>
</main>
);
}

export default Dashboard;