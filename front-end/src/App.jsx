import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ChecklistProvider } from "./context/ChecklistContext";
import LoginPage from "./pages/Login/loginPage"; 
import Checklist from "./pages/checklist/Checklist"; 
import DashboardLayout from "./pages/Dashboard/dashboardLayout";
import DashboardHome from "./pages/Dashboard/dashboardHome";
import Learn from "./pages/Learning/LearningPage"; 
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <ChecklistProvider>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="learn" element={<Learn />} />
            <Route path="checklist" element={<Checklist />} />
          </Route>
        </Routes>
      </ChecklistProvider>
    </AuthProvider>
  );
}

export default App;