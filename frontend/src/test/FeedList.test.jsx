import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { FeedList } from '../features/posts/FeedList';

vi.mock('../features/posts/PostCard', () => ({
  PostCard: ({ post }) => <article>{post.text}</article>,
}));

const data = { pages: [{ posts: [{ id: '1', text: 'Already loaded' }] }] };

it('retains earlier posts and retries only the failed page', async () => {
  const fetchNextPage = vi.fn();
  render(<FeedList query={{ data, isError: true, isFetchNextPageError: true, fetchNextPage }} />);
  await waitFor(() => expect(screen.getByText('Already loaded')).toBeVisible());
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  expect(fetchNextPage).toHaveBeenCalledOnce();
});

it('allows manual pagination without an intersection observer', () => {
  vi.stubGlobal('IntersectionObserver', undefined);
  try {
    const fetchNextPage = vi.fn();
    render(<FeedList query={{ data, hasNextPage: true, fetchNextPage }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Load more posts' }));
    expect(fetchNextPage).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});

