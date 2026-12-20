import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material';
import { Compass, FileText, LogIn, LogOut, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { useAuth } from '../../providers/AuthContext';
import { UserAvatar } from '../common/UserAvatar';

/**
 * LinkedIn-inspired left profile summary rail for desktop (>= 900px).
 * Uses only real user data — zero fabricated follower or view numbers.
 */
export function DesktopLeftRail() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { startTour } = useTour();

  return (
    <Box
      component="aside"
      aria-label="Profile summary"
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        gap: 1.5,
        width: 228,
        flexShrink: 0,
        position: 'sticky',
        top: 76,
      }}
    >
      {/* Profile Card (LinkedIn-style banner + overlapping circular avatar) */}
      <Paper sx={{ borderRadius: '16px', overflow: 'hidden' }}>
        <Box
          sx={{
            height: 58,
            background:
              'linear-gradient(125deg, #2563EB 0%, #1683E8 55%, #0B101E 100%)',
          }}
        />
        <Box sx={{ px: 2, pb: 2, textAlign: 'left' }}>
          <Box sx={{ mt: -3.5, mb: 1.25, display: 'inline-block' }}>
            <UserAvatar
              username={isAuthenticated ? user.username : 'Guest'}
              src={isAuthenticated ? user.avatarUrl : null}
              isGuest={!isAuthenticated}
              size={58}
              onClick={isAuthenticated ? () => navigate(ROUTES.profile) : undefined}
              sx={{
                border: '3px solid',
                borderColor: 'background.paper',
              }}
            />
          </Box>

          {isAuthenticated ? (
            <>
              <Typography
                variant="subtitle1"
                noWrap
                onClick={() => navigate(ROUTES.profile)}
                sx={{ fontWeight: 700, lineHeight: 1.25, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
              >
                {user.username}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                {user.bio || `Member on ${APP_CONFIG.name}`}
              </Typography>

              <Divider sx={{ my: 1.5 }} />

              <Box
                onClick={() => navigate(ROUTES.myPosts)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  py: 0.35,
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Published posts
                </Typography>
                <Typography variant="caption" className="tabular-nums" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  {typeof user.postsCount === 'number' ? user.postsCount : '—'}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
                Guest Visitor
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.35, mb: 1.5 }}>
                Browse freely. Sign in to post, like & comment.
              </Typography>
              <Stack spacing={0.75}>
                <Button
                  fullWidth
                  size="small"
                  variant="contained"
                  startIcon={<LogIn size={14} />}
                  onClick={() => navigate(ROUTES.login)}
                  sx={{ borderRadius: '10px' }}
                >
                  Log in
                </Button>
                <Button
                  fullWidth
                  size="small"
                  variant="outlined"
                  startIcon={<UserPlus size={14} />}
                  onClick={() => navigate(ROUTES.signup)}
                  sx={{ borderRadius: '10px' }}
                >
                  Sign up
                </Button>
              </Stack>
            </>
          )}
        </Box>
      </Paper>

      {/* Quick Shortcuts Card */}
      <Paper sx={{ p: 1.25, borderRadius: '16px' }}>
        <Stack spacing={0.25}>
          {isAuthenticated && (
            <Button
              fullWidth
              size="small"
              startIcon={<FileText size={15} />}
              onClick={() => navigate(ROUTES.myPosts)}
              sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'text.secondary', px: 1.25 }}
            >
              My Posts
            </Button>
          )}
          <Button
            fullWidth
            size="small"
            startIcon={<Compass size={15} />}
            onClick={startTour}
            sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'text.secondary', px: 1.25 }}
          >
            Guided Tour
          </Button>
          {isAuthenticated && (
            <Button
              fullWidth
              size="small"
              startIcon={<LogOut size={15} />}
              onClick={logout}
              sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'error.main', px: 1.25 }}
            >
              Log out
            </Button>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
