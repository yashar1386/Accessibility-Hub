import { createContext, useState, useEffect } from "react";
import api from "../api/axiosConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
    
      setIsAuthenticated(true);
      
      setUser({ email: "user@example.com", businessName: "Business" });
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, email: userEmail, businessName } = response.data;
      localStorage.setItem('token', token);
      setIsAuthenticated(true);
      setUser({ email: userEmail, businessName });
      return response.data;
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const register = async (businessName, email, password) => {
    try {
      const response = await api.post('/auth/register', {
        businessName,
        email,
        password,
      });
      const { token, email: userEmail, businessName: bizName } = response.data;
      localStorage.setItem('token', token);
      setIsAuthenticated(true);
      setUser({ email: userEmail, businessName: bizName });
      return response.data;
    } catch (error) {
      console.error('Registration failed', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};