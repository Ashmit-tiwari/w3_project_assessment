import { APP_CONFIG } from '../config/constants';
import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './apiEndpoints';

function unwrapFeed(payload) {
  const inner = payload?.data ?? payload ?? {};
  return {
    posts: inner.posts ?? inner.items ?? [],
    nextCursor: inner.nextCursor ?? null,
    hasMore: Boolean(inner.hasMore ?? inner.nextCursor),
  };
}

export const postService = {
  async getPosts({ cursor = null, limit = APP_CONFIG.feedPageSize, sort = 'latest', search = '' } = {}, signal) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.getPosts({ cursor, limit, sort, search });
    }
    const params = { limit, sort };
    if (cursor) params.cursor = cursor;
    if (search?.trim()) params.search = search.trim();
    const { data } = await apiClient.get(API_ENDPOINTS.posts.list, { params, signal });
    return unwrapFeed(data);
  },

  async getPostById(postId, signal) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.getPostById(postId);
    }
    const { data } = await apiClient.get(API_ENDPOINTS.posts.byId(postId), { signal });
    return data?.data?.post ?? data?.data ?? data;
  },

  async createPost({ text = '', imageFile = null, onUploadProgress } = {}) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      if (onUploadProgress) {
        onUploadProgress(35);
        await new Promise((r) => setTimeout(r, 120));
        onUploadProgress(80);
        await new Promise((r) => setTimeout(r, 100));
        onUploadProgress(100);
      }
      return mockService.createPost({ text, imageFile });
    }

    const formData = new FormData();
    if (text.trim()) formData.append('text', text.trim());
    if (imageFile) formData.append('image', imageFile);

    const { data } = await apiClient.post(API_ENDPOINTS.posts.create, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (event) => {
        if (onUploadProgress && event.total) {
          onUploadProgress(Math.round((event.loaded * 100) / event.total));
        }
      },
    });
    return data?.data?.post ?? data?.data ?? data;
  },

  async deletePost(postId) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.deletePost(postId);
    }
    const { data } = await apiClient.delete(API_ENDPOINTS.posts.delete(postId));
    return data;
  },

  async likePost(postId) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.likePost(postId);
    }
    const { data } = await apiClient.put(API_ENDPOINTS.posts.like(postId));
    return data?.data?.post ?? data?.data ?? data;
  },

  async unlikePost(postId) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.unlikePost(postId);
    }
    const { data } = await apiClient.delete(API_ENDPOINTS.posts.like(postId));
    return data?.data?.post ?? data?.data ?? data;
  },

  async getPostLikes(postId, signal) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.getPostLikes(postId);
    }
    const { data } = await apiClient.get(API_ENDPOINTS.posts.likes(postId), { signal });
    return data?.data?.users ?? data?.data?.likes ?? data?.users ?? data?.data ?? [];
  },

  async getComments(postId, signal) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.getComments(postId);
    }
    const { data } = await apiClient.get(API_ENDPOINTS.posts.comments(postId), { signal });
    return data?.data?.comments ?? data?.comments ?? data?.data ?? [];
  },

  async createComment(postId, text) {
    if (import.meta.env.DEV && APP_CONFIG.useMocks) {
      const { mockService } = await import('../mocks/mockService');
      return mockService.createComment(postId, text);
    }
    const { data } = await apiClient.post(API_ENDPOINTS.posts.comments(postId), {
      text: text.trim(),
    });
    const inner = data?.data ?? data;
    return {
      comment: inner?.comment ?? inner,
      commentsCount: inner?.commentsCount,
    };
  },
};
