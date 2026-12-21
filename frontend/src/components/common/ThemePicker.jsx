import { useState } from 'react';
import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  IconButton,
  Popover,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { motion } from 'motion/react';
import { Check, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { useAppTheme } from '../../providers/ThemeContext';
import { DEFAULT_PALETTE_ID, PALETTE_LIST } from '../../theme/palettes';

/**
 * Miniature color-wheel trigger button + floating palette selector
 * (Popover on desktop, rounded Bottom Sheet on mobile) with 6 x 2 = 12 combinations.
 */
export function ThemePicker({ size = 38 }) {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));
  const {
    mode,
    isDark,
    paletteId,
    setPaletteId,
    setPreviewPaletteId,
    toggleTheme,
    resetTheme,
  } = useAppTheme();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => {
    setPreviewPaletteId(null);
    setAnchorEl(null);
  };

  const handleSelect = (id) => {
    setPaletteId(id);
  };

  const isDefault = paletteId === DEFAULT_PALETTE_ID && mode === 'dark';

  const panelContent = (
    <Box
      sx={{
        p: 2,
        width: isMobile ? '100%' : 348,
        maxWidth: '100%',
      }}
      onMouseLeave={() => setPreviewPaletteId(null)}
    >
      {/* Header row */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            Color Theme
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {isDark ? 'Dark' : 'Light'} mode · 6 palettes (12 styles)
          </Typography>
        </Box>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
            <IconButton
              size="small"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                color: 'var(--app-primary-accent)',
                width: 32,
                height: 32,
              }}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </IconButton>
          </Tooltip>
          {isMobile && (
            <IconButton size="small" onClick={handleClose} aria-label="Close theme picker">
              <X size={18} />
            </IconButton>
          )}
        </Stack>
      </Stack>

      {/* 2-Column Palette Grid with Miniature UI Previews */}
      <Box
        role="radiogroup"
        aria-label="Choose color palette"
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 1.25,
        }}
      >
        {PALETTE_LIST.map((item) => {
          const selected = paletteId === item.id;
          const preview = item[mode === 'light' ? 'light' : 'dark'];

          return (
            <ButtonBase
              key={item.id}
              role="radio"
              aria-checked={selected}
              aria-label={`${item.name} theme`}
              onClick={() => handleSelect(item.id)}
              onMouseEnter={() => setPreviewPaletteId(item.id)}
              onFocus={() => setPreviewPaletteId(item.id)}
              onBlur={() => setPreviewPaletteId(null)}
              sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                p: 1.1,
                borderRadius: '12px',
                textAlign: 'left',
                border: '1.5px solid',
                borderColor: selected ? preview.accent : 'var(--app-border)',
                bgcolor: selected ? preview.selectedNav : 'var(--app-surface)',
                transition: 'border-color 180ms ease, background-color 220ms ease, transform 140ms ease',
                '&:hover': {
                  borderColor: preview.accent,
                  transform: 'translateY(-1px)',
                },
                '&:active': {
                  transform: 'scale(0.98)',
                },
              }}
            >
              {/* Miniature UI preview */}
              <Box
                aria-hidden="true"
                sx={{
                  height: 44,
                  borderRadius: '8px',
                  bgcolor: preview.bg,
                  border: `1px solid ${preview.border}`,
                  p: 0.6,
                  display: 'flex',
                  gap: 0.5,
                  mb: 0.9,
                  overflow: 'hidden',
                }}
              >
                {/* Mini sidebar */}
                <Box
                  sx={{
                    width: 16,
                    borderRadius: '4px',
                    bgcolor: preview.sidebar,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.35,
                    p: 0.3,
                  }}
                >
                  <Box sx={{ height: 4, borderRadius: 99, bgcolor: preview.selectedNav }} />
                  <Box sx={{ height: 3, borderRadius: 99, bgcolor: preview.border }} />
                  <Box sx={{ height: 3, borderRadius: 99, bgcolor: preview.border }} />
                </Box>

                {/* Mini feed card */}
                <Box
                  sx={{
                    flex: 1,
                    borderRadius: '5px',
                    bgcolor: preview.surface,
                    border: `1px solid ${preview.border}`,
                    p: 0.45,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Stack direction="row" spacing={0.4} alignItems="center">
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: preview.accent }} />
                    <Box sx={{ flex: 1, height: 3, borderRadius: 99, bgcolor: preview.textSecondary, opacity: 0.5 }} />
                  </Stack>
                  <Stack direction="row" spacing={0.4} alignItems="center" justifyContent="space-between">
                    <Box sx={{ width: '48%', height: 4, borderRadius: 99, bgcolor: preview.link, opacity: 0.7 }} />
                    <Box sx={{ width: 18, height: 6, borderRadius: 99, bgcolor: preview.primary }} />
                  </Stack>
                </Box>
              </Box>

              {/* Swatch + Name + Checkmark */}
              <Stack direction="row" spacing={0.85} alignItems="center">
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: `conic-gradient(from 30deg, ${item.swatch[0]} 0 120deg, ${item.swatch[1]} 120deg 240deg, ${item.swatch[2]} 240deg 360deg)`,
                    border: '1.5px solid rgba(255,255,255,0.22)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {selected && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: preview.primary,
                        display: 'grid',
                        placeItems: 'center',
                        color: '#FFFFFF',
                      }}
                    >
                      <Check size={9} strokeWidth={3} />
                    </motion.span>
                  )}
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{ fontWeight: selected ? 700 : 600, display: 'block', lineHeight: 1.2, color: 'text.primary' }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    noWrap
                    color="text.secondary"
                    sx={{ fontSize: '0.65rem', display: 'block', lineHeight: 1.2 }}
                  >
                    {item.tagline}
                  </Typography>
                </Box>
              </Stack>
            </ButtonBase>
          );
        })}
      </Box>

      {/* Footer reset action */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1.5, pt: 1.25, borderTop: '1px solid', borderColor: 'var(--app-divider)' }}>
        <Typography variant="caption" color="text.secondary">
          Saved automatically
        </Typography>
        <Button
          size="small"
          variant="text"
          disabled={isDefault}
          startIcon={<RotateCcw size={13} />}
          onClick={resetTheme}
          sx={{ fontSize: '0.76rem', px: 1, py: 0.35, color: 'text.secondary' }}
        >
          Reset to Default
        </Button>
      </Stack>
    </Box>
  );

  return (
    <>
      <Tooltip title="Customize color theme">
        <IconButton
          onClick={handleOpen}
          aria-label="Customize color theme"
          aria-haspopup="dialog"
          aria-expanded={open}
          sx={{
            width: size,
            height: size,
            p: 0,
            borderRadius: '50%',
            '&:hover .theme-wheel-disc': {
              transform: 'rotate(38deg) scale(1.08)',
            },
          }}
        >
          <Box
            className="theme-wheel-disc"
            sx={{
              width: Math.round(size * 0.62),
              height: Math.round(size * 0.62),
              borderRadius: '50%',
              background:
                'conic-gradient(from 0deg, #34D399, #A3E635, #FB923C, #E11D48, #A855F7, #38BDF8, #34D399)',
              border: '2px solid',
              borderColor: 'var(--app-border-strong)',
              display: 'grid',
              placeItems: 'center',
              transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: 'var(--app-header)',
              }}
            />
          </Box>
        </IconButton>
      </Tooltip>

      {isMobile ? (
        <Drawer
          anchor="bottom"
          open={open}
          onClose={handleClose}
          slotProps={{
            paper: {
              sx: {
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                bgcolor: 'var(--app-surface-elevated)',
                pb: 'var(--safe-bottom)',
              },
            },
          }}
        >
          <div className="sheet-handle" aria-hidden="true" />
          {panelContent}
        </Drawer>
      ) : (
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{
            paper: {
              sx: {
                mt: 1.25,
                borderRadius: '16px',
                bgcolor: 'var(--app-surface-elevated)',
                border: '1px solid var(--app-border)',
              },
            },
          }}
        >
          {panelContent}
        </Popover>
      )}
    </>
  );
}
