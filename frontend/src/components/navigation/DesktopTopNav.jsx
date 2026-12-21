import { useEffect, useRef, useState } from 'react';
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
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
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

/**
 * Full-width sticky desktop top header (72px height).
 * Includes Ctrl+K / Cmd+K search focus, theme toggle, tour button, and user menu.
 */
export function DesktopTopNav({ searchValue = '', onSearchChange, onSearchSubmit }) {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useAppTheme();
  const { startTour } = useTour();
  const [anchorEl, setAnchorEl] = useState(null);
  const [localSearch, setLocalSearch] = useState('');
  const searchInputRef = useRef(null);

  const controlled = typeof onSearchChange === 'function';
  const queryValue = controlled ? searchValue : localSearch;
  const setQueryValue = controlled ? onSearchChange : setLocalSearch;

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (window.innerWidth >= 900) {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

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
        height: 68,
        bgcolor: 'var(--app-header)',
        borderBottom: '1px solid',
        borderColor: 'var(--app-divider)',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1560,
          px: { md: 2.5, lg: 3.5 },
          display: 'grid',
          gridTemplateColumns: 'minmax(180px, 280px) minmax(240px, 600px) minmax(180px, 1fr)',
          alignItems: 'center',
          gap: 3,
        }}
      >
        {/* Left: Brand mark + Socials wordmark (never duplicated) */}
        <Box
          onClick={() => navigate(ROUTES.home)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.25,
            cursor: 'pointer',
            width: 'fit-content',
          }}
        >
          <Box
            component="img"
            src="/logo-3w-socials.png"
            alt="3W Socials logo"
            width={38}
            height={38}
            sx={{
              width: 38,
              height: 38,
              borderRadius: '10px',
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              fontSize: { md: '1.25rem', lg: '1.4rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(110deg, #00D4FF 0%, #2563EB 55%, #A855F7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mr: 0.45,
              }}
            >
              3W
            </Box>
            <Box component="span" sx={{ color: 'text.primary' }}>
              Socials
            </Box>
          </Typography>
        </Box>

        {/* Center: Search bar with Ctrl+K shortcut */}
        <Box
          component="form"
          onSubmit={handleSearchFormSubmit}
          className="focus-halo"
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            bgcolor: 'var(--app-input-bg)',
            border: '1px solid',
            borderColor: 'var(--app-border)',
            borderRadius: '12px',
            px: 1.75,
            height: 44,
          }}
        >
          <Search size={18} style={{ flexShrink: 0, color: isDark ? '#8D9AAF' : '#64748B' }} />
          <InputBase
            inputRef={searchInputRef}
            fullWidth
            placeholder="Search users and posts..."
            value={queryValue}
            onChange={(e) => setQueryValue(e.target.value)}
            inputProps={{ 'aria-label': 'Search users and posts' }}
            sx={{ fontSize: '0.92rem', color: 'text.primary' }}
          />
          {queryValue ? (
            <IconButton
              size="small"
              aria-label="Clear search"
              onClick={() => setQueryValue('')}
              sx={{ p: 0.4, color: 'text.secondary' }}
            >
              <X size={15} />
            </IconButton>
          ) : (
            <Box
              component="kbd"
              sx={{
                display: { md: 'none', lg: 'inline-flex' },
                alignItems: 'center',
                px: 0.9,
                py: 0.25,
                borderRadius: '6px',
                border: '1px solid',
                borderColor: 'divider',
                fontSize: '0.7rem',
                fontFamily: 'inherit',
                fontWeight: 600,
                color: 'text.secondary',
                bgcolor: 'var(--app-surface)',
                flexShrink: 0,
              }}
            >
              Ctrl K
            </Box>
          )}
        </Box>

        {/* Right: Theme Toggle, Tour Help, Authenticated Avatar + Chevron */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
          <Tooltip title="Guided tour">
            <IconButton
              onClick={startTour}
              aria-label="Take a guided tour"
              sx={{
                color: 'text.secondary',
                width: 40,
                height: 40,
                borderRadius: '10px',
                '&:hover': { bgcolor: 'var(--app-hover)', color: 'text.primary' },
              }}
            >
              <HelpCircle size={20} strokeWidth={1.9} />
            </IconButton>
          </Tooltip>

          <ThemePicker size={40} />

          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{
                color: isDark ? '#B7C2D5' : '#0F172A',
                width: 40,
                height: 40,
                borderRadius: '10px',
                '&:hover': { bgcolor: 'var(--app-hover)' },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={{ opacity: 0, rotate: -40, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 40, scale: 0.75 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  style={{ display: 'inline-flex' }}
                >
                  {isDark ? <Moon size={20} strokeWidth={1.9} /> : <Sun size={20} strokeWidth={1.9} />}
                </motion.span>
              </AnimatePresence>
            </IconButton>
          </Tooltip>

          {isAuthenticated ? (
            <>
              <Box
                component="button"
                type="button"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-label="Open account menu"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  p: 0.5,
                  pl: 0.5,
                  pr: 0.75,
                  border: 'none',
                  borderRadius: '999px',
                  bgcolor: 'transparent',
                  color: 'text.secondary',
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'var(--app-hover)' },
                }}
              >
                <UserAvatar userId={user.id} username={user.username} src={user.avatarUrl} size={36} />
                <ChevronDown size={16} />
              </Box>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{ paper: { sx: { minWidth: 196, mt: 1, borderRadius: '12px' } } }}
              >
                <Box sx={{ px: 2, py: 1.25 }}>
                  <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>
                    {user.username}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    @{user.username.toLowerCase()}
                  </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { setAnchorEl(null); navigate(ROUTES.profile); }}>
                  <ListItemIcon><User size={16} /></ListItemIcon>
                  <ListItemText>Profile</ListItemText>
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
              variant="contained"
              size="small"
              onClick={() => navigate(ROUTES.login)}
              sx={{
                px: 2.25,
                py: 0.8,
                borderRadius: '10px',
                fontWeight: 500,
                bgcolor: 'var(--app-primary)',
                '&:hover': { bgcolor: 'var(--app-primary-strong)' },
              }}
            >
              Log in
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}
