import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/login";
import Dashboard from "./pages/Dashboard/dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { ChecklistProvider } from "./context/ChecklistContext";
import LearningPage from "./pages/Learning/LearningPage";
import ResourceDetailPage from "./pages/Learning/ResourceDetailPage"; 
import Checklist from "./pages/checklist/Checklist";
 

function App() {
  return (
    <AuthProvider>
      <ChecklistProvider>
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
          
          
          <Route
            path="/resource/:resourceId"
            element={
              <ProtectedRoute>
                <ResourceDetailPage />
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


        </Routes>
      </ChecklistProvider>
    </AuthProvider>
  );
}

export default App;