import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
  Box,
  Button,
  Divider,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { Calendar, LogOut, Settings, User as UserIcon } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { UserAvatar } from '../components/common/UserAvatar';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { AppShell } from '../components/layout/AppShell';
import { SocialHeader } from '../components/layout/SocialHeader';
import { ROUTES } from '../config/constants';
import { FeedList } from '../features/posts/FeedList';
import { useAuth } from '../providers/AuthContext';
import { userService } from '../services/userService';
import { extractErrorMessage } from '../utils/formatters';

export default function ProfilePage() {
  const { userId: routeUserId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, isAuthenticated, logout } = useAuth();

  const targetUserId = routeUserId || currentUser?.id || null;
  const isOwnProfile = Boolean(
    isAuthenticated && currentUser?.id && targetUserId === currentUser.id
  );

  const profileQuery = useQuery({
    queryKey: ['users', 'profile', targetUserId],
    queryFn: ({ signal }) => userService.getProfile(targetUserId, signal),
    enabled: Boolean(targetUserId),
  });

  const postsQuery = useInfiniteQuery({
    queryKey: ['users', 'posts', targetUserId],
    queryFn: ({ pageParam = null, signal }) =>
      userService.getUserPosts(targetUserId, { cursor: pageParam }, signal),
    initialPageParam: null,
    getNextPageParam: (lastPage) => (lastPage?.hasMore ? lastPage.nextCursor : undefined),
    enabled: Boolean(targetUserId),
  });

  const profile = profileQuery.data;

  const joinedLabel = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
    : null;

  return (
    <AppShell showFab={false}>
      <Stack spacing={2}>
        <SocialHeader title={isOwnProfile ? 'Profile' : 'Member Profile'} showSearch={false} />

        <Box sx={{ px: { xs: 2, md: 0 } }}>
          {!targetUserId ? (
            <EmptyState
              icon={<UserIcon size={26} />}
              title="Sign in to view your profile"
              description="Create an account or log in to manage your profile and see your posts."
              actionLabel="Log in"
              onAction={() => navigate(ROUTES.login)}
            />
          ) : profileQuery.isLoading ? (
            <Paper sx={{ p: 3, borderRadius: 4 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Skeleton variant="circular" width={72} height={72} />
                <Box sx={{ flex: 1 }}>
                  <Skeleton variant="text" width="40%" height={28} />
                  <Skeleton variant="text" width="28%" height={18} />
                </Box>
              </Stack>
              <Skeleton variant="text" width="80%" height={18} />
            </Paper>
          ) : profileQuery.isError ? (
            <ErrorState
              title="Profile unavailable"
              message={extractErrorMessage(profileQuery.error, 'Could not load this profile.')}
              onRetry={() => profileQuery.refetch()}
            />
          ) : (
            <Stack spacing={2.5}>
              <Paper sx={{ borderRadius: '16px', overflow: 'hidden' }}>
                <Box
                  sx={{
                    height: 64,
                    background:
                      'linear-gradient(120deg, rgba(37, 99, 235, 0.28) 0%, rgba(22, 131, 232, 0.12) 60%, transparent 100%)',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                  }}
                />
                <Box sx={{ p: { xs: 2.5, sm: 3 }, pt: { xs: 2, sm: 2.5 } }}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  justifyContent="space-between"
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <UserAvatar username={profile.username} src={profile.avatarUrl} size={72} />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                        {profile.username}
                      </Typography>
                      {joinedLabel && (
                        <Stack direction="row" spacing={0.6} alignItems="center" sx={{ mt: 0.5, color: 'text.secondary' }}>
                          <Calendar size={14} />
                          <Typography variant="caption">Joined {joinedLabel}</Typography>
                        </Stack>
                      )}
                    </Box>
                  </Stack>

                  {isOwnProfile && (
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Settings size={15} />}
                        onClick={() => navigate(ROUTES.settings)}
                      >
                        Settings
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        startIcon={<LogOut size={15} />}
                        onClick={async () => {
                          await logout();
                          navigate(ROUTES.home);
                        }}
                      >
                        Logout
                      </Button>
                    </Stack>
                  )}
                </Stack>

                {profile.bio && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    {profile.bio}
                  </Typography>
                )}

                <Divider sx={{ my: 2 }} />

                <Stack direction="row" spacing={4}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                      {typeof profile.postsCount === 'number' ? profile.postsCount : 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Posts
                    </Typography>
                  </Box>
                  {typeof profile.totalLikesReceived === 'number' && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                        {profile.totalLikesReceived}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Likes received
                      </Typography>
                    </Box>
                  )}
                  {typeof profile.totalCommentsReceived === 'number' && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                        {profile.totalCommentsReceived}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Comments
                      </Typography>
                    </Box>
                  )}
                </Stack>
                </Box>
              </Paper>

              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                  Posts
                </Typography>
                <FeedList
                  query={postsQuery}
                  emptyTitle={isOwnProfile ? 'You have not posted yet' : 'No posts yet'}
                  emptyDescription={
                    isOwnProfile
                      ? 'Share your first update with the community.'
                      : 'This member has not shared any posts yet.'
                  }
                  emptyActionLabel={isOwnProfile ? 'Create a post' : undefined}
                  onEmptyAction={
                    isOwnProfile ? () => navigate(`${ROUTES.home}?compose=true`) : undefined
                  }
                />
              </Box>
            </Stack>
          )}
        </Box>
      </Stack>
    </AppShell>
  );
}
