import { APP_CONFIG } from '../config/constants';
import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './apiEndpoints';

function unwrapUser(payload) {
  return payload?.data?.user ?? payload?.user ?? payload?.data ?? payload ?? null;
}

export const authService = {
  async getMe() {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.getMe();
    }
    const { data } = await apiClient.get(API_ENDPOINTS.auth.me);
    return unwrapUser(data);
  },

  async login(credentials) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.login(credentials);
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.login, credentials);
    return unwrapUser(data);
  },

  async register(payload) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.register(payload);
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.register, payload);
    return unwrapUser(data);
  },

  async logout() {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.logout();
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.logout);
    return data;
  },
};
