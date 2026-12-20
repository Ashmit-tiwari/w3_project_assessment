import { Box, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { SocialHeader } from '../components/layout/SocialHeader';
import { EmptyState } from '../components/feedback/EmptyState';
import { ROUTES } from '../config/constants';
import { FeedList } from '../features/posts/FeedList';
import { useFeedQuery } from '../features/posts/usePostQueries';
import { useAuth } from '../providers/AuthContext';
import { Lock } from 'lucide-react';

export default function MyPostsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const feedQuery = useFeedQuery({
    sort: 'mine',
    enabled: isAuthenticated,
  });

  return (
    <AppShell>
      <Stack spacing={2}>
        <SocialHeader title="My Posts" showSearch={false} />

        <Box sx={{ px: { xs: 2, md: 0 } }}>
          {!isAuthenticated ? (
            <EmptyState
              icon={<Lock size={26} />}
              title="Sign in to view your posts"
              description="Once logged in, all posts you publish will appear here."
              actionLabel="Log in"
              onAction={() => navigate(ROUTES.login)}
            />
          ) : (
            <FeedList
              query={feedQuery}
              emptyTitle="No posts yet"
              emptyDescription="Publish your first text or image post from the Social feed."
              emptyActionLabel="Create a post"
              onEmptyAction={() => navigate(`${ROUTES.home}?compose=true`)}
            />
          )}
        </Box>
      </Stack>
    </AppShell>
  );
}
