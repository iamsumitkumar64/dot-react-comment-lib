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
          primary: {
            main: mode === 'dark' ? '#109675' : '#0A544E',
            light: mode === 'dark' ? '#24B3A2' : '#0D6B62',
            dark: mode === 'dark' ? '#0D7C60' : '#05332F',
            contrastText: '#F8FAFC',
          },
          secondary: {
            main: mode === 'dark' ? '#24B3A2' : '#0D6B62',
          },
          background: {
            paper: mode === 'dark' ? '#292F3E' : '#FCFBF8',
            default: mode === 'dark' ? '#202430' : '#F4F1EA',
          },
          divider: mode === 'dark' ? '#3B4357' : '#DDD8CE',
          text: {
            primary: mode === 'dark' ? '#F1F5F9' : '#1F242D',
            secondary: mode === 'dark' ? '#CBD5E1' : '#4B5563',
          },
        },
        typography: {
          fontFamily: 'inherit',
        },
        components: {
          MuiButton: {
            styleOverrides: {
              contained: {
                '&.Mui-disabled': {
                  backgroundColor:
                    mode === 'dark' ? 'rgba(241, 245, 249, 0.14)' : 'rgba(10, 84, 78, 0.14)',
                  color:
                    mode === 'dark' ? 'rgba(241, 245, 249, 0.55)' : 'rgba(10, 84, 78, 0.58)',
                },
              },
            },
          },
        },
      }),
    [mode]
  );

  return <ThemeProvider theme={muiTheme}>{children}</ThemeProvider>;
};
