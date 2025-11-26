// front-end/src/routes/AppRoutes.jsx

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

      {/* Existing Protected Dashboard Route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      
      {/* --- ADD THE LEARNING ROUTE --- */}
      <Route
        path="/learn"
        element={
          <ProtectedRoute>
            {/* Note: In a larger app, you'd wrap this in a layout component */}
            <LearningPage /> 
          </ProtectedRoute>
        }
      />
      {/* --------------------------------- */}

    </Routes>
  );
};

export default AppRoutes;