import { Outlet, NavLink } from "react-router-dom";
import "./dashboard.css"; // make sure styles are imported

const DashboardLayout = () => {
  return (
    <div className="dashboard-container">
      {/* Persistent header */}
      <header className="dashboard-header">
        <div className="logo">ACCESSIBILITY HUB</div>
        <div className="business-info">
          Accessibility Business Ltd <span className="user-icon">👤</span>
        </div>
      </header>

      {/* Persistent sub-navigation */}
      <nav className="subnav">
        <NavLink to="/dashboard" end className={({ isActive }) => isActive ? "active" : ""}>
          Dashboard
        </NavLink>
        <NavLink to="/dashboard/learn" className={({ isActive }) => isActive ? "active" : ""}>
          Learn
        </NavLink>
        <NavLink to="/dashboard/plan" className={({ isActive }) => isActive ? "active" : ""}>
          Plan
        </NavLink>
        <NavLink to="/dashboard/checklist" className={({ isActive }) => isActive ? "active" : ""}>
          Checklist
        </NavLink>
        <NavLink to="/dashboard/report" className={({ isActive }) => isActive ? "active" : ""}>
          Report
        </NavLink>
      </nav>

      
      <Outlet />
    </div>
  );
};

export default DashboardLayout;