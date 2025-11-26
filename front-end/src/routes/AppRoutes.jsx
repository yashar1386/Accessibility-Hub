

import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/Login/login";
import Dashboard from "../pages/Dashboard/dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
// --- Import the new page ---
import LearningPage from "../pages/Learning/LearningPage"; 
// ---------------------------

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      
      
      <Route
        path="/learn"
        element={
          <ProtectedRoute>
            <LearningPage /> 
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;