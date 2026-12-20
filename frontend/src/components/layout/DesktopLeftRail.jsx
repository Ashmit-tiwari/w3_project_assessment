import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material';
import { Compass, FileText, LogIn, LogOut, Settings, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { useAuth } from '../../providers/AuthContext';
import { UserAvatar } from '../common/UserAvatar';

/**
 * Compact 3W Socials left rail accented with the logo's cyan -> blue -> violet ribbon.
 * Displays real user data only — no fabricated counts.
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
        width: 236,
        flexShrink: 0,
        position: 'sticky',
        top: 84,
      }}
    >
      <Paper sx={{ borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
        {/* Crisp 3px logo-ribbon accent bar instead of a corporate banner */}
        <Box
          sx={{
            height: 3,
            background: 'linear-gradient(90deg, #00D4FF 0%, #2563EB 52%, #A855F7 100%)',
          }}
        />
        <Box sx={{ p: 2.25 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
            {isAuthenticated ? (
              <Box
                sx={{
                  p: '2px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #00D4FF 0%, #2563EB 55%, #A855F7 100%)',
                  flexShrink: 0,
                }}
              >
                <UserAvatar
                  username={user.username}
                  src={user.avatarUrl}
                  size={44}
                  onClick={() => navigate(ROUTES.profile)}
                  sx={{ border: '2px solid', borderColor: 'background.paper' }}
                />
              </Box>
            ) : (
              <UserAvatar isGuest size={46} />
            )}

            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                noWrap
                onClick={isAuthenticated ? () => navigate(ROUTES.profile) : undefined}
                sx={{
                  fontWeight: 700,
                  lineHeight: 1.25,
                  cursor: isAuthenticated ? 'pointer' : 'default',
                  '&:hover': isAuthenticated ? { color: 'primary.light' } : {},
                }}
              >
                {isAuthenticated ? user.username : 'Guest Visitor'}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mt: 0.15 }}
              >
                {isAuthenticated && (
                  <Box
                    component="span"
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: '#10B981',
                      display: 'inline-block',
                    }}
                  />
                )}
                {isAuthenticated ? 'Active now' : 'Read-only browsing'}
              </Typography>
            </Box>
          </Stack>

          {isAuthenticated ? (
            <>
              {user.bio && (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5, lineHeight: 1.45 }}>
                  {user.bio}
                </Typography>
              )}

              <Box
                onClick={() => navigate(ROUTES.myPosts)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.5,
                  py: 1,
                  borderRadius: '12px',
                  bgcolor: 'action.hover',
                  cursor: 'pointer',
                  transition: 'background-color 160ms ease',
                  '&:hover': { bgcolor: 'rgba(29, 155, 240, 0.12)' },
                }}
              >
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Published posts
                </Typography>
                <Typography variant="subtitle2" className="tabular-nums" sx={{ fontWeight: 800, color: 'primary.light' }}>
                  {typeof user.postsCount === 'number' ? user.postsCount : '—'}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.75, lineHeight: 1.45 }}>
                Join {APP_CONFIG.name} to publish text or image posts, like, and comment.
              </Typography>
              <Stack spacing={0.85}>
                <Button
                  fullWidth
                  size="small"
                  variant="contained"
                  startIcon={<LogIn size={14} />}
                  onClick={() => navigate(ROUTES.login)}
                  sx={{
                    borderRadius: '12px',
                    fontWeight: 700,
                    background: 'linear-gradient(110deg, #00B4FF 0%, #2563EB 54%, #9333EA 100%)',
                    '&:hover': {
                      background: 'linear-gradient(110deg, #00C6FF 0%, #2F6DF6 54%, #A855F7 100%)',
                    },
                  }}
                >
                  Log in
                </Button>
                <Button
                  fullWidth
                  size="small"
                  variant="outlined"
                  startIcon={<UserPlus size={14} />}
                  onClick={() => navigate(ROUTES.signup)}
                  sx={{ borderRadius: '12px' }}
                >
                  Create account
                </Button>
              </Stack>
            </>
          )}
        </Box>
      </Paper>

      <Paper sx={{ p: 1, borderRadius: '16px' }}>
        <Stack spacing={0.25}>
          {isAuthenticated && (
            <Button
              fullWidth
              size="small"
              startIcon={<FileText size={15} />}
              onClick={() => navigate(ROUTES.myPosts)}
              sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'text.secondary', px: 1.5 }}
            >
              My Posts
            </Button>
          )}
          <Button
            fullWidth
            size="small"
            startIcon={<Compass size={15} />}
            onClick={startTour}
            sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'text.secondary', px: 1.5 }}
          >
            Guided Tour
          </Button>
          <Button
            fullWidth
            size="small"
            startIcon={<Settings size={15} />}
            onClick={() => navigate(ROUTES.settings)}
            sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'text.secondary', px: 1.5 }}
          >
            Settings
          </Button>
          {isAuthenticated && (
            <>
              <Divider sx={{ my: 0.5 }} />
              <Button
                fullWidth
                size="small"
                startIcon={<LogOut size={15} />}
                onClick={logout}
                sx={{ justifyContent: 'flex-start', borderRadius: '10px', color: 'error.main', px: 1.5 }}
              >
                Log out
              </Button>
            </>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
