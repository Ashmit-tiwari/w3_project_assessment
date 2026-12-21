import { useEffect, useState } from 'react';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import { LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';

const REVEAL_DELAY_MS = 950;

/**
 * Instagram / X-style open glimpse -> smooth frosted blur -> login/signup gate.
 * Renders only after auth check finishes for signed-out visitors.
 * Preserves public API calls and never modifies authentication logic.
 */
export function GuestAuthGate() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();
  const { isDark } = useAppTheme();
  const [engaged, setEngaged] = useState(false);

  const shouldGate = !isLoading && !isAuthenticated;

  useEffect(() => {
    if (!shouldGate) {
      setEngaged(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setEngaged(true), REVEAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [shouldGate]);

  // Lock background scroll once the blur gate engages
  useEffect(() => {
    if (!shouldGate || !engaged) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldGate, engaged]);

  const show = shouldGate && engaged;

  return (
    <AnimatePresence>
      {show && (
        <Box
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-gate-title"
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1400,
            display: 'grid',
            placeItems: 'center',
            p: 2,
          }}
        >
          {/* Smooth frosted blur layer over the live feed */}
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              background: isDark
                ? 'radial-gradient(circle at 50% 42%, rgba(16, 16, 18, 0.56) 0%, rgba(16, 16, 18, 0.86) 100%)'
                : 'radial-gradient(circle at 50% 42%, rgba(243, 242, 239, 0.65) 0%, rgba(243, 242, 239, 0.88) 100%)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          />

          {/* Centered Auth Gate Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.32, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 410 }}
          >
            <Paper
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: '18px',
                textAlign: 'center',
                bgcolor: isDark ? 'rgba(28, 28, 32, 0.96)' : 'rgba(255, 255, 255, 0.98)',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: isDark
                  ? '0 24px 64px rgba(0, 0, 0, 0.55)'
                  : '0 24px 64px rgba(15, 23, 42, 0.14)',
              }}
            >
              <Box
                component="img"
                src="/logo-3w-socials.png"
                alt="3W Socials logo"
                width={58}
                height={58}
                sx={{
                  width: 58,
                  height: 58,
                  borderRadius: '14px',
                  objectFit: 'cover',
                  mx: 'auto',
                  mb: 2,
                  boxShadow: '0 8px 24px rgba(0, 123, 255, 0.28)',
                }}
              />

              <Typography
                id="guest-gate-title"
                variant="h5"
                sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.75 }}
              >
                Join 3W Socials
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3, lineHeight: 1.55, maxWidth: 320, mx: 'auto' }}
              >
                Log in or create an account to explore the full feed, share posts & photos, like, and comment.
              </Typography>

              <Stack spacing={1.25}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<LogIn size={18} />}
                  onClick={() => navigate(ROUTES.login)}
                  sx={{
                    height: 46,
                    borderRadius: '12px',
                    fontWeight: 500,
                    bgcolor: 'var(--app-primary)',
                    '&:hover': { bgcolor: 'var(--app-primary-strong)' },
                  }}
                >
                  Log in
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<UserPlus size={18} />}
                  onClick={() => navigate(ROUTES.signup)}
                  sx={{
                    height: 46,
                    borderRadius: '12px',
                    fontWeight: 600,
                  }}
                >
                  Create account
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Box>
      )}
    </AnimatePresence>
  );
}
