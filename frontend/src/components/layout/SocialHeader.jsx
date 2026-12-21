import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Box,
  Button,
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
import {
  FileText,
  HelpCircle,
  LogOut,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useTour } from '../../features/tour/TourContext';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';
import { ThemePicker } from '../common/ThemePicker';
import { UserAvatar } from '../common/UserAvatar';

export function SocialHeader({
  title = 'Social',
  showSearch = true,
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
}) {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const { startTour } = useTour();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleNavigate = (path) => {
    handleMenuClose();
    navigate(path);
  };

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
  };

  return (
    <Box
      component="header"
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        bgcolor: 'var(--app-header)',
        px: 2,
        pt: 1.25,
        pb: 1.25,
        borderBottom: '1px solid',
        borderColor: 'var(--app-divider)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          mb: showSearch ? 1.25 : 0,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.15, minWidth: 0 }}>
          <Box
            component="img"
            src="/logo-3w-socials.png"
            alt="3W Socials"
            width={30}
            height={30}
            onClick={() => navigate(ROUTES.home)}
            sx={{
              display: { xs: 'block', md: 'none' },
              width: 30,
              height: 30,
              borderRadius: '8px',
              objectFit: 'cover',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          />
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.35rem', sm: '1.5rem' },
              letterSpacing: '-0.02em',
              color: 'text.primary',
              lineHeight: 1.15,
            }}
          >
            {title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Tooltip title="Take a guided tour">
            <IconButton
              onClick={startTour}
              aria-label="Take a guided tour"
              sx={{
                color: 'text.secondary',
                width: { xs: 42, sm: 40 },
                height: { xs: 42, sm: 40 },
                '&:hover': { color: 'primary.main', bgcolor: 'rgba(22, 131, 232, 0.1)' },
              }}
            >
              <HelpCircle size={20} />
            </IconButton>
          </Tooltip>

          <ThemePicker size={40} />

          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{
                color: isDark ? 'warning.main' : 'primary.main',
                width: { xs: 42, sm: 40 },
                height: { xs: 42, sm: 40 },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  style={{ display: 'inline-flex' }}
                >
                  {isDark ? <Moon size={20} /> : <Sun size={20} />}
                </motion.span>
              </AnimatePresence>
            </IconButton>
          </Tooltip>

          {isAuthenticated ? (
            <>
              <IconButton
                onClick={handleMenuOpen}
                aria-label="Open user menu"
                aria-haspopup="menu"
                aria-expanded={Boolean(anchorEl)}
                sx={{ p: 0.25 }}
              >
                <UserAvatar username={user.username} src={user.avatarUrl} size={36} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{ paper: { sx: { minWidth: 190, mt: 0.75 } } }}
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
                <MenuItem onClick={() => handleNavigate(ROUTES.profile)}>
                  <ListItemIcon><User size={16} /></ListItemIcon>
                  <ListItemText>View Profile</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => handleNavigate(ROUTES.myPosts)}>
                  <ListItemIcon><FileText size={16} /></ListItemIcon>
                  <ListItemText>My Posts</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => handleNavigate(ROUTES.settings)}>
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
              variant="contained"
              size="small"
              onClick={() => navigate(ROUTES.login)}
              sx={{ px: 2, py: 0.7 }}
            >
              Log in
            </Button>
          )}
        </Box>
      </Box>

      {showSearch && (
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            if (onSearchSubmit) onSearchSubmit(searchValue);
          }}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}
        >
          <Box
            className="focus-halo"
            sx={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'var(--app-input-bg)',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 999,
              px: 2,
              height: 44,
            }}
          >
            <InputBase
              fullWidth
              placeholder="Search users and posts..."
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              inputProps={{ 'aria-label': 'Search users and posts' }}
              sx={{ fontSize: '0.92rem', color: 'text.primary' }}
            />
            {searchValue && (
              <IconButton
                size="small"
                onClick={() => onSearchChange?.('')}
                aria-label="Clear search"
                sx={{ color: 'text.secondary', mr: -0.5 }}
              >
                <X size={16} />
              </IconButton>
            )}
          </Box>
          <IconButton
            type="submit"
            aria-label="Search"
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              border: '1.5px solid',
              borderColor: 'primary.main',
              bgcolor: 'rgba(22, 131, 232, 0.1)',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'primary.main',
                color: '#FFFFFF',
              },
            }}
          >
            <Search size={19} />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
