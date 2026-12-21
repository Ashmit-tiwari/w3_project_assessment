import { Box, ButtonBase, Fab, Typography } from '@mui/material';
import { FileText, Home, Plus, PlusCircle, Search, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';

export function MobileBottomNav({ onCreateClick, showFab = true }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, openAuthPrompt } = useAuth();

  const items = [
    { key: 'feed', label: 'Feed', icon: Home, path: ROUTES.home },
    { key: 'search', label: 'Search', icon: Search, path: ROUTES.search },
    { key: 'create', label: 'Create', icon: PlusCircle, action: onCreateClick },
    { key: 'mine', label: 'My Posts', icon: FileText, path: ROUTES.myPosts, requiresAuth: true },
    { key: 'profile', label: 'Profile', icon: User, path: ROUTES.profile, requiresAuth: true },
  ];

  const handlePress = (item) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.requiresAuth && !isAuthenticated) {
      openAuthPrompt(`Log in to access ${item.label}.`);
      return;
    }
    navigate(item.path);
  };

  return (
    <>
      {showFab && (
        <Fab
          aria-label="Create post"
          onClick={onCreateClick}
          sx={{
            display: { xs: 'flex', md: 'none' },
            position: 'fixed',
            right: 18,
            bottom: 'calc(var(--bottom-nav-height) + var(--safe-bottom) + 16px)',
            width: 50,
            height: 50,
            bgcolor: 'rgba(22, 131, 232, 0.2)',
            color: 'primary.light',
            border: '1.5px solid',
            borderColor: 'primary.main',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
            zIndex: 1100,
            '&:hover': {
              bgcolor: 'primary.main',
              color: '#FFFFFF',
            },
          }}
        >
          <Plus size={24} strokeWidth={2.5} />
        </Fab>
      )}

      <Box
        component="nav"
        data-tour="nav"
        aria-label="Mobile navigation"
        sx={{
          display: { xs: 'grid', md: 'none' },
          gridTemplateColumns: 'repeat(5, 1fr)',
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          height: 'calc(var(--bottom-nav-height) + var(--safe-bottom))',
          pb: 'var(--safe-bottom)',
          bgcolor: 'var(--app-header)',
          borderTop: '1px solid',
          borderColor: 'var(--app-divider)',
          zIndex: 1200,
        }}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.path &&
            (item.path === ROUTES.home
              ? location.pathname === ROUTES.home
              : location.pathname.startsWith(item.path));

          return (
            <ButtonBase
              key={item.key}
              onClick={() => handlePress(item)}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.4,
                color: active ? 'primary.main' : 'text.secondary',
                transition: 'color 180ms ease',
                '&::before': active
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      width: 28,
                      height: 3,
                      borderBottomLeftRadius: 4,
                      borderBottomRightRadius: 4,
                      bgcolor: 'primary.main',
                    }
                  : {},
              }}
            >
              <Icon size={21} strokeWidth={active ? 2.4 : 1.8} />
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.68rem',
                  fontWeight: active ? 700 : 500,
                  lineHeight: 1,
                }}
              >
                {item.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>
    </>
  );
}
