import axios from 'axios';
import { backendConfig } from '../authConfig';

// Create axios instance
const api = axios.create({
  baseURL: backendConfig.apiBaseUrl,
  timeout: 10000,
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  async (config) => {
    // Get token from MSAL (you'll need to pass the instance from components)
    // For now, we'll handle this in individual functions
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.error('Unauthorized access - token may be expired');
    }
    return Promise.reject(error);
  }
);

export const onboardCustomer = async (customerData) => {
  try {
    const response = await api.post('/customers/onboard', customerData);
    return response.data;
  } catch (error) {
    console.error('Error onboarding customer:', error);
    throw error;
  }
};

export const getDashboardData = async () => {
  try {
    const response = await api.get('/dashboard');
    return response.data;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

export const getCustomers = async () => {
  try {
    const response = await api.get('/customers');
    return response.data;
  } catch (error) {
    console.error('Error fetching customers:', error);
    throw error;
  }
};

export default api;
