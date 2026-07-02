import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('edgetwin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const normalized = {
      message: error.response?.data?.message || error.message || 'Request failed',
      status: error.response?.status,
      details: error.response?.data,
    };
    return Promise.reject(normalized);
  },
);

export default api;
