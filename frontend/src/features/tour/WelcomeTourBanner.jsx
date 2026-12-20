import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Compass, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTour } from './TourContext';

/**
 * Compact, single-row dismissible onboarding strip on first visit.
 * Remembers dismissal in localStorage and stays out of returning users' way.
 */
export function WelcomeTourBanner() {
  const { hasSeenTour, isOpen, startTour, dismissWelcome } = useTour();

  return (
    <AnimatePresence>
      {!hasSeenTour && !isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <Paper
            sx={{
              px: { xs: 1.5, sm: 2 },
              py: { xs: 1, sm: 1.25 },
              borderRadius: '16px',
              borderColor: 'rgba(22, 131, 232, 0.34)',
              background: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, rgba(22, 131, 232, 0.12) 0%, rgba(21, 27, 43, 0.96) 75%)'
                  : 'linear-gradient(135deg, rgba(37, 99, 235, 0.07) 0%, #FFFFFF 80%)',
            }}
          >
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              justifyContent="space-between"
            >
              <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0, flex: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'rgba(22, 131, 232, 0.16)',
                    color: 'primary.main',
                    flexShrink: 0,
                  }}
                >
                  <Compass size={17} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" noWrap sx={{ fontWeight: 700, lineHeight: 1.25 }}>
                    Quick tour available
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: { xs: 'none', sm: 'block' }, lineHeight: 1.25 }}
                  >
                    Learn posting, filters, likes & comments in 5 short steps.
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
                <Button
                  size="small"
                  variant="contained"
                  onClick={startTour}
                  sx={{ px: 1.75, py: 0.5, borderRadius: '10px', whiteSpace: 'nowrap', fontSize: '0.8rem' }}
                >
                  Start
                </Button>
                <IconButton
                  size="small"
                  onClick={dismissWelcome}
                  aria-label="Dismiss welcome tour banner"
                  sx={{ color: 'text.secondary', width: 32, height: 32 }}
                >
                  <X size={15} />
                </IconButton>
              </Stack>
            </Stack>
          </Paper>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
