import { Box, ButtonBase } from '@mui/material';
import { motion } from 'motion/react';
import { FEED_FILTERS } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';

export function FilterBar({ activeFilter, onChange }) {
  const { isAuthenticated, openAuthPrompt } = useAuth();

  return (
    <Box
      data-tour="filters"
      className="no-scrollbar"
      role="tablist"
      aria-label="Feed filters"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        overflowX: 'auto',
        py: 0.5,
        px: { xs: 2, md: 0 },
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {FEED_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.key;
        return (
          <ButtonBase
            key={filter.key}
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              if (filter.requiresAuth && !isAuthenticated) {
                openAuthPrompt('Log in to see your own posts.');
                return;
              }
              onChange(filter.key);
            }}
            sx={{
              position: 'relative',
              flexShrink: 0,
              px: 2.1,
              py: 0.95,
              borderRadius: 999,
              fontSize: '0.84rem',
              fontWeight: isActive ? 700 : 500,
              whiteSpace: 'nowrap',
              color: isActive ? 'primary.light' : 'text.secondary',
              bgcolor: isActive ? 'transparent' : 'background.paper',
              border: '1px solid',
              borderColor: isActive ? 'transparent' : 'divider',
              transition: 'color 180ms ease, border-color 180ms ease',
              cursor: 'pointer',
              overflow: 'hidden',
              '&:hover': {
                borderColor: 'primary.main',
                color: 'text.primary',
              },
            }}
          >
            {isActive && (
              <motion.span
                layoutId="active-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 999,
                  background: 'rgba(22, 131, 232, 0.14)',
                  border: '1px solid #1683E8',
                  pointerEvents: 'none',
                }}
              />
            )}
            <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
              {filter.label}
            </Box>
          </ButtonBase>
        );
      })}
    </Box>
  );
}
