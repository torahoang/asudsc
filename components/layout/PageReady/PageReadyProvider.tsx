'use client';

import { useState, useSyncExternalStore } from 'react';
import PageLoadOverlay from '@/components/layout/PageLoadOverlay/PageLoadOverlay';
import { overlayTimings, type OverlayPreset } from '@/components/layout/PageLoadOverlay/timings';
import { site } from '@/content/site';
import { PageReadyContext } from './usePageReady';

const noopSubscribe = () => () => {};

/**
 * Wrap a page in this to give it the loading curtain. `ready` (see usePageReady) flips to true
 * when the curtain has opened, and RevealText children start then.
 * The overlay plays when the page is part of a full page load. On client-side navigation it plays
 * only when site.loadingOverlay.oncePerSession is false (Webflow replayed it on every page).
 */
export default function PageReadyProvider({
  overlay,
  children,
}: {
  /** Timing preset for this page's curtain, or false for no curtain. */
  overlay: OverlayPreset | false;
  children: React.ReactNode;
}) {
  const config = site.loadingOverlay;
  // false while hydrating server HTML, true when React mounts this fresh (client-side navigation).
  const isClientMount = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [playOverlay] = useState(
    () => config.enabled && overlay !== false && (!isClientMount || !config.oncePerSession),
  );
  const [ready, setReady] = useState(!playOverlay);

  return (
    <PageReadyContext.Provider value={ready}>
      {playOverlay && !ready && overlay !== false && (
        <PageLoadOverlay timings={overlayTimings[overlay]} logo onDone={() => setReady(true)} />
      )}
      {children}
    </PageReadyContext.Provider>
  );
}
