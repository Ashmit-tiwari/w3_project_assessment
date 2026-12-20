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
          main: '#007BFF',
          light: '#1595FF',
          dark: '#0062CC',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#35B5FF',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#080F1D',
          paper: '#111A29',
        },
        surface: {
          elevated: '#151F30',
          input: '#1C2739',
          hover: '#1A2639',
          selected: '#0C315C',
        },
        text: {
          primary: '#F6F8FC',
          secondary: '#B7C2D5',
          disabled: '#69778D',
        },
        divider: '#29364A',
        success: {
          main: '#22C58B',
        },
        warning: {
          main: '#FFB547',
        },
        error: {
          main: '#FF5C68',
        },
        liked: '#FF5B9D',
      }
    : {
        mode: 'light',
        primary: {
          main: '#007BFF',
          light: '#1595FF',
          dark: '#0062CC',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#35B5FF',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#F3F6FB',
          paper: '#FFFFFF',
        },
        surface: {
          elevated: '#EEF2F8',
          input: '#F1F5F9',
          hover: '#E8EEF6',
          selected: '#DBEAFE',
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
        liked: '#E11D74',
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
