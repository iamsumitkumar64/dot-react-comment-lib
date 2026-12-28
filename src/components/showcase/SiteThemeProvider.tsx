'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type SiteThemeMode = 'light' | 'dark';

interface SiteThemeContextValue {
  mode: SiteThemeMode;
  toggleMode: () => void;
}

const SiteThemeContext = createContext<SiteThemeContextValue>({
  mode: 'light',
  toggleMode: () => { },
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
