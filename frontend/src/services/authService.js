import { APP_CONFIG } from '../config/constants';
import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './apiEndpoints';
import { mockService } from '../mocks/mockService';

function unwrapUser(payload) {
  return payload?.data?.user ?? payload?.user ?? payload?.data ?? payload ?? null;
}

export const authService = {
  async getMe() {
    if (APP_CONFIG.useMocks) {
      return mockService.getMe();
    }
    const { data } = await apiClient.get(API_ENDPOINTS.auth.me);
    return unwrapUser(data);
  },

  async login(credentials) {
    if (APP_CONFIG.useMocks) {
      return mockService.login(credentials);
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.login, credentials);
    return unwrapUser(data);
  },

  async register(payload) {
    if (APP_CONFIG.useMocks) {
      return mockService.register(payload);
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.register, payload);
    return unwrapUser(data);
  },

  async logout() {
    if (APP_CONFIG.useMocks) {
      return mockService.logout();
    }
    const { data } = await apiClient.post(API_ENDPOINTS.auth.logout);
    return data;
  },
};
