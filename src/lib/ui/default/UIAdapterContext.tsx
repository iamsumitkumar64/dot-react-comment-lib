'use client';

import React, { createContext, useContext, useMemo } from 'react';
import type { CommentUIAdapter } from '../../types';
import { defaultUIAdapter, resolveUIAdapter } from './primitives';

const UIAdapterContext = createContext<Required<CommentUIAdapter>>(defaultUIAdapter);

export const UIAdapterProvider: React.FC<{
  adapter?: CommentUIAdapter;
  children: React.ReactNode;
}> = ({ adapter, children }) => {
  const resolved = useMemo(() => resolveUIAdapter(adapter), [adapter]);
  return <UIAdapterContext.Provider value={resolved}>{children}</UIAdapterContext.Provider>;
};

export function useUIAdapter(): Required<CommentUIAdapter> {
  return useContext(UIAdapterContext);
}
