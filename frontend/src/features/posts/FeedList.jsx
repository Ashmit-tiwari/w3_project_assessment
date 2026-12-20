import { useEffect, useMemo, useRef } from 'react';
import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { motion } from 'motion/react';
import { CheckCircle2, FileText, SearchX } from 'lucide-react';
import { EmptyState } from '../../components/feedback/EmptyState';
import { ErrorState } from '../../components/feedback/ErrorState';
import { FeedSkeletonList } from '../../components/feedback/PostSkeleton';
import { extractErrorMessage } from '../../utils/formatters';
import { PostCard } from './PostCard';

export function FeedList({
  query,
  searchQuery = '',
  emptyTitle = 'No posts yet',
  emptyDescription = 'Be the first to share something with the community!',
  emptyActionLabel,
  onEmptyAction,
}) {
  const sentinelRef = useRef(null);
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = query;

  // Deduplicate posts across cursor pages defensively
  const posts = useMemo(() => {
    if (!data?.pages) return [];
    const seen = new Set();
    const list = [];
    for (const page of data.pages) {
      for (const post of page.posts || []) {
        if (!seen.has(post.id)) {
          seen.add(post.id);
          list.push(post);
        }
      }
    }
    return list;
  }, [data]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasNextPage || isFetchingNextPage || isFetchNextPageError) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  if (isLoading) {
    return <FeedSkeletonList count={3} />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Could not load feed"
        message={extractErrorMessage(error, 'Failed to load posts. Please try again.')}
        onRetry={refetch}
      />
    );
  }

  if (posts.length === 0) {
    const isSearch = Boolean(searchQuery.trim());
    return (
      <EmptyState
        icon={isSearch ? <SearchX size={26} /> : <FileText size={26} />}
        title={isSearch ? 'No matching posts' : emptyTitle}
        description={
          isSearch
            ? `No posts or users matched "${searchQuery.trim()}". Try a different keyword.`
            : emptyDescription
        }
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <Stack spacing={2}>
      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.24,
            delay: Math.min(index, 4) * 0.04,
            ease: 'easeOut',
          }}
        >
          <PostCard post={post} isTourTarget={index === 0} />
        </motion.div>
      ))}

      {/* Infinite scroll sentinel */}
      <Box ref={sentinelRef} sx={{ py: 2, textAlign: 'center' }}>
        {isFetchingNextPage && (
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
            <CircularProgress size={20} />
            <Typography variant="body2" color="text.secondary">
              Loading more posts...
            </Typography>
          </Stack>
        )}

        {isFetchNextPageError && (
          <Stack spacing={1} alignItems="center">
            <Typography variant="body2" color="error.main">
              Failed to load more posts.
            </Typography>
            <Button size="small" variant="outlined" onClick={() => fetchNextPage()}>
              Retry
            </Button>
          </Stack>
        )}

        {!hasNextPage && posts.length > 0 && !isFetchingNextPage && (
          <Stack direction="row" spacing={0.75} alignItems="center" justifyContent="center" sx={{ opacity: 0.7 }}>
            <CheckCircle2 size={15} />
            <Typography variant="caption" color="text.secondary">
              You&apos;re all caught up
            </Typography>
          </Stack>
        )}
      </Box>
    </Stack>
  );
}
