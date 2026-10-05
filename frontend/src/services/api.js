import axios from 'axios';

export const DEPARTMENTS = [
  'AIML',
  'AIDS',
  'CSE',
  'CSE(DS)',
  'ME',
  'EE',
  'E&TC',
  'CE',
];

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('feedback_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle unauthorized responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (!error.config.url.includes('/auth/login')) {
        localStorage.removeItem('feedback_token');
        localStorage.removeItem('feedback_user');
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  getCurrentUser: () => api.get('/auth/me'),
};

export const feedbackAPI = {
  getAll: (params) => api.get('/feedback', { params }),
  submit: (data) => api.post('/feedback', data),
  delete: (id) => api.delete(`/feedback/${id}`),
  analyzeLive: (text) => api.post('/feedback/analyze-live', { text }),
};

export const analyticsAPI = {
  getOverview: (params) => api.get('/analytics/overview', { params }),
  getDetails: (params) => api.get('/analytics/details', { params }),
};

export const facultyAPI = {
  getOverview: (department) =>
    api.get('/faculty/overview', {
      params: department ? { department } : {},
    }),
};

export const usersAPI = {
  getAll: () => api.get('/users'),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const systemAPI = {
  getDepartments: () => api.get('/departments'),
  getHealth: () => api.get('/health'),
};

export default api;
