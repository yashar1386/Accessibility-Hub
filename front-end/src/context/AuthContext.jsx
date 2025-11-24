
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Persist login across refresh 
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [loading, setLoading] = useState(false);

  
  const login = async (email, password) => {
    setLoading(true);
    
    // Simulate API call 
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create realistic user data for demo
    const user = {
      id: Date.now(),
      name: email.split("@")[0], 
      email: email,
      role: "BUSINESS_OWNER",
      business: {
        id: 1,
        name: `${email.split("@")[0]}'s Business`,
        type: "RESTAURANT", 
        verified: true
      }
    };

    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    setLoading(false);
    
    return { success: true, user };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);