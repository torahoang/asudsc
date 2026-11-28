'use client';

import { createContext, useContext } from 'react';

/**
 * True once the page-load curtain has opened (or straight away when there is none).
 * Outside a PageReadyProvider it is always true, so reveal animations just play on mount.
 */
export const PageReadyContext = createContext(true);

export function usePageReady(): boolean {
  return useContext(PageReadyContext);
}
