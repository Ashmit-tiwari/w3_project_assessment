import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import {
  applyPaletteCssVars,
  DEFAULT_PALETTE_ID,
  getPalette,
  PALETTES,
} from '../theme/palettes';
import { createAppTheme } from '../theme/theme';

const MODE_STORAGE_KEY = '3w-social-theme';
const PALETTE_STORAGE_KEY = '3w-social-palette';

const ThemeContext = createContext({
  mode: 'dark',
  isDark: true,
  paletteId: DEFAULT_PALETTE_ID,
  palette: PALETTES[DEFAULT_PALETTE_ID],
  toggleTheme: () => {},
  setThemeMode: () => {},
  setPaletteId: () => {},
  previewPaletteId: null,
  setPreviewPaletteId: () => {},
  resetTheme: () => {},
});

export function AppThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [paletteId, setPaletteIdState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY);
      return saved && PALETTES[saved] ? saved : DEFAULT_PALETTE_ID;
    } catch {
      return DEFAULT_PALETTE_ID;
    }
  });

  const [previewPaletteId, setPreviewPaletteId] = useState(null);

  const activePaletteId = previewPaletteId && PALETTES[previewPaletteId] ? previewPaletteId : paletteId;
  const activePalette = useMemo(() => getPalette(activePaletteId), [activePaletteId]);

  useEffect(() => {
    applyPaletteCssVars(activePalette, mode);
  }, [activePalette, mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  }, [mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PALETTE_STORAGE_KEY, paletteId);
    } catch {
      // ignore storage errors
    }
  }, [paletteId]);

  const setPaletteId = useCallback((id) => {
    if (PALETTES[id]) {
      setPaletteIdState(id);
      setPreviewPaletteId(null);
    }
  }, []);

  const resetTheme = useCallback(() => {
    setPaletteIdState(DEFAULT_PALETTE_ID);
    setPreviewPaletteId(null);
    setMode('dark');
  }, []);

  const value = useMemo(
    () => ({
      mode,
      isDark: mode === 'dark',
      paletteId,
      palette: activePalette,
      toggleTheme: () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark')),
      setThemeMode: (next) => {
        if (next === 'dark' || next === 'light') setMode(next);
      },
      setPaletteId,
      previewPaletteId,
      setPreviewPaletteId,
      resetTheme,
    }),
    [mode, paletteId, activePalette, setPaletteId, previewPaletteId, resetTheme]
  );

  const theme = useMemo(() => createAppTheme(mode, activePaletteId), [mode, activePaletteId]);

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppTheme() {
  return useContext(ThemeContext);
}
