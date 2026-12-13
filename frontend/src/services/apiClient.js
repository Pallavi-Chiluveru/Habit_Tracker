import axios from 'axios';
import { expireAuthSession, getAuthToken } from './authSession.js';

const configuredOrigin = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const apiOrigin = configuredOrigin.replace(/\/api$/i, '');
const baseURL = apiOrigin ? `${apiOrigin}/api` : '/api';

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const isPublicAuthRequest = /\/auth\/(?:login|register|logout|forgot-password)(?:\?|$)/i.test(config.url || '');
  if (!isPublicAuthRequest) {
    const token = getAuthToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const headers = error.config?.headers;
    const sentBearerToken = Boolean(headers?.Authorization || headers?.get?.('Authorization'));
    if (error.response?.status === 401 && sentBearerToken) expireAuthSession();
    if (error.code === 'ECONNABORTED') {
      error.userMessage = 'The server took too long to respond. Please try again.';
    } else if (!error.response) {
      error.userMessage = 'Could not reach HabitFlow. Check your connection and try again.';
    } else if (error.response.status >= 500) {
      error.userMessage = 'HabitFlow is having trouble right now. Please try again shortly.';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
