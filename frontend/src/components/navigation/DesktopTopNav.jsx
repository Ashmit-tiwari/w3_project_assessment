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
 * Original 3W Socials sticky glass header with floating segmented pill nav
 * styled from the cyan -> blue -> violet logo palette.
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
    { label: 'Explore', icon: Search, path: ROUTES.search },
    { label: 'My Posts', icon: FileText, path: ROUTES.myPosts, requiresAuth: true },
    { label: 'Profile', icon: User, path: ROUTES.profile, requiresAuth: true },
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
        height: 66,
        bgcolor: isDark ? 'rgba(7, 10, 22, 0.78)' : 'rgba(244, 246, 251, 0.84)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid',
        borderColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.07)',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1200,
          px: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Left: 3W Socials Brand Mark + Wordmark */}
        <Box
          onClick={() => navigate(ROUTES.home)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.25,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src="/logo-3w-socials.png"
            alt={APP_CONFIG.name}
            width={36}
            height={36}
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              objectFit: 'cover',
              boxShadow: '0 4px 16px rgba(0, 212, 255, 0.22)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          />
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.025em',
              fontSize: '1.05rem',
              background: isDark
                ? 'linear-gradient(95deg, #F8FAFC 35%, #38BDF8 78%, #C084FC 100%)'
                : 'linear-gradient(95deg, #0F172A 30%, #2563EB 75%, #9333EA 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              whiteSpace: 'nowrap',
            }}
          >
            {APP_CONFIG.name}
          </Typography>
        </Box>

        {/* Center: Floating Segmented Pill Nav */}
        <Box
          component="nav"
          data-tour="nav"
          aria-label="Primary navigation"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            p: 0.5,
            borderRadius: '999px',
            bgcolor: isDark ? 'rgba(17, 21, 38, 0.92)' : 'rgba(255, 255, 255, 0.92)',
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: isDark
              ? '0 6px 24px rgba(0, 0, 0, 0.28)'
              : '0 6px 20px rgba(15, 23, 42, 0.06)',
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
                  position: 'relative',
                  px: 2,
                  py: 0.8,
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.8,
                  color: active ? '#FFFFFF' : 'text.secondary',
                  transition: 'color 180ms ease',
                  '&:hover': { color: active ? '#FFFFFF' : 'text.primary' },
                }}
              >
                {active && (
                  <motion.span
                    layoutId="brand-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 999,
                      background: 'linear-gradient(110deg, #00B4FF 0%, #2563EB 54%, #9333EA 100%)',
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.36)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <Box component="span" sx={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                  <Icon size={16} strokeWidth={active ? 2.4 : 1.9} />
                  <Typography
                    variant="caption"
                    sx={{ fontSize: '0.8rem', fontWeight: active ? 700 : 500, whiteSpace: 'nowrap' }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              </ButtonBase>
            );
          })}
        </Box>

        {/* Right: Compact Search + Utilities + Brand CTA */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexShrink: 0 }}>
          <Box
            component="form"
            onSubmit={handleSearchFormSubmit}
            className="focus-halo"
            sx={{
              display: { md: 'none', lg: 'flex' },
              alignItems: 'center',
              gap: 0.75,
              width: 196,
              bgcolor: isDark ? '#0C1020' : '#FFFFFF',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '999px',
              px: 1.5,
              height: 36,
            }}
          >
            <Search size={14} style={{ flexShrink: 0, opacity: 0.6 }} />
            <InputBase
              fullWidth
              placeholder="Search..."
              value={queryValue}
              onChange={(e) => setQueryValue(e.target.value)}
              inputProps={{ 'aria-label': 'Search users and posts' }}
              sx={{ fontSize: '0.82rem', color: 'text.primary' }}
            />
            {queryValue && (
              <IconButton
                size="small"
                aria-label="Clear search"
                onClick={() => setQueryValue('')}
                sx={{ p: 0.25, color: 'text.secondary' }}
              >
                <X size={13} />
              </IconButton>
            )}
          </Box>

          <Tooltip title="Take a guided tour">
            <IconButton
              onClick={startTour}
              aria-label="Take a guided tour"
              sx={{ color: 'text.secondary', width: 36, height: 36, '&:hover': { color: 'primary.light' } }}
            >
              <HelpCircle size={18} />
            </IconButton>
          </Tooltip>

          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{ color: isDark ? '#D9F99D' : 'primary.main', width: 36, height: 36 }}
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
            startIcon={<Plus size={15} strokeWidth={2.5} />}
            onClick={onCreateClick}
            sx={{
              px: 1.75,
              py: 0.7,
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              background: 'linear-gradient(110deg, #00B4FF 0%, #2563EB 54%, #9333EA 100%)',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
              '&:hover': {
                background: 'linear-gradient(110deg, #00C6FF 0%, #2F6DF6 54%, #A855F7 100%)',
              },
            }}
          >
            Post
          </Button>

          {isAuthenticated ? (
            <>
              <IconButton
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-label="Open account menu"
                sx={{ p: 0.25 }}
              >
                <Box
                  sx={{
                    p: '2px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #00D4FF 0%, #2563EB 55%, #A855F7 100%)',
                  }}
                >
                  <UserAvatar
                    username={user.username}
                    src={user.avatarUrl}
                    size={30}
                    sx={{ border: '2px solid', borderColor: 'background.default' }}
                  />
                </Box>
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
              sx={{ px: 1.6, py: 0.65, borderRadius: '12px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            >
              Log in
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}
