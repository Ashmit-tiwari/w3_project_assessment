import { Box, Button, Divider, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import {
  FileText,
  HelpCircle,
  Home,
  LogIn,
  LogOut,
  Moon,
  PlusSquare,
  Search,
  Settings,
  Sun,
  User,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';
import { BrandLogo } from '../common/BrandLogo';
import { UserAvatar } from '../common/UserAvatar';

export function DesktopSidebar({ onCreateClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, openAuthPrompt } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const { startTour } = useTour();

  const navItems = [
    { label: 'Feed', icon: Home, path: ROUTES.home },
    { label: 'Search', icon: Search, path: ROUTES.search },
    { label: 'My Posts', icon: FileText, path: ROUTES.myPosts, requiresAuth: true },
    { label: 'Profile', icon: User, path: ROUTES.profile, requiresAuth: true },
    { label: 'Settings', icon: Settings, path: ROUTES.settings },
  ];

  const handleNav = (item) => {
    if (item.requiresAuth && !isAuthenticated) {
      openAuthPrompt(`Log in to view your ${item.label.toLowerCase()}.`);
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
        width: { md: 220, lg: 248 },
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100dvh',
        py: { md: 2, lg: 2.5 },
        pr: 1,
        overflowY: 'auto',
      }}
    >
      <Box
        sx={{ px: 1.25, mb: 3, cursor: 'pointer', display: 'inline-flex' }}
        onClick={() => navigate(ROUTES.home)}
      >
        <BrandLogo />
      </Box>

      <Stack spacing={0.75} sx={{ flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.path === ROUTES.home
              ? location.pathname === ROUTES.home
              : location.pathname.startsWith(item.path);

          return (
            <Button
              key={item.path}
              fullWidth
              onClick={() => handleNav(item)}
              startIcon={<Icon size={20} strokeWidth={active ? 2.4 : 1.9} />}
              sx={{
                justifyContent: 'flex-start',
                px: 1.75,
                py: 1.2,
                borderRadius: 3,
                fontSize: '0.95rem',
                fontWeight: active ? 700 : 500,
                color: active ? 'primary.main' : 'text.secondary',
                bgcolor: active ? 'rgba(22, 131, 232, 0.12)' : 'transparent',
                '&:hover': {
                  bgcolor: active ? 'rgba(22, 131, 232, 0.16)' : 'action.hover',
                  color: active ? 'primary.main' : 'text.primary',
                },
              }}
            >
              {item.label}
            </Button>
          );
        })}

        <Button
          fullWidth
          variant="contained"
          size="large"
          className="btn-liquid"
          startIcon={<PlusSquare size={19} />}
          onClick={onCreateClick}
          sx={{ mt: 2, py: 1.25, borderRadius: 999 }}
        >
          Create Post
        </Button>

        <Button
          fullWidth
          size="small"
          startIcon={<HelpCircle size={17} />}
          onClick={startTour}
          sx={{
            mt: 0.75,
            justifyContent: 'flex-start',
            px: 1.75,
            py: 0.9,
            borderRadius: 3,
            color: 'text.secondary',
            '&:hover': { color: 'primary.main', bgcolor: 'rgba(22, 131, 232, 0.08)' },
          }}
        >
          Guided Tour
        </Button>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={1.25}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            {isDark ? 'Dark mode' : 'Light mode'}
          </Typography>
          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              size="small"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                color: isDark ? 'warning.main' : 'primary.main',
              }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </IconButton>
          </Tooltip>
        </Box>

        {isAuthenticated ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              p: 1,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <UserAvatar
              username={user.username}
              src={user.avatarUrl}
              size={36}
              onClick={() => navigate(ROUTES.profile)}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" noWrap sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {user.username}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                Member
              </Typography>
            </Box>
            <Tooltip title="Log out">
              <IconButton size="small" onClick={logout} aria-label="Log out">
                <LogOut size={16} />
              </IconButton>
            </Tooltip>
          </Box>
        ) : (
          <Button
            fullWidth
            variant="outlined"
            startIcon={<LogIn size={18} />}
            onClick={() => navigate(ROUTES.login)}
          >
            Log in
          </Button>
        )}
      </Stack>
    </Box>
  );
}
