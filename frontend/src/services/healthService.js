import apiClient from './apiClient.js';

/**
 * Query the backend health-check endpoint.
 */
export const checkApiHealth = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};
