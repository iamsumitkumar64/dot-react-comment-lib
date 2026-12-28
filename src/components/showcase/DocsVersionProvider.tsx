'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupportedVersion, LATEST_VERSION } from '../../data/versions';

const STORAGE_KEY = 'dot-comments-docs-version';

interface DocsVersionContextValue {
  version: string;
  setVersion: (nextVersion: string) => void;
}

const DocsVersionContext = createContext<DocsVersionContextValue>({
  version: LATEST_VERSION,
  setVersion: () => {},
});

export const DocsVersionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [version, setVersionState] = useState<string>(LATEST_VERSION);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlVersion = params.get('v');
    if (urlVersion && isSupportedVersion(urlVersion)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVersionState(urlVersion);
      window.localStorage.setItem(STORAGE_KEY, urlVersion);
      return;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isSupportedVersion(saved)) {
      setVersionState(saved);
    }
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue && isSupportedVersion(e.newValue)) {
        setVersionState(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setVersion = useCallback((nextVersion: string) => {
    const resolved = isSupportedVersion(nextVersion) ? nextVersion : LATEST_VERSION;
    setVersionState(resolved);
    window.localStorage.setItem(STORAGE_KEY, resolved);
  }, []);

  return (
    <DocsVersionContext.Provider value={{ version, setVersion }}>
      {children}
    </DocsVersionContext.Provider>
  );
};

export function useDocsVersion() {
  return useContext(DocsVersionContext);
}
