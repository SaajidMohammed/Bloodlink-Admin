import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://bloodlink-server-g6ee.onrender.com/api',
});

// Request interceptor to add the JWT to headers
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;