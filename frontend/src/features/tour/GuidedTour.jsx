import { useCallback, useEffect, useState } from 'react';
import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { useTour } from './TourContext';

function computeVisibleRect(selector) {
  const nodes = document.querySelectorAll(selector);
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return { el, rect };
    }
  }
  return { el: null, rect: null };
}

export function GuidedTour() {
  const { isOpen, stepIndex, totalSteps, currentStep, nextStep, prevStep, skipTour } = useTour();
  const [targetRect, setTargetRect] = useState(null);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1024,
    h: typeof window !== 'undefined' ? window.innerHeight : 768,
  }));

  const measure = useCallback(
    (shouldScroll = false) => {
      if (!isOpen || !currentStep) return;
      setViewport({ w: window.innerWidth, h: window.innerHeight });

      const { el, rect } = computeVisibleRect(currentStep.selector);
      if (!el || !rect) {
        setTargetRect(null);
        return;
      }

      if (shouldScroll) {
        const isOutOfView = rect.top < 64 || rect.bottom > window.innerHeight - 96;
        if (isOutOfView) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.setTimeout(() => {
            const refreshed = computeVisibleRect(currentStep.selector);
            if (refreshed.rect) setTargetRect(refreshed.rect);
          }, 320);
          return;
        }
      }
      setTargetRect(rect);
    },
    [isOpen, currentStep]
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    const raf = window.requestAnimationFrame(() => measure(true));
    const handleResize = () => measure(false);
    const handleScroll = () => measure(false);

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen, stepIndex, measure]);

  // Compute safe tooltip position inside viewport
  const cardWidth = Math.min(344, Math.max(272, viewport.w - 32));
  let cardStyle = {
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  };

  if (targetRect) {
    const pad = 14;
    const estimatedHeight = 220;
    const spaceBelow = viewport.h - targetRect.bottom;
    const spaceAbove = targetRect.top;

    let top;
    if (spaceBelow >= estimatedHeight + pad) {
      top = Math.min(viewport.h - estimatedHeight - 16, targetRect.bottom + pad);
    } else if (spaceAbove >= estimatedHeight + pad) {
      top = Math.max(16, targetRect.top - estimatedHeight - pad);
    } else {
      top = Math.max(16, Math.min(viewport.h - estimatedHeight - 16, viewport.h / 2 - estimatedHeight / 2));
    }

    const idealLeft = targetRect.left + targetRect.width / 2 - cardWidth / 2;
    const left = Math.max(16, Math.min(viewport.w - cardWidth - 16, idealLeft));

    cardStyle = { top, left };
  }

  const isLast = stepIndex === totalSteps - 1;
  const spotlightPad = 6;

  return (
    <AnimatePresence>
      {isOpen && (
        <Box
          role="dialog"
          aria-modal="true"
          aria-labelledby="guided-tour-title"
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1500,
          }}
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={skipTour}
            style={{
              position: 'fixed',
              inset: 0,
              background: targetRect ? 'rgba(5, 8, 17, 0.35)' : 'rgba(5, 8, 17, 0.72)',
              backdropFilter: targetRect ? 'none' : 'blur(4px)',
            }}
          />

          {/* Spotlight cutout ring */}
          {targetRect && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: 1,
                top: Math.max(4, targetRect.top - spotlightPad),
                left: Math.max(4, targetRect.left - spotlightPad),
                width: Math.min(viewport.w - 8, targetRect.width + spotlightPad * 2),
                height: Math.min(viewport.h - 8, targetRect.height + spotlightPad * 2),
              }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                position: 'fixed',
                borderRadius: 16,
                border: '2px solid #1683E8',
                boxShadow: '0 0 0 9999px rgba(5, 8, 17, 0.72), 0 0 24px rgba(22, 131, 232, 0.45)',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Tooltip card */}
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              width: cardWidth,
              zIndex: 1502,
              ...cardStyle,
            }}
          >
            <Paper
              sx={{
                p: 2.25,
                borderRadius: '16px',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'primary.main',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                <Typography
                  variant="caption"
                  sx={{
                    px: 1.25,
                    py: 0.35,
                    borderRadius: 999,
                    bgcolor: 'rgba(22, 131, 232, 0.14)',
                    color: 'primary.light',
                    fontWeight: 700,
                    fontSize: '0.72rem',
                  }}
                >
                  {currentStep.badge}
                </Typography>
                <IconButton size="small" onClick={skipTour} aria-label="Close guided tour">
                  <X size={16} />
                </IconButton>
              </Stack>

              <Typography
                id="guided-tour-title"
                variant="subtitle1"
                sx={{ fontWeight: 800, mb: 0.5, lineHeight: 1.25 }}
              >
                {currentStep.title}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.55 }}>
                {currentStep.description}
              </Typography>

              {/* Step dots */}
              <Stack direction="row" spacing={0.6} sx={{ mb: 2 }}>
                {Array.from({ length: totalSteps }).map((_, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      height: 5,
                      flex: idx === stepIndex ? 2 : 1,
                      borderRadius: 999,
                      bgcolor: idx === stepIndex ? 'primary.main' : 'divider',
                      transition: 'all 220ms ease',
                    }}
                  />
                ))}
              </Stack>

              <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                <Button
                  size="small"
                  color="inherit"
                  onClick={skipTour}
                  sx={{ color: 'text.secondary', px: 1 }}
                >
                  Skip
                </Button>

                <Stack direction="row" spacing={1}>
                  {stepIndex > 0 && (
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<ArrowLeft size={14} />}
                      onClick={prevStep}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    size="small"
                    variant="contained"
                    endIcon={isLast ? <Check size={14} /> : <ArrowRight size={14} />}
                    onClick={nextStep}
                  >
                    {isLast ? 'Finish' : 'Next'}
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </motion.div>
        </Box>
      )}
    </AnimatePresence>
  );
}
