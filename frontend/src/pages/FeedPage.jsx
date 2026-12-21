import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Stack } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PageTransition } from '../components/common/PageTransition';
import { SocialHeader } from '../components/layout/SocialHeader';
import { FEED_FILTERS } from '../config/constants';
import { GuestAuthGate } from '../features/auth/GuestAuthGate';
import { DesktopCommentsPanel } from '../features/comments/DesktopCommentsPanel';
import { CreatePostCard } from '../features/posts/CreatePostCard';
import { FeedList } from '../features/posts/FeedList';
import { FilterBar } from '../features/posts/FilterBar';
import { useFeedQuery } from '../features/posts/usePostQueries';
import { useDebounce } from '../hooks/useDebounce';

export default function FeedPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [panelDismissed, setPanelDismissed] = useState(false);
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

  // Flatten loaded posts once for comment panel selection lookup
  const loadedPosts = useMemo(() => {
    const list = [];
    const seen = new Set();
    for (const page of feedQuery.data?.pages || []) {
      for (const post of page.posts || []) {
        if (!seen.has(post.id)) {
          seen.add(post.id);
          list.push(post);
        }
      }
    }
    return list;
  }, [feedQuery.data]);

  // Select the first visible post initially on desktop, unless the user closed the panel
  useEffect(() => {
    if (!panelDismissed && !selectedPostId && loadedPosts.length > 0 && window.innerWidth >= 1200) {
      setSelectedPostId(loadedPosts[0].id);
    }
  }, [panelDismissed, selectedPostId, loadedPosts]);

  // Always read the live post object from React Query cache so counts stay synced
  const selectedPost = useMemo(
    () => (selectedPostId ? loadedPosts.find((p) => p.id === selectedPostId) || null : null),
    [selectedPostId, loadedPosts]
  );

  const handleSelectComments = (post) => {
    setPanelDismissed(false);
    setSelectedPostId(post.id);
  };

  const handleCloseComments = () => {
    setPanelDismissed(true);
    setSelectedPostId(null);
  };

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
      searchValue={searchInput}
      onSearchChange={setSearchInput}
      onSearchSubmit={() => feedQuery.refetch()}
      rightPanel={
        selectedPost ? (
          <DesktopCommentsPanel post={selectedPost} onClose={handleCloseComments} />
        ) : null
      }
    >
      <PageTransition>
        <Stack spacing={2}>
          <SocialHeader
            title="3W Socials"
            showSearch
            searchValue={searchInput}
            onSearchChange={setSearchInput}
            onSearchSubmit={() => feedQuery.refetch()}
          />

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <CreatePostCard inputRef={composerRef} />
          </Box>

          <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <FeedList
              query={feedQuery}
              searchQuery={debouncedSearch}
              selectedPostId={selectedPost?.id || null}
              onSelectComments={handleSelectComments}
              emptyTitle={activeFilter === 'mine' ? 'You have not posted yet' : 'No posts yet'}
              emptyDescription={
                activeFilter === 'mine'
                  ? 'Share your first text update or photo above!'
                  : 'Be the first to start a conversation on 3W Socials.'
              }
            />
          </Box>
        </Stack>
      </PageTransition>
      <GuestAuthGate />
    </AppShell>
  );
}
