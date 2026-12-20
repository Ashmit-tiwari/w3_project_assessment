export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || '3W Social',
  tagline: 'Share ideas, moments & conversations',
  maxPostLength: 1000,
  maxCommentLength: 500,
  maxImageSizeBytes: 5 * 1024 * 1024, // 5 MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  feedPageSize: 10,
  searchDebounceMs: 350,
  apiBaseUrl: import.meta.env.PROD ? '/api' : import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  useMocks: import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS === 'true',
};

export const ROUTES = {
  home: '/',
  search: '/search',
  myPosts: '/my-posts',
  profile: '/profile',
  userProfile: '/profile/:userId',
  postDetail: '/posts/:postId',
  login: '/login',
  signup: '/signup',
  settings: '/settings',
};

export const FEED_FILTERS = [
  { key: 'all', label: 'All Posts', sort: 'latest' },
  { key: 'liked', label: 'Most Liked', sort: 'most_liked' },
  { key: 'commented', label: 'Most Commented', sort: 'most_commented' },
  { key: 'mine', label: 'My Posts', sort: 'mine', requiresAuth: true },
];

export const QUICK_EMOJIS = [
  '😀', '😂', '😍', '🔥', '👍', '🙌', '🎉', '💡',
  '🚀', '💯', '❤️', '👏', '✨', '😎', '🤔', '🌟',
  '📸', '🎯', '✅', '🙏', '😄', '🤩', '💪', '☕',
];
