import { useAuthContext } from "../context/AuthContext";

// Finish this feature when implementing the backend with JWT Security 
const ProtectedRoute = ({ children }) => {
  const { user } = useAuthContext();
  
 
  //if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;