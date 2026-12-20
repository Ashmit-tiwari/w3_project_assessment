import { createTheme } from '@mui/material/styles';

const sharedTypography = {
  fontFamily: '"Inter", "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  h4: {
    fontWeight: 800,
    letterSpacing: '-0.02em',
  },
  h5: {
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  h6: {
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },
  subtitle1: {
    fontWeight: 600,
  },
  subtitle2: {
    fontWeight: 600,
  },
  body1: {
    fontSize: '0.95rem',
    lineHeight: 1.55,
  },
  body2: {
    fontSize: '0.85rem',
    lineHeight: 1.45,
  },
  button: {
    textTransform: 'none',
    fontWeight: 600,
    letterSpacing: '0',
  },
};

export function createAppTheme(mode = 'dark') {
  const isDark = mode === 'dark';

  const palette = isDark
    ? {
        mode: 'dark',
        primary: {
          main: '#1D9BF0',
          light: '#38BDF8',
          dark: '#2563EB',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#A855F7',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#070A16',
          paper: '#111526',
        },
        surface: {
          elevated: '#171C33',
          input: '#0C1020',
          hover: '#1A2038',
        },
        text: {
          primary: '#F8FAFC',
          secondary: '#9CA6BE',
          disabled: '#74809E',
        },
        divider: '#222A45',
        success: {
          main: '#10B981',
        },
        warning: {
          main: '#FFB800',
        },
        error: {
          main: '#EF4444',
        },
      }
    : {
        mode: 'light',
        primary: {
          main: '#2563EB',
          light: '#3B82F6',
          dark: '#1D4ED8',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#9333EA',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#F4F6FB',
          paper: '#FFFFFF',
        },
        surface: {
          elevated: '#EEF2F9',
          input: '#F7F9FD',
          hover: '#F1F5FB',
        },
        text: {
          primary: '#0F172A',
          secondary: '#475569',
          disabled: '#64748B',
        },
        divider: '#E2E8F0',
        success: {
          main: '#059669',
        },
        warning: {
          main: '#D97706',
        },
        error: {
          main: '#DC2626',
        },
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
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${palette.divider}`,
            borderRadius: '16px',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: '12px',
            paddingLeft: 18,
            paddingRight: 18,
            transition: 'background-color 180ms ease, border-color 180ms ease, transform 150ms ease',
            '&:active': {
              transform: 'scale(0.98)',
            },
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.main}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: 'background-color 180ms ease, color 180ms ease, transform 150ms ease',
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.main}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: '18px',
            border: `1px solid ${palette.divider}`,
            backgroundColor: palette.background.paper,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: '14px',
            border: `1px solid ${palette.divider}`,
            backgroundColor: isDark ? '#1C2335' : '#FFFFFF',
            boxShadow: isDark
              ? '0 12px 32px rgba(0, 0, 0, 0.45)'
              : '0 12px 32px rgba(15, 23, 42, 0.12)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              backgroundColor: palette.surface.input,
              '& fieldset': {
                borderColor: palette.divider,
              },
              '&:hover fieldset': {
                borderColor: isDark ? '#36415B' : '#CBD5E1',
              },
              '&.Mui-focused fieldset': {
                borderColor: palette.primary.main,
                borderWidth: 1.5,
              },
            },
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.07)',
          },
        },
      },
    },
  });
}
