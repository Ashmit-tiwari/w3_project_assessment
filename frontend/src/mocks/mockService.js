import { INITIAL_MOCK_POSTS, INITIAL_MOCK_USERS } from './mockData';

/**
 * Isolated development-only mock backend service.
 * NEVER imported or invoked unless VITE_USE_MOCKS === 'true'.
 * Stores only fictional demo session id & posts in memory.
 */
let users = INITIAL_MOCK_USERS.map((u) => ({ ...u }));
let posts = INITIAL_MOCK_POSTS.map((p) => ({
  ...p,
  likedBy: [...p.likedBy],
  comments: p.comments.map((c) => ({ ...c })),
}));

let currentUserId = null;
const mockPasswords = new Map();
users.forEach((u) => mockPasswords.set(u.email, 'Password@123'));

const delay = (ms = 240) => new Promise((resolve) => setTimeout(resolve, ms));

function formatUser(user) {
  if (!user) return null;
  const userPostsCount = posts.filter((p) => p.author.id === user.id).length;
  return {
    id: user.id,
    username: user.username,
    bio: user.bio || '',
    avatarUrl: user.avatarUrl || null,
    createdAt: user.createdAt,
    postsCount: userPostsCount,
  };
}

function formatPost(post) {
  return {
    id: post.id,
    author: { ...post.author },
    text: post.text,
    imageUrl: post.imageUrl,
    likesCount: post.likedBy.length,
    commentsCount: post.comments.length,
    isLiked: currentUserId ? post.likedBy.includes(currentUserId) : false,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt || null,
  };
}

function makeError(message, status = 400) {
  const err = new Error(message);
  err.response = { status, data: { message } };
  return err;
}

export const mockService = {
  async getMe() {
    await delay(120);
    if (!currentUserId) return null;
    const found = users.find((u) => u.id === currentUserId);
    return formatUser(found);
  },

  async login({ email, password }) {
    await delay(300);
    const normalized = String(email || '').trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalized);
    if (!user) {
      throw makeError('Invalid email or password. Try aarav@example.com / Password@123.', 401);
    }
    const storedPwd = mockPasswords.get(user.email);
    if (storedPwd && password !== storedPwd) {
      throw makeError('Invalid email or password.', 401);
    }
    currentUserId = user.id;
    return formatUser(user);
  },

  async register({ username, email, password }) {
    await delay(350);
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanUsername = String(username || '').trim();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      throw makeError('An account with this email already exists.', 409);
    }
    if (users.some((u) => u.username.toLowerCase() === cleanUsername.toLowerCase())) {
      throw makeError('That username is already taken.', 409);
    }
    const newUser = {
      id: `user-${Date.now()}`,
      username: cleanUsername,
      email: cleanEmail,
      bio: 'New member of 3W Social.',
      avatarUrl: null,
      createdAt: new Date().toISOString(),
    };
    users = [newUser, ...users];
    mockPasswords.set(cleanEmail, password);
    currentUserId = newUser.id;
    return formatUser(newUser);
  },

  async logout() {
    await delay(120);
    currentUserId = null;
    return { success: true };
  },

  async getPosts({ cursor = null, limit = 6, sort = 'latest', search = '' } = {}) {
    await delay(260);
    let filtered = [...posts];

    const q = String(search || '').trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.text.toLowerCase().includes(q) ||
          p.author.username.toLowerCase().includes(q)
      );
    }

    if (sort === 'mine') {
      if (!currentUserId) return { posts: [], nextCursor: null, hasMore: false };
      filtered = filtered.filter((p) => p.author.id === currentUserId);
    }

    if (sort === 'most_liked') {
      filtered.sort((a, b) => b.likedBy.length - a.likedBy.length || b.createdAt.localeCompare(a.createdAt));
    } else if (sort === 'most_commented') {
      filtered.sort((a, b) => b.comments.length - a.comments.length || b.createdAt.localeCompare(a.createdAt));
    } else {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    const startIndex = cursor ? Math.max(0, Number(cursor)) : 0;
    const slice = filtered.slice(startIndex, startIndex + limit);
    const nextIndex = startIndex + slice.length;
    const hasMore = nextIndex < filtered.length;

    return {
      posts: slice.map(formatPost),
      nextCursor: hasMore ? String(nextIndex) : null,
      hasMore,
    };
  },

  async getPostById(postId) {
    await delay(180);
    const found = posts.find((p) => p.id === postId);
    if (!found) throw makeError('Post not found.', 404);
    return formatPost(found);
  },

  async createPost({ text = '', imageFile = null }) {
    await delay(380);
    if (!currentUserId) throw makeError('Please log in to create a post.', 401);
    const author = users.find((u) => u.id === currentUserId);
    const cleanText = String(text || '').trim();
    if (!cleanText && !imageFile) {
      throw makeError('Please write something or attach an image.', 400);
    }
    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : null;
    const newPost = {
      id: `post-${Date.now()}`,
      author: {
        id: author.id,
        username: author.username,
        avatarUrl: author.avatarUrl,
      },
      text: cleanText,
      imageUrl,
      likedBy: [],
      comments: [],
      createdAt: new Date().toISOString(),
    };
    posts = [newPost, ...posts];
    return formatPost(newPost);
  },

  async deletePost(postId) {
    await delay(220);
    if (!currentUserId) throw makeError('Authentication required.', 401);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    if (target.author.id !== currentUserId) throw makeError('You can only delete your own posts.', 403);
    posts = posts.filter((p) => p.id !== postId);
    return { success: true };
  },

  async likePost(postId) {
    await delay(150);
    if (!currentUserId) throw makeError('Please log in to like posts.', 401);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    if (!target.likedBy.includes(currentUserId)) {
      target.likedBy.push(currentUserId);
    }
    return formatPost(target);
  },

  async unlikePost(postId) {
    await delay(150);
    if (!currentUserId) throw makeError('Please log in to unlike posts.', 401);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    target.likedBy = target.likedBy.filter((id) => id !== currentUserId);
    return formatPost(target);
  },

  async getPostLikes(postId) {
    await delay(200);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    return target.likedBy
      .map((id) => users.find((u) => u.id === id))
      .filter(Boolean)
      .map((u) => ({ id: u.id, username: u.username, avatarUrl: u.avatarUrl || null }));
  },

  async getComments(postId) {
    await delay(200);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    return [...target.comments].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  },

  async createComment(postId, text) {
    await delay(260);
    if (!currentUserId) throw makeError('Please log in to comment.', 401);
    const target = posts.find((p) => p.id === postId);
    if (!target) throw makeError('Post not found.', 404);
    const cleanText = String(text || '').trim();
    if (!cleanText) throw makeError('Comment cannot be empty.', 400);
    const author = users.find((u) => u.id === currentUserId);
    const newComment = {
      id: `cmt-${Date.now()}`,
      author: {
        id: author.id,
        username: author.username,
        avatarUrl: author.avatarUrl || null,
      },
      text: cleanText,
      createdAt: new Date().toISOString(),
    };
    target.comments.push(newComment);
    return {
      comment: newComment,
      commentsCount: target.comments.length,
    };
  },

  async getUserProfile(userId) {
    await delay(200);
    const target = users.find((u) => u.id === userId);
    if (!target) throw makeError('User not found.', 404);
    const userPosts = posts.filter((p) => p.author.id === target.id);
    const totalLikesReceived = userPosts.reduce((sum, p) => sum + p.likedBy.length, 0);
    const totalCommentsReceived = userPosts.reduce((sum, p) => sum + p.comments.length, 0);
    return {
      ...formatUser(target),
      postsCount: userPosts.length,
      totalLikesReceived,
      totalCommentsReceived,
    };
  },

  async getUserPosts(userId, { cursor = null, limit = 10 } = {}) {
    await delay(220);
    const filtered = posts
      .filter((p) => p.author.id === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const startIndex = cursor ? Math.max(0, Number(cursor)) : 0;
    const slice = filtered.slice(startIndex, startIndex + limit);
    const nextIndex = startIndex + slice.length;
    const hasMore = nextIndex < filtered.length;
    return {
      posts: slice.map(formatPost),
      nextCursor: hasMore ? String(nextIndex) : null,
      hasMore,
    };
  },
};
