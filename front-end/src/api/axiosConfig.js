import axios from 'axios';


const getApiBaseUrl = () => {
  if (typeof process !== 'undefined' && process.env && process.env.FRONTEND_APP_API_URL) {
    return process.env.FRONTEND_APP_API_URL;
  }
  
  return 'http://localhost:8080/api';
};

const API_URL = getApiBaseUrl();

const instance = axios.create({
  baseURL: API_URL,
});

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


instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default instance;