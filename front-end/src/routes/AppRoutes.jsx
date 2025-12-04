

import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/Login/login";
import Dashboard from "../pages/Dashboard/dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import LearningPage from "../pages/Learning/LearningPage"; 
import ResourceDetailPage from "../pages/Learning/ResourceDetailPage";
import Checklist from "../pages/checklist/Checklist";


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

       <Route
        path="/checklist"
        element={
          <ProtectedRoute>
            <Checklist />
          </ProtectedRoute>
        }
        />

      <Route
        path="/resource/:resourceId"
        element={
          <ProtectedRoute>
            <ResourceDetailPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;