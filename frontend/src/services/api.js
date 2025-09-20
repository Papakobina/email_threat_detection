import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const emailAPI = {
  analyzeEmail: (emailData) => api.post('/analyze/', emailData),
  getHistory: () => api.get('/history/'),
  getStats: () => api.get('/stats/'),
};

export default api;
