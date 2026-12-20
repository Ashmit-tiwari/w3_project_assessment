import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Compass, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTour } from './TourContext';

/**
 * Compact, dismissible welcome strip on first visit.
 * Strictly informational — no fake points, balances, or rewards.
 */
export function WelcomeTourBanner() {
  const { hasSeenTour, isOpen, startTour, dismissWelcome } = useTour();

  return (
    <AnimatePresence>
      {!hasSeenTour && !isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          <Paper
            sx={{
              p: { xs: 1.75, sm: 2 },
              borderRadius: 4,
              borderColor: 'rgba(22, 131, 232, 0.38)',
              background: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, rgba(22, 131, 232, 0.14) 0%, rgba(21, 27, 43, 0.96) 70%)'
                  : 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, #FFFFFF 75%)',
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 3,
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'rgba(22, 131, 232, 0.18)',
                    color: 'primary.main',
                    flexShrink: 0,
                  }}
                >
                  <Compass size={20} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
                    New to 3W Social?
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.2 }}>
                    Take a quick 5-step tour to explore posting, filters, likes, and comments.
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={0.75} alignItems="center" sx={{ alignSelf: { xs: 'flex-end', sm: 'center' } }}>
                <Button
                  size="small"
                  variant="contained"
                  onClick={startTour}
                  sx={{ px: 2, whiteSpace: 'nowrap' }}
                >
                  Start tour
                </Button>
                <IconButton
                  size="small"
                  onClick={dismissWelcome}
                  aria-label="Dismiss welcome tour banner"
                  sx={{ color: 'text.secondary' }}
                >
                  <X size={16} />
                </IconButton>
              </Stack>
            </Stack>
          </Paper>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
