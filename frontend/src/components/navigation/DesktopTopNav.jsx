import { useState } from 'react';
import {
  Box,
  Button,
  ButtonBase,
  Divider,
  IconButton,
  InputBase,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  HelpCircle,
  Home,
  LogOut,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';
import { UserAvatar } from '../common/UserAvatar';

/**
 * LinkedIn-inspired sticky desktop top navigation bar.
 * Shown at md+ (>= 900px); mobile continues using SocialHeader + MobileBottomNav.
 */
export function DesktopTopNav({ onCreateClick, searchValue = '', onSearchChange, onSearchSubmit }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, openAuthPrompt } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const { startTour } = useTour();
  const [anchorEl, setAnchorEl] = useState(null);
  const [localSearch, setLocalSearch] = useState('');

  const controlled = typeof onSearchChange === 'function';
  const queryValue = controlled ? searchValue : localSearch;
  const setQueryValue = controlled ? onSearchChange : setLocalSearch;

  const navItems = [
    { label: 'Feed', icon: Home, path: ROUTES.home },
    { label: 'Search', icon: Search, path: ROUTES.search },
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

  const handleSearchFormSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(queryValue);
    } else {
      navigate(ROUTES.search);
    }
  };

  const handleLogout = async () => {
    setAnchorEl(null);
    await logout();
    navigate(ROUTES.home);
  };

  return (
    <Box
      component="header"
      data-tour="header"
      sx={{
        display: { xs: 'none', md: 'flex' },
        justifyContent: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        height: 58,
        bgcolor: isDark ? 'rgba(21, 27, 43, 0.94)' : 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1160,
          px: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Left: Brand logo + Search pill */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0, flex: '1 1 280px', maxWidth: 340 }}>
          <Box
            component="img"
            src="/logo-3w-socials.png"
            alt={APP_CONFIG.name}
            width={36}
            height={36}
            onClick={() => navigate(ROUTES.home)}
            sx={{
              width: 36,
              height: 36,
              borderRadius: '9px',
              objectFit: 'cover',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 2px 10px rgba(22, 131, 232, 0.25)',
            }}
          />

          <Box
            component="form"
            onSubmit={handleSearchFormSubmit}
            className="focus-halo"
            sx={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              bgcolor: isDark ? '#101624' : '#EEF3F8',
              border: '1px solid',
              borderColor: isDark ? '#252D40' : 'transparent',
              borderRadius: '999px',
              px: 1.5,
              height: 36,
            }}
          >
            <Search size={15} style={{ flexShrink: 0, opacity: 0.65 }} />
            <InputBase
              fullWidth
              placeholder="Search users and posts..."
              value={queryValue}
              onChange={(e) => setQueryValue(e.target.value)}
              inputProps={{ 'aria-label': 'Search users and posts' }}
              sx={{ fontSize: '0.84rem', color: 'text.primary' }}
            />
            {queryValue && (
              <IconButton
                size="small"
                aria-label="Clear search"
                onClick={() => setQueryValue('')}
                sx={{ p: 0.25, color: 'text.secondary' }}
              >
                <X size={14} />
              </IconButton>
            )}
          </Box>
        </Box>

        {/* Center: LinkedIn-style icon-over-label horizontal nav */}
        <Box
          component="nav"
          data-tour="nav"
          aria-label="Primary navigation"
          sx={{ display: 'flex', alignItems: 'stretch', height: '100%', gap: { md: 0.5, lg: 1 } }}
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
                  position: 'relative',
                  minWidth: { md: 68, lg: 78 },
                  px: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 0.35,
                  color: active ? 'text.primary' : 'text.secondary',
                  transition: 'color 160ms ease',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                <Icon size={19} strokeWidth={active ? 2.3 : 1.8} />
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: active ? 700 : 500,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </Typography>
                {active && (
                  <motion.span
                    layoutId="desktop-top-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 6,
                      right: 6,
                      height: 2,
                      borderRadius: 999,
                      background: isDark ? '#3482FF' : '#2563EB',
                    }}
                  />
                )}
              </ButtonBase>
            );
          })}
        </Box>

        {/* Right: Quick Create, Tour, Theme, Profile / Log in */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexShrink: 0 }}>
          <Divider orientation="vertical" flexItem sx={{ my: 1.5, mr: 0.25 }} />

          <Tooltip title="Take a guided tour">
            <IconButton
              onClick={startTour}
              aria-label="Take a guided tour"
              sx={{ color: 'text.secondary', width: 36, height: 36, '&:hover': { color: 'primary.main' } }}
            >
              <HelpCircle size={18} />
            </IconButton>
          </Tooltip>

          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{ color: isDark ? 'warning.main' : 'primary.main', width: 36, height: 36 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  style={{ display: 'inline-flex' }}
                >
                  {isDark ? <Moon size={18} /> : <Sun size={18} />}
                </motion.span>
              </AnimatePresence>
            </IconButton>
          </Tooltip>

          <Button
            variant="contained"
            size="small"
            className="btn-liquid"
            startIcon={<Plus size={15} />}
            onClick={onCreateClick}
            sx={{ px: 1.75, py: 0.6, borderRadius: '999px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
          >
            Post
          </Button>

          {isAuthenticated ? (
            <>
              <IconButton
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-label="Open account menu"
                sx={{ p: 0.25, ml: 0.25 }}
              >
                <UserAvatar username={user.username} src={user.avatarUrl} size={32} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{ paper: { sx: { minWidth: 190, mt: 1 } } }}
              >
                <Box sx={{ px: 2, py: 1.25 }}>
                  <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>
                    {user.username}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Signed in
                  </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { setAnchorEl(null); navigate(ROUTES.profile); }}>
                  <ListItemIcon><User size={16} /></ListItemIcon>
                  <ListItemText>View Profile</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => { setAnchorEl(null); navigate(ROUTES.myPosts); }}>
                  <ListItemIcon><FileText size={16} /></ListItemIcon>
                  <ListItemText>My Posts</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => { setAnchorEl(null); navigate(ROUTES.settings); }}>
                  <ListItemIcon><Settings size={16} /></ListItemIcon>
                  <ListItemText>Settings</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon sx={{ color: 'error.main' }}><LogOut size={16} /></ListItemIcon>
                  <ListItemText>Logout</ListItemText>
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => navigate(ROUTES.login)}
              sx={{ px: 1.75, py: 0.55, borderRadius: '999px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            >
              Log in
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}
