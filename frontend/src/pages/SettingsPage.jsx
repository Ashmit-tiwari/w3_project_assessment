import { Box, Button, Divider, Paper, Stack, Switch, Typography } from '@mui/material';
import { Compass, LogOut, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PageTransition } from '../components/common/PageTransition';
import { SocialHeader } from '../components/layout/SocialHeader';
import { APP_CONFIG, ROUTES } from '../config/constants';
import { useTour } from '../features/tour/TourContext';
import { useAuth } from '../providers/AuthContext';
import { useAppTheme } from '../providers/ThemeContext';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const { startTour } = useTour();

  return (
    <AppShell showFab={false}>
      <PageTransition>
        <Stack spacing={2}>
          <SocialHeader title="Settings" showSearch={false} />

          <Box sx={{ px: { xs: 2, md: 0 } }}>
            <Stack spacing={2}>
              <Paper sx={{ p: { xs: 2.25, sm: 2.75 }, borderRadius: '16px' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                  Appearance
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {isDark ? <Moon size={20} color="#A78BFA" /> : <Sun size={20} color="#6D28D9" />}
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Dark theme
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {isDark ? 'Enabled (TaskPlanet-inspired navy)' : 'Disabled (Light theme active)'}
                      </Typography>
                    </Box>
                  </Stack>
                  <Switch
                    checked={isDark}
                    onChange={toggleTheme}
                    inputProps={{ 'aria-label': 'Toggle dark theme' }}
                  />
                </Stack>
              </Paper>

              <Paper sx={{ p: { xs: 2.25, sm: 2.75 }, borderRadius: '16px' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                  Guided Tour
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.75 }}>
                  Want a quick walkthrough of posting, filters, likes, comments, and navigation?
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<Compass size={16} />}
                  onClick={() => {
                    navigate(ROUTES.home);
                    window.setTimeout(startTour, 250);
                  }}
                >
                  Replay guided tour
                </Button>
              </Paper>

            <Paper sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: 4 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                Account
              </Typography>
              {isAuthenticated ? (
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {user.username}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Signed in securely with HTTP-only session cookie
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<LogOut size={16} />}
                      onClick={async () => {
                        await logout();
                        navigate(ROUTES.home);
                      }}
                    >
                      Log out
                    </Button>
                  </Box>
                </Stack>
              ) : (
                <Stack direction="row" spacing={1.5}>
                  <Button variant="contained" onClick={() => navigate(ROUTES.login)}>
                    Log in
                  </Button>
                  <Button variant="outlined" onClick={() => navigate(ROUTES.signup)}>
                    Create account
                  </Button>
                </Stack>
              )}
            </Paper>

            <Paper sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: 4 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.75 }}>
                About {APP_CONFIG.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {APP_CONFIG.tagline}. Built with React, Material UI, TanStack React Query, and Vite.
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                Data mode: {APP_CONFIG.useMocks ? 'Development Mock Service' : 'Live Backend API'}
              </Typography>
            </Paper>
          </Stack>
        </Box>
      </Stack>
      </PageTransition>
    </AppShell>
  );
}
