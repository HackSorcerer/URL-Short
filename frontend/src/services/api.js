import axios from 'axios';

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:8001';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const urlService = {
  // Generate short URL
  generateShortUrl: async (longUrl) => {
    try {
      const response = await api.post('/url', { url: longUrl });
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('URL is required');
      }
      if (error.response?.status === 500) {
        throw new Error('Server error. Please try again later.');
      }
      if (!error.response) {
        throw new Error('Network error. Please check your connection.');
      }
      throw new Error(error.response?.data?.error || 'Failed to generate short URL');
    }
  },

  // Get analytics for a short URL
  getAnalytics: async (shortId) => {
    try {
      const response = await api.get(`/url/analytics/${shortId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Short URL not found');
      }
      if (error.response?.status === 500) {
        throw new Error('Server error. Please try again later.');
      }
      if (!error.response) {
        throw new Error('Network error. Please check your connection.');
      }
      throw new Error(error.response?.data?.error || 'Failed to fetch analytics');
    }
  },

  // Get full short URL
  getFullShortUrl: (shortId) => {
    return `${API_BASE_URL}/${shortId}`;
  },

  // Validate URL format
  validateUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
};

export default api; 