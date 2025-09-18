import axios from 'axios';
import { APP_CONFIG } from '../constants';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL,
  timeout: 120000, // Increased timeout to 2 minutes for simulation processing
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Disable credentials to avoid CORS issues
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
      console.log('Sending request to:', APP_CONFIG.API_BASE_URL + '/simulate');
      console.log('Request data:', formData);
      console.log('Request data type:', typeof formData);
      console.log('Request data keys:', Object.keys(formData));
      console.log('Boolean values:', {
        TimeStepCorrel_Bool: formData.TimeStepCorrel_Bool,
        NumDefaultCorrel_Bool: formData.NumDefaultCorrel_Bool,
        FloorPercentiles_Bool: formData.FloorPercentiles_Bool
      });
      
      const response = await apiClient.post('/simulate', formData);
      
      console.log('Axios response:', response);
      console.log('Response data:', response.data);
      console.log('Response data type:', typeof response.data);
      
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      console.error('Error response:', error.response);
      throw new Error(error.response?.data?.detail || 'Simulation failed');
    }
  },
};

// User service (for future use)
export const userService = {
  // Add user-related API calls here
};

export default apiClient;
