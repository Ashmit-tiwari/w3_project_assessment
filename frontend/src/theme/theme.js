import { createTheme } from '@mui/material/styles';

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

export function createAppTheme(mode = 'dark') {
  const isDark = mode === 'dark';

  const palette = isDark
    ? {
        mode: 'dark',
        primary: {
          main: '#7040D8',
          light: '#A78BFA',
          dark: '#5E31BF',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#22D3EE',
          contrastText: '#101012',
        },
        background: {
          default: '#101012',
          paper: '#1C1C20',
        },
        surface: {
          header: '#161618',
          sidebar: '#141416',
          elevated: '#222227',
          input: '#26262B',
          hover: '#242429',
          selected: '#29233D',
        },
        text: {
          primary: '#F5F5F7',
          secondary: '#A1A1AA',
          disabled: '#6B6B75',
        },
        divider: '#323238',
        success: { main: '#34D399' },
        warning: { main: '#FBBF24' },
        error: { main: '#F87171' },
        liked: '#FB7185',
        link: '#22D3EE',
      }
    : {
        mode: 'light',
        primary: {
          main: '#7040D8',
          light: '#6D28D9',
          dark: '#5E31BF',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#08758A',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#F3F2EF',
          paper: '#FFFFFF',
        },
        surface: {
          header: '#FFFEFC',
          sidebar: '#F9F8F6',
          elevated: '#F5F4F1',
          input: '#EFEEEB',
          hover: '#ECEBE7',
          selected: '#EDE7FA',
        },
        text: {
          primary: '#18181B',
          secondary: '#64646E',
          disabled: '#9A9AA3',
        },
        divider: '#E2E0DC',
        success: { main: '#047857' },
        warning: { main: '#B45309' },
        error: { main: '#DC2626' },
        liked: '#E11D48',
        link: '#08758A',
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
            backgroundColor: palette.background.default,
            color: palette.text.primary,
          },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${palette.divider}`,
            borderRadius: '14px',
            boxShadow: isDark ? 'none' : '0 1px 3px rgba(24, 24, 27, 0.04)',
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
            transition: 'background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 120ms ease',
            '&:active': { transform: 'scale(0.98)' },
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.light}`,
              outlineOffset: 2,
            },
          },
          containedPrimary: {
            backgroundColor: '#7040D8',
            color: '#FFFFFF',
            '&:hover': { backgroundColor: '#5E31BF' },
          },
          outlined: {
            borderColor: palette.divider,
            color: palette.text.primary,
            '&:hover': {
              borderColor: palette.primary.light,
              backgroundColor: palette.surface.hover,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: 'background-color 160ms ease, color 160ms ease',
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.light}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: '16px',
            border: `1px solid ${palette.divider}`,
            backgroundColor: palette.background.paper,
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
            border: `1px solid ${palette.divider}`,
            backgroundColor: palette.surface.elevated,
            boxShadow: isDark
              ? '0 12px 32px rgba(0, 0, 0, 0.45)'
              : '0 8px 24px rgba(24, 24, 27, 0.08)',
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
              backgroundColor: palette.surface.input,
              '& fieldset': { borderColor: palette.divider },
              '&:hover fieldset': {
                borderColor: isDark ? '#43434C' : '#CECBC4',
              },
              '&.Mui-focused fieldset': {
                borderColor: palette.primary.light,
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
