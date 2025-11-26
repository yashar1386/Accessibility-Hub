import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/login";
import Dashboard from "./pages/Dashboard/dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Learning from "./pages/Learning/LearningPage";
import ResourceDetailPage from "./pages/Learning/ResourceDetailPage";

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

          {/* New Learning Route */}
          <Route
            path="/learn"
            element={
              <ProtectedRoute>
                <Learning />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resource/:resourceId" // <--- Dynamic route to fetch specific resource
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