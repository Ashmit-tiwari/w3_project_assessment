import { APP_CONFIG } from '../config/constants';
import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './apiEndpoints';
import { mockService } from '../mocks/mockService';

export const userService = {
  async getProfile(userId, signal) {
    if (APP_CONFIG.useMocks) {
      return mockService.getUserProfile(userId);
    }
    const { data } = await apiClient.get(API_ENDPOINTS.users.byId(userId), { signal });
    return data?.data?.user ?? data?.user ?? data?.data ?? data;
  },

  async getUserPosts(userId, { cursor = null, limit = APP_CONFIG.feedPageSize } = {}, signal) {
    if (APP_CONFIG.useMocks) {
      return mockService.getUserPosts(userId, { cursor, limit });
    }
    const params = { limit };
    if (cursor) params.cursor = cursor;
    const { data } = await apiClient.get(API_ENDPOINTS.users.posts(userId), { params, signal });
    const inner = data?.data ?? data ?? {};
    return {
      posts: inner.posts ?? inner.items ?? [],
      nextCursor: inner.nextCursor ?? null,
      hasMore: Boolean(inner.hasMore ?? inner.nextCursor),
    };
  },
};
