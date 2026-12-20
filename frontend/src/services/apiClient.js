import axios from 'axios';
import { APP_CONFIG } from '../config/constants';

let onUnauthorizedCallback = null;

export function setUnauthorizedHandler(handler) {
  onUnauthorizedCallback = handler;
}

export const apiClient = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl,
  withCredentials: true,
  timeout: 65000,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => {
    // An SPA fallback can return HTTP 200 with index.html for a missing API rewrite.
    if (!response.data || typeof response.data !== 'object' || !('data' in response.data)) {
      throw new Error('The API returned an unexpected response. Please try again later.');
    }
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthCheck = requestUrl.includes('/auth/me') || requestUrl.includes('/auth/login');

    if (status === 401 && !isAuthCheck && typeof onUnauthorizedCallback === 'function') {
      onUnauthorizedCallback();
    }

    return Promise.reject(error);
  }
);
