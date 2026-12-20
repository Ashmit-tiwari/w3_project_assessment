import { Box, Button, ButtonBase, Stack, Typography } from '@mui/material';
import {
  Compass,
  FileText,
  Home,
  LogIn,
  Plus,
  Settings,
  User,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';
import { UserAvatar } from '../common/UserAvatar';

/**
 * Sticky left navigation sidebar matching the reference desktop UI.
 */
export function DesktopLeftRail({ onCreateClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthPrompt } = useAuth();
  const { isDark } = useAppTheme();

  const navItems = [
    { label: 'Feed', icon: Home, path: ROUTES.home },
    { label: 'Explore', icon: Compass, path: ROUTES.search },
    { label: 'My Posts', icon: FileText, path: ROUTES.myPosts, requiresAuth: true },
    { label: 'Profile', icon: User, path: ROUTES.profile, requiresAuth: true },
    { label: 'Settings', icon: Settings, path: ROUTES.settings },
  ];

  const handleNav = (item) => {
    if (item.requiresAuth && !isAuthenticated) {
      openAuthPrompt(`Log in to access ${item.label}.`);
      return;
    }
    navigate(item.path);
  };

  return (
    <Box
      component="aside"
      data-tour="nav"
      aria-label="Primary navigation"
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        position: 'sticky',
        top: 68,
        pt: 2.5,
        gap: 2,
      }}
    >
      {/* Top User Identity */}
      {isAuthenticated ? (
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          onClick={() => navigate(ROUTES.profile)}
          sx={{
            px: 1,
            py: 0.75,
            borderRadius: '12px',
            cursor: 'pointer',
            '&:hover': { bgcolor: isDark ? '#1A2639' : '#E8EEF6' },
          }}
        >
          <UserAvatar userId={user.id} username={user.username} src={user.avatarUrl} size={48} />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700, lineHeight: 1.25 }}>
              {user.username}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
              @{user.username.toLowerCase()}
            </Typography>
          </Box>
        </Stack>
      ) : (
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 1, py: 0.5 }}>
          <UserAvatar isGuest size={46} />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
              Guest
            </Typography>
            <Typography
              component="button"
              type="button"
              variant="caption"
              onClick={() => navigate(ROUTES.login)}
              sx={{
                background: 'none',
                border: 'none',
                p: 0,
                color: 'primary.light',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.4,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              <LogIn size={12} /> Sign in to join
            </Typography>
          </Box>
        </Stack>
      )}

      {/* Navigation Links */}
      <Stack
        component="nav"
        spacing={0.5}
        sx={{
          pt: 1.5,
          pb: 1.5,
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: isDark ? '#223047' : '#E2E8F0',
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.path === ROUTES.home
              ? location.pathname === ROUTES.home
              : location.pathname.startsWith(item.path);

          return (
            <ButtonBase
              key={item.path}
              onClick={() => handleNav(item)}
              aria-current={active ? 'page' : undefined}
              sx={{
                width: '100%',
                height: 48,
                px: 1.75,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 1.5,
                bgcolor: active
                  ? isDark
                    ? '#0C315C'
                    : '#DBEAFE'
                  : 'transparent',
                color: active
                  ? isDark
                    ? '#F6F8FC'
                    : '#0F172A'
                  : 'text.secondary',
                transition: 'background-color 150ms ease, color 150ms ease',
                '&:hover': {
                  bgcolor: active
                    ? isDark
                      ? '#0C315C'
                      : '#DBEAFE'
                    : isDark
                    ? '#1A2639'
                    : '#E8EEF6',
                  color: 'text.primary',
                },
              }}
            >
              <Icon
                size={20}
                strokeWidth={active ? 2.2 : 1.85}
                style={{
                  color: active ? '#1595FF' : 'currentColor',
                  flexShrink: 0,
                }}
              />
              <Typography
                sx={{
                  fontSize: '0.96rem',
                  fontWeight: active ? 600 : 500,
                }}
              >
                {item.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Stack>

      {/* Primary Create Post CTA */}
      <Button
        fullWidth
        variant="contained"
        startIcon={<Plus size={19} strokeWidth={2.4} />}
        onClick={onCreateClick}
        sx={{
          height: 46,
          borderRadius: '12px',
          fontSize: '0.94rem',
          fontWeight: 600,
          bgcolor: '#007BFF',
          color: '#FFFFFF',
          '&:hover': { bgcolor: '#0066D6' },
        }}
      >
        Create post
      </Button>
    </Box>
  );
}
