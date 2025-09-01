import axios from 'axios';
import { APP_CONFIG } from '../constants';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('authToken');
    }
    return Promise.reject(error);
  }
);

// Simulation service
export const simulationService = {
  runSimulation: async (formData) => {
    try {
      const response = await apiClient.post('/simulate', formData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Simulation failed');
    }
  },
};

// User service (for future use)
export const userService = {
  // Add user-related API calls here
};

export default apiClient;
