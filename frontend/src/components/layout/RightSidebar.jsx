import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { LogIn, Sparkles, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { UserAvatar } from '../common/UserAvatar';

export function RightSidebar({ loadedPostsCount = 0 }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  return (
    <Box
      component="aside"
      aria-label="Account summary and tips"
      sx={{
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        gap: 2,
        width: 280,
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        py: 2.5,
      }}
    >
      {isAuthenticated ? (
        <Paper sx={{ p: 2.5, borderRadius: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <UserAvatar username={user.username} src={user.avatarUrl} size={48} />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {user.username}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Active member
              </Typography>
            </Box>
          </Stack>

          {user.bio && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {user.bio}
            </Typography>
          )}

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 1.75,
              py: 1.25,
              borderRadius: 3,
              bgcolor: 'action.hover',
              mb: 2,
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Your posts
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
              {typeof user.postsCount === 'number' ? user.postsCount : '—'}
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="outlined"
            size="small"
            onClick={() => navigate(ROUTES.profile)}
          >
            View Profile
          </Button>
        </Paper>
      ) : (
        <Paper sx={{ p: 2.5, borderRadius: 4 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'rgba(22, 131, 232, 0.14)',
              color: 'primary.main',
              mb: 1.5,
            }}
          >
            <Sparkles size={20} />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
            Welcome to {APP_CONFIG.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Browse the public feed anytime. Create an account to share posts, like, and comment.
          </Typography>
          <Stack spacing={1}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<LogIn size={16} />}
              onClick={() => navigate(ROUTES.login)}
            >
              Log in
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<UserPlus size={16} />}
              onClick={() => navigate(ROUTES.signup)}
            >
              Sign up
            </Button>
          </Stack>
        </Paper>
      )}

      <Paper sx={{ p: 2.25, borderRadius: 4 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Community Feed
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Share text thoughts, photos, or both. Every post is visible in the public feed with instant likes and comments.
        </Typography>
        {loadedPostsCount > 0 && (
          <Typography variant="caption" color="text.secondary">
            Showing {loadedPostsCount} loaded {loadedPostsCount === 1 ? 'post' : 'posts'}
          </Typography>
        )}
      </Paper>

      {APP_CONFIG.useMocks && (
        <Paper
          sx={{
            p: 1.75,
            borderRadius: 3,
            borderColor: 'rgba(255, 184, 0, 0.35)',
            bgcolor: 'rgba(255, 184, 0, 0.06)',
          }}
        >
          <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 700, display: 'block' }}>
            Development Mock Mode
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Demo account: aarav@example.com / Password@123
          </Typography>
        </Paper>
      )}
    </Box>
  );
}
