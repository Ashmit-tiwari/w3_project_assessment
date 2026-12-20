import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Stack } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PageTransition } from '../components/common/PageTransition';
import { SocialHeader } from '../components/layout/SocialHeader';
import { FEED_FILTERS } from '../config/constants';
import { CreatePostCard } from '../features/posts/CreatePostCard';
import { FeedList } from '../features/posts/FeedList';
import { FilterBar } from '../features/posts/FilterBar';
import { useFeedQuery } from '../features/posts/usePostQueries';
import { WelcomeTourBanner } from '../features/tour/WelcomeTourBanner';
import { useDebounce } from '../hooks/useDebounce';

export default function FeedPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);
  const composerRef = useRef(null);

  const selectedFilter = useMemo(
    () => FEED_FILTERS.find((f) => f.key === activeFilter) || FEED_FILTERS[0],
    [activeFilter]
  );

  const feedQuery = useFeedQuery({
    sort: selectedFilter.sort,
    search: debouncedSearch,
  });

  const loadedPostsCount = useMemo(
    () => feedQuery.data?.pages?.reduce((sum, page) => sum + (page.posts?.length || 0), 0) || 0,
    [feedQuery.data]
  );

  const recentAuthors = useMemo(() => {
    const map = new Map();
    for (const page of feedQuery.data?.pages || []) {
      for (const post of page.posts || []) {
        if (!post.author?.id) continue;
        const existing = map.get(post.author.id);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(post.author.id, {
            id: post.author.id,
            username: post.author.username,
            avatarUrl: post.author.avatarUrl || null,
            count: 1,
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [feedQuery.data]);

  const focusComposer = () => {
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => composerRef.current?.focus(), 220);
  };

  useEffect(() => {
    if (searchParams.get('compose') === 'true') {
      focusComposer();
      const next = new URLSearchParams(searchParams);
      next.delete('compose');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <AppShell
      onCreateClick={focusComposer}
      loadedPostsCount={loadedPostsCount}
      recentAuthors={recentAuthors}
      searchValue={searchInput}
      onSearchChange={setSearchInput}
      onSearchSubmit={() => feedQuery.refetch()}
    >
      <PageTransition>
        <Stack spacing={2}>
          <SocialHeader
            title="Social"
            showSearch
            searchValue={searchInput}
            onSearchChange={setSearchInput}
            onSearchSubmit={() => feedQuery.refetch()}
          />

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <WelcomeTourBanner />
          </Box>

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <CreatePostCard inputRef={composerRef} />
          </Box>

          <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <FeedList
              query={feedQuery}
              searchQuery={debouncedSearch}
              emptyTitle={activeFilter === 'mine' ? 'You have not posted yet' : 'No posts yet'}
              emptyDescription={
                activeFilter === 'mine'
                  ? 'Share your first text update or photo above!'
                  : 'Be the first to start a conversation on 3W Social.'
              }
            />
          </Box>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
