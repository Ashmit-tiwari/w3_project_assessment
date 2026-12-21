import { createTheme } from '@mui/material/styles';
import { DEFAULT_PALETTE_ID, getPalette } from './palettes';

const sharedTypography = {
  fontFamily: '"Inter", "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  h4: { fontWeight: 700, letterSpacing: '-0.02em' },
  h5: { fontWeight: 700, letterSpacing: '-0.015em' },
  h6: { fontWeight: 600, letterSpacing: '-0.01em' },
  subtitle1: { fontWeight: 600 },
  subtitle2: { fontWeight: 600 },
  body1: { fontSize: '0.95rem', lineHeight: 1.58, fontWeight: 400 },
  body2: { fontSize: '0.875rem', lineHeight: 1.5, fontWeight: 400 },
  button: { textTransform: 'none', fontWeight: 500, letterSpacing: '0' },
};

export function createAppTheme(mode = 'dark', paletteId = DEFAULT_PALETTE_ID) {
  const isDark = mode === 'dark';
  const def = getPalette(paletteId);
  const t = isDark ? def.dark : def.light;

  const palette = {
    mode: isDark ? 'dark' : 'light',
    primary: {
      main: t.primary,
      light: t.accent,
      dark: t.primaryStrong,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: t.link,
      contrastText: isDark ? '#101012' : '#FFFFFF',
    },
    background: {
      default: t.bg,
      paper: t.surface,
    },
    surface: {
      header: t.header,
      sidebar: t.sidebar,
      elevated: t.elevated,
      input: t.input,
      hover: t.hover,
      selected: t.selectedNav,
    },
    text: {
      primary: t.text,
      secondary: t.textSecondary,
      disabled: t.textDisabled,
    },
    divider: t.border,
    success: { main: t.success },
    warning: { main: isDark ? '#FBBF24' : '#B45309' },
    error: { main: isDark ? '#F87171' : '#DC2626' },
    liked: t.liked,
    link: t.link,
  };

  return createTheme({
    palette,
    typography: sharedTypography,
    shape: {
      borderRadius: 4,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: t.bg,
            color: t.text,
          },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${t.border}`,
            borderRadius: '14px',
            boxShadow: isDark ? 'none' : '0 1px 3px rgba(24, 24, 27, 0.04)',
            transition: 'background-color 280ms ease, border-color 280ms ease, color 280ms ease',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: '12px',
            paddingLeft: 18,
            paddingRight: 18,
            transition: 'background-color 220ms ease, border-color 220ms ease, color 220ms ease, transform 120ms ease',
            '&:active': { transform: 'scale(0.98)' },
            '&:focus-visible': {
              outline: `2px solid ${t.accent}`,
              outlineOffset: 2,
            },
          },
          containedPrimary: {
            backgroundColor: t.primary,
            color: '#FFFFFF',
            '&:hover': { backgroundColor: t.primaryStrong },
          },
          outlined: {
            borderColor: t.border,
            color: t.text,
            '&:hover': {
              borderColor: t.accent,
              backgroundColor: t.hover,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: 'background-color 200ms ease, color 200ms ease',
            '&:focus-visible': {
              outline: `2px solid ${t.accent}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: '16px',
            border: `1px solid ${t.border}`,
            backgroundColor: t.surface,
            boxShadow: isDark
              ? '0 20px 56px rgba(0, 0, 0, 0.55)'
              : '0 20px 48px rgba(24, 24, 27, 0.12)',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: '12px',
            border: `1px solid ${t.border}`,
            backgroundColor: t.elevated,
            boxShadow: isDark
              ? '0 12px 32px rgba(0, 0, 0, 0.45)'
              : '0 8px 24px rgba(24, 24, 27, 0.08)',
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            borderRadius: '16px',
            border: `1px solid ${t.border}`,
            backgroundColor: t.elevated,
            boxShadow: isDark
              ? '0 18px 48px rgba(0, 0, 0, 0.55)'
              : '0 16px 40px rgba(24, 24, 27, 0.12)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 500 },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              backgroundColor: t.input,
              '& fieldset': { borderColor: t.border },
              '&:hover fieldset': { borderColor: t.borderStrong },
              '&.Mui-focused fieldset': {
                borderColor: t.accent,
                borderWidth: 1.5,
              },
            },
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(24, 24, 27, 0.06)',
          },
        },
      },
    },
  });
}
