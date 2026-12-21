import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { motion } from 'motion/react';
import { FEED_FILTERS } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';

const TAB_LABELS = {
  all: 'Latest',
  liked: 'Most liked',
  commented: 'Most commented',
  mine: 'My posts',
};

/**
 * Clean underline feed sorting tabs matching the desktop reference.
 * My Posts stays accessible from the sidebar; shown here only on mobile for quick access.
 */
export function FilterBar({ activeFilter, onChange }) {
  const { isAuthenticated, openAuthPrompt } = useAuth();
  const { isDark } = useAppTheme();
  const scrollRef = useRef(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScroll();
    window.addEventListener('resize', updateScroll);
    return () => window.removeEventListener('resize', updateScroll);
  }, [updateScroll]);

  return (
    <Box
      data-tour="filters"
      sx={{
        position: 'relative',
        borderBottom: '1px solid',
        borderColor: 'var(--app-divider)',
      }}
    >
      <Box
        ref={scrollRef}
        onScroll={updateScroll}
        className="no-scrollbar"
        role="tablist"
        aria-label="Feed sorting"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 2.25, sm: 3.5 },
          overflowX: 'auto',
          px: { xs: 2, md: 0.5 },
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
                display: filter.key === 'mine' ? { xs: 'inline-flex', md: 'none' } : 'inline-flex',
                py: 1.5,
                px: 0.25,
                fontSize: '0.96rem',
                fontWeight: isActive ? 600 : 500,
                whiteSpace: 'nowrap',
                color: isActive ? 'text.primary' : 'text.secondary',
                transition: 'color 150ms ease',
                '&:hover': { color: 'text.primary' },
              }}
            >
              {TAB_LABELS[filter.key] || filter.label}
              {isActive && (
                <motion.span
                  layoutId="feed-sort-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 2.5,
                    borderRadius: 999,
                    background: isDark ? '#A78BFA' : '#6D28D9',
                  }}
                />
              )}
            </ButtonBase>
          );
        })}
      </Box>

      {/* Subtle right fade cue on narrow screens */}
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: 'block', md: 'none' },
          position: 'absolute',
          top: 0,
          bottom: 1,
          right: 0,
          width: 28,
          background: (theme) =>
            `linear-gradient(270deg, ${theme.palette.background.default} 20%, transparent 100%)`,
          pointerEvents: 'none',
          opacity: canScrollRight ? 1 : 0,
          transition: 'opacity 160ms ease',
        }}
      />
    </Box>
  );
}
