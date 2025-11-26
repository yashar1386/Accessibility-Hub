import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/login";
import Dashboard from "./pages/Dashboard/dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import LearningPage from "./pages/Learning/LearningPage";
import ResourceDetailPage from "./pages/Learning/ResourceDetailPage"; // Added ResourceDetailPage import
 

function App() {
  return (
    <AuthProvider>
      
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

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
          
          {/* Dynamic route for viewing individual resources (R in CRUD) */}
          <Route
            path="/resource/:resourceId"
            element={
              <ProtectedRoute>
                <ResourceDetailPage />
              </ProtectedRoute>
            }
          />
          
       
        </Routes>
      
    </AuthProvider>
  );
}

export default App;