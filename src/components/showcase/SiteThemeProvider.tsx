'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

type SiteThemeMode = 'light' | 'dark';

interface SiteThemeContextValue {
  mode: SiteThemeMode;
  toggleMode: () => void;
}

const SiteThemeContext = createContext<SiteThemeContextValue>({
  mode: 'light',
  toggleMode: () => {},
});

const STORAGE_KEY = 'dot-comments-theme';

export const SiteThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<SiteThemeMode>('light');

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMode(attr);
    }
  }, []);

  const toggleMode = () => {
    setMode((prev) => {
      const next: SiteThemeMode = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <SiteThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </SiteThemeContext.Provider>
  );
};

export function useSiteTheme() {
  return useContext(SiteThemeContext);
}

/**
 * Isolated MUI ThemeProvider exclusively for embedded `<NestedComments />` live demos.
 * Keeps MUI styling scoped to the comment widget without affecting the outer website shell.
 */
export const DemoMuiTheme: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { mode } = useSiteTheme();

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: mode === 'dark' ? '#818CF8' : '#4F46E5' },
          secondary: { main: mode === 'dark' ? '#34D399' : '#059669' },
          background: {
            paper: mode === 'dark' ? '#111113' : '#FFFFFF',
            default: mode === 'dark' ? '#09090B' : '#FAFAFA',
          },
          divider: mode === 'dark' ? '#27272A' : '#E4E4E7',
          text: {
            primary: mode === 'dark' ? '#FAFAFA' : '#09090B',
            secondary: mode === 'dark' ? '#A1A1AA' : '#52525B',
          },
        },
        typography: {
          fontFamily: 'inherit',
        },
      }),
    [mode]
  );

  return <ThemeProvider theme={muiTheme}>{children}</ThemeProvider>;
};
