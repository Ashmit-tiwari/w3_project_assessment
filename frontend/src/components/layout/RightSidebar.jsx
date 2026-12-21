import { Box, Divider, Link, Paper, Stack, Typography } from '@mui/material';
import { Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { UserAvatar } from '../common/UserAvatar';

/**
 * LinkedIn-inspired compact right rail for desktop (>= 1200px).
 * Displays only real community info derived from loaded feed posts — zero fake stats.
 */
export function RightSidebar({ loadedPostsCount = 0, recentAuthors = [] }) {
  const navigate = useNavigate();
  const { startTour } = useTour();

  return (
    <Box
      component="aside"
      aria-label="Community highlights"
      sx={{
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        gap: 1.5,
        width: 268,
        flexShrink: 0,
        position: 'sticky',
        top: 68,
        bgcolor: 'var(--app-sidebar)',
      }}
    >
      <Paper sx={{ p: 2, borderRadius: '16px' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.25 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Community
          </Typography>
          <Users size={16} style={{ opacity: 0.65 }} />
        </Stack>

        {recentAuthors.length > 0 ? (
          <Stack spacing={1.25}>
            <Typography variant="caption" color="text.secondary">
              Active in the feed
            </Typography>
            {recentAuthors.slice(0, 5).map((author) => (
              <Stack
                key={author.id}
                direction="row"
                spacing={1.25}
                alignItems="center"
                onClick={() => navigate(`/profile/${author.id}`)}
                sx={{
                  cursor: 'pointer',
                  py: 0.25,
                  borderRadius: '10px',
                  '&:hover .author-name': { color: 'primary.main', textDecoration: 'underline' },
                }}
              >
                <UserAvatar username={author.username} src={author.avatarUrl} size={32} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    className="author-name"
                    variant="body2"
                    noWrap
                    sx={{ fontWeight: 600, fontSize: '0.84rem', lineHeight: 1.2 }}
                  >
                    {author.username}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" className="tabular-nums">
                    {author.count} {author.count === 1 ? 'post' : 'posts'} shown
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.83rem' }}>
            No posts loaded yet. Sign in to publish the first update and start the conversation.
          </Typography>
        )}

        {loadedPostsCount > 0 && (
          <>
            <Divider sx={{ my: 1.5 }} />
            <Typography variant="caption" color="text.secondary" className="tabular-nums">
              Showing <strong>{loadedPostsCount}</strong> loaded {loadedPostsCount === 1 ? 'post' : 'posts'}
            </Typography>
          </>
        )}
      </Paper>

      {APP_CONFIG.useMocks && (
        <Paper
          sx={{
            p: 1.5,
            borderRadius: '14px',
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

      {/* Subtle LinkedIn-style compact footer links */}
      <Box sx={{ px: 1, pt: 0.5, display: 'flex', flexWrap: 'wrap', gap: 1.25, alignItems: 'center' }}>
        <Link
          component="button"
          type="button"
          variant="caption"
          color="text.secondary"
          underline="hover"
          onClick={startTour}
        >
          Guided Tour
        </Link>
        <Link
          component="button"
          type="button"
          variant="caption"
          color="text.secondary"
          underline="hover"
          onClick={() => navigate(ROUTES.settings)}
        >
          Settings
        </Link>
        <Typography variant="caption" color="text.secondary" sx={{ width: '100%', opacity: 0.7 }}>
          {APP_CONFIG.name} · 3W Internship Build
        </Typography>
      </Box>
    </Box>
  );
}
