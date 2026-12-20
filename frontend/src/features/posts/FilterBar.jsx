import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { motion } from 'motion/react';
import { FEED_FILTERS } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';

export function FilterBar({ activeFilter, onChange }) {
  const { isAuthenticated, openAuthPrompt } = useAuth();
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollIndicators = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollIndicators();
    window.addEventListener('resize', updateScrollIndicators);
    return () => window.removeEventListener('resize', updateScrollIndicators);
  }, [updateScrollIndicators]);

  return (
    <Box
      data-tour="filters"
      sx={{
        position: 'relative',
        width: '100%',
      }}
    >
      {/* Subtle left fade cue when scrolled right */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 28,
          background: (theme) =>
            `linear-gradient(90deg, ${theme.palette.background.default} 10%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex: 2,
          opacity: canScrollLeft ? 1 : 0,
          transition: 'opacity 180ms ease',
        }}
      />

      <Box
        ref={scrollRef}
        onScroll={updateScrollIndicators}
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
          pr: { xs: 4, md: 0 },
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
                py: 0.9,
                borderRadius: '999px',
                fontSize: '0.84rem',
                fontWeight: isActive ? 700 : 500,
                whiteSpace: 'nowrap',
                color: isActive ? '#FFFFFF' : 'text.secondary',
                bgcolor: isActive ? 'transparent' : 'background.paper',
                border: '1px solid',
                borderColor: isActive ? 'transparent' : 'divider',
                transition: 'color 180ms ease, border-color 180ms ease',
                cursor: 'pointer',
                overflow: 'hidden',
                '&:hover': {
                  borderColor: 'primary.main',
                  color: isActive ? '#FFFFFF' : 'text.primary',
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
                    background: 'linear-gradient(110deg, #00B4FF 0%, #2563EB 54%, #9333EA 100%)',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.32)',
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

      {/* Subtle right fade cue showing more scrollable filters */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: 36,
          background: (theme) =>
            `linear-gradient(270deg, ${theme.palette.background.default} 18%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex: 2,
          opacity: canScrollRight ? 1 : 0,
          transition: 'opacity 180ms ease',
        }}
      />
    </Box>
  );
}
