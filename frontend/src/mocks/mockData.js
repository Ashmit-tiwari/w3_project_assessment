/**
 * Development-only fictional seed data.
 * Only loaded when VITE_USE_MOCKS=true.
 */

const now = Date.now();
const min = 60 * 1000;
const hr = 60 * min;
const day = 24 * hr;

export const INITIAL_MOCK_USERS = [
  {
    id: 'user-aarav',
    username: 'aarav_dev',
    email: 'aarav@example.com',
    bio: 'Frontend engineer building clean interfaces and sharing UI notes.',
    createdAt: new Date(now - 45 * day).toISOString(),
    avatarUrl: null,
  },
  {
    id: 'user-priya',
    username: 'priya.designs',
    email: 'priya@example.com',
    bio: 'Product designer obsessed with typography, dark palettes, and tiny details.',
    createdAt: new Date(now - 38 * day).toISOString(),
    avatarUrl: null,
  },
  {
    id: 'user-rohan',
    username: 'rohan_builds',
    email: 'rohan@example.com',
    bio: 'Full-stack learner documenting React & Node experiments every week.',
    createdAt: new Date(now - 22 * day).toISOString(),
    avatarUrl: null,
  },
  {
    id: 'user-ananya',
    username: 'ananya.codes',
    email: 'ananya@example.com',
    bio: 'Web performance enthusiast and coffee drinker.',
    createdAt: new Date(now - 14 * day).toISOString(),
    avatarUrl: null,
  },
  {
    id: 'user-vikram',
    username: 'vikram_k',
    email: 'vikram@example.com',
    bio: 'Sharing tech reads, photography, and weekend builds.',
    createdAt: new Date(now - 9 * day).toISOString(),
    avatarUrl: null,
  },
];

export const INITIAL_MOCK_POSTS = [
  {
    id: 'post-101',
    author: { id: 'user-priya', username: 'priya.designs', avatarUrl: null },
    text: 'Just finished refining our dark navy color tokens for the new social feed. Keeping border contrast subtle (#252D40 on #151B2B) makes the cards feel way calmer on the eyes during late-night scrolling. What dark theme combo do you prefer?',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1080&q=80',
    likedBy: ['user-aarav', 'user-rohan', 'user-ananya', 'user-vikram'],
    comments: [
      {
        id: 'cmt-1',
        author: { id: 'user-aarav', username: 'aarav_dev', avatarUrl: null },
        text: 'Deep navy beats pure #000 every single time. Huge readability win!',
        createdAt: new Date(now - 25 * min).toISOString(),
      },
      {
        id: 'cmt-2',
        author: { id: 'user-rohan', username: 'rohan_builds', avatarUrl: null },
        text: 'Love the pill borders too — super crisp.',
        createdAt: new Date(now - 14 * min).toISOString(),
      },
    ],
    createdAt: new Date(now - 38 * min).toISOString(),
  },
  {
    id: 'post-102',
    author: { id: 'user-aarav', username: 'aarav_dev', avatarUrl: null },
    text: 'Quick React Query tip: optimistic updates on like buttons feel instantaneous when you snapshot the previous infinite query pages in `onMutate` and roll back cleanly in `onError`. Zero flicker, even on slow mobile networks.',
    imageUrl: null,
    likedBy: ['user-priya', 'user-ananya'],
    comments: [
      {
        id: 'cmt-3',
        author: { id: 'user-ananya', username: 'ananya.codes', avatarUrl: null },
        text: 'This + cancelling outgoing queries prevents so many race conditions.',
        createdAt: new Date(now - 2 * hr).toISOString(),
      },
    ],
    createdAt: new Date(now - 3 * hr).toISOString(),
  },
  {
    id: 'post-103',
    author: { id: 'user-vikram', username: 'vikram_k', avatarUrl: null },
    text: 'Evening desk setup before shipping the weekend build. Sometimes a clean workspace and a hot cup of coffee solve more bugs than Stack Overflow.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1080&q=80',
    likedBy: ['user-aarav', 'user-priya', 'user-rohan'],
    comments: [],
    createdAt: new Date(now - 7 * hr).toISOString(),
  },
  {
    id: 'post-104',
    author: { id: 'user-rohan', username: 'rohan_builds', avatarUrl: null },
    text: 'Just learned how clean cursor-based pagination is compared to offset pagination when new posts keep coming into a live feed.\n\nNo duplicate items shifting down when someone publishes a new post at the top of the list!',
    imageUrl: null,
    likedBy: ['user-aarav'],
    comments: [
      {
        id: 'cmt-4',
        author: { id: 'user-vikram', username: 'vikram_k', avatarUrl: null },
        text: 'Yep! Definitely worth setting up from day one.',
        createdAt: new Date(now - 1 * day + 2 * hr).toISOString(),
      },
    ],
    createdAt: new Date(now - 1 * day).toISOString(),
  },
  {
    id: 'post-105',
    author: { id: 'user-ananya', username: 'ananya.codes', avatarUrl: null },
    text: 'Testing responsive layouts across 320px all the way up to 1920px today. The trickiest part is always making sure filter pill bars scroll smoothly horizontally without triggering page-level overflow.',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1080&q=80',
    likedBy: ['user-priya', 'user-rohan', 'user-vikram', 'user-aarav'],
    comments: [
      {
        id: 'cmt-5',
        author: { id: 'user-priya', username: 'priya.designs', avatarUrl: null },
        text: 'Checking `min-width: 0` on flex children has saved me so many times!',
        createdAt: new Date(now - 1 * day - 4 * hr).toISOString(),
      },
      {
        id: 'cmt-6',
        author: { id: 'user-aarav', username: 'aarav_dev', avatarUrl: null },
        text: 'Facts! That single CSS property fixes 80% of mobile overflow bugs.',
        createdAt: new Date(now - 1 * day - 3 * hr).toISOString(),
      },
    ],
    createdAt: new Date(now - 2 * day).toISOString(),
  },
  {
    id: 'post-106',
    author: { id: 'user-priya', username: 'priya.designs', avatarUrl: null },
    text: 'Minimal typography + generous spacing + one strong primary blue accent = timeless UI. You rarely need flashy gradients to make an app feel modern.',
    imageUrl: null,
    likedBy: ['user-ananya', 'user-vikram'],
    comments: [],
    createdAt: new Date(now - 3 * day).toISOString(),
  },
  {
    id: 'post-107',
    author: { id: 'user-vikram', username: 'vikram_k', avatarUrl: null },
    text: '',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1080&q=80',
    likedBy: ['user-priya'],
    comments: [],
    createdAt: new Date(now - 4 * day).toISOString(),
  },
  {
    id: 'post-108',
    author: { id: 'user-aarav', username: 'aarav_dev', avatarUrl: null },
    text: 'Reminder for anyone building forms: always preserve the user’s draft if the network request fails. Nothing is more frustrating than typing out a thoughtful post and losing it to a flaky Wi-Fi blip.',
    imageUrl: null,
    likedBy: ['user-priya', 'user-rohan', 'user-ananya'],
    comments: [],
    createdAt: new Date(now - 5 * day).toISOString(),
  },
];
