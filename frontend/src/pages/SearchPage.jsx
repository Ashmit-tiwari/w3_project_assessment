import { useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import { Search as SearchIcon } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { SocialHeader } from '../components/layout/SocialHeader';
import { FeedList } from '../features/posts/FeedList';
import { FilterBar } from '../features/posts/FilterBar';
import { useFeedQuery } from '../features/posts/usePostQueries';
import { FEED_FILTERS } from '../config/constants';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchPage() {
  const [searchInput, setSearchInput] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const debouncedSearch = useDebounce(searchInput, 350);

  const selectedFilter = FEED_FILTERS.find((f) => f.key === activeFilter) || FEED_FILTERS[0];
  const feedQuery = useFeedQuery({
    sort: selectedFilter.sort,
    search: debouncedSearch,
    enabled: true,
  });

  return (
    <AppShell
      showFab={false}
      searchValue={searchInput}
      onSearchChange={setSearchInput}
      onSearchSubmit={() => feedQuery.refetch()}
    >
      <Stack spacing={2}>
        <SocialHeader
          title="Search"
          showSearch
          searchValue={searchInput}
          onSearchChange={setSearchInput}
          onSearchSubmit={() => feedQuery.refetch()}
        />

        <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />

        <Box sx={{ px: { xs: 2, md: 0 } }}>
          {!debouncedSearch.trim() ? (
            <Paper sx={{ p: 3, borderRadius: '16px', textAlign: 'center', mb: 2 }}>
              <SearchIcon size={24} style={{ opacity: 0.55, marginBottom: 8 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.25 }}>
                Discover posts & people
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Type a username or keyword above to search across the feed.
              </Typography>
            </Paper>
          ) : null}

          <FeedList
            query={feedQuery}
            searchQuery={debouncedSearch}
            emptyTitle="No posts found"
            emptyDescription="Try searching for a different topic or username."
          />
        </Box>
      </Stack>
    </AppShell>
  );
}
