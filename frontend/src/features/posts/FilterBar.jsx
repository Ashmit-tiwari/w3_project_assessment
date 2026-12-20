import { Box, ButtonBase } from '@mui/material';
import { FEED_FILTERS } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';

export function FilterBar({ activeFilter, onChange }) {
  const { isAuthenticated, openAuthPrompt } = useAuth();

  return (
    <Box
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
              flexShrink: 0,
              px: 2,
              py: 0.9,
              borderRadius: 999,
              fontSize: '0.84rem',
              fontWeight: isActive ? 700 : 500,
              whiteSpace: 'nowrap',
              color: isActive ? 'primary.light' : 'text.secondary',
              bgcolor: isActive ? 'rgba(22, 131, 232, 0.14)' : 'background.paper',
              border: '1px solid',
              borderColor: isActive ? 'primary.main' : 'divider',
              transition: 'all 180ms ease',
              '&:hover': {
                borderColor: 'primary.main',
                color: 'text.primary',
              },
            }}
          >
            {filter.label}
          </ButtonBase>
        );
      })}
    </Box>
  );
}
