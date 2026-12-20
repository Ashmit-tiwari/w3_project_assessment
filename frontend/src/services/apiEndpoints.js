/**
 * Centralized REST API endpoints matching the provisional contract.
 * Update paths here if docs/API_CONTRACT.md introduces adjustments.
 */
export const API_ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
  },
  posts: {
    list: '/posts',
    create: '/posts',
    byId: (postId) => `/posts/${postId}`,
    delete: (postId) => `/posts/${postId}`,
    like: (postId) => `/posts/${postId}/like`,
    likes: (postId) => `/posts/${postId}/likes`,
    comments: (postId) => `/posts/${postId}/comments`,
  },
  users: {
    byId: (userId) => `/users/${userId}`,
    posts: (userId) => `/users/${userId}/posts`,
  },
};
