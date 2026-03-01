import axios from 'axios';

const API_URL = process.env.FRONTEND_APP_API_URL || 'http://localhost:8080/api';

const instance = axios.create({
  baseURL: API_URL,
});

// Request interceptor: attach JWT token to every request
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 Unauthorized (token expired)
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      // Optionally redirect to login page
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default instance;