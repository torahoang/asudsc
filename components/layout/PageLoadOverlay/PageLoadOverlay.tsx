'use client';

import { useLayoutEffect, useRef } from 'react';
import { useAnimate } from 'motion/react';
import ImageHolder from '@/components/ui/ImageHolder';
import { site } from '@/content/site';
import CurtainHalf from './_parts/CurtainHalf';
import { EASE_IN_QUINT, PLAYED_KEY, overlayTimings, type OverlayTimings } from './timings';

type PageLoadOverlayProps = {
  timings?: OverlayTimings;
  /** Show the club logo in the middle of the curtain (fades out first). */
  logo?: boolean;
  /** Called once the curtain is fully open, or right away when the overlay is skipped. */
  onDone?: () => void;
};

/**
 * Webflow's full-screen page-load curtain: logo fades, the two white halves slide apart, then the
 * overlay goes away. It is in the server HTML, so it covers the page from the first paint. The
 * <head> boot script and globals.css hide it without JavaScript, under reduced motion, and when
 * it should be skipped (see bootScript.ts), and a CSS timer hides it if the app never hydrates.
 * Usually rendered by PageReadyProvider, which unmounts it after onDone.
 */
export default function PageLoadOverlay({ timings = overlayTimings.home, logo = true, onDone }: PageLoadOverlayProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const onDoneRef = useRef(onDone);

  useLayoutEffect(() => {
    onDoneRef.current = onDone;
  });

  useLayoutEffect(() => {
    const root = document.documentElement;
    const el = scope.current;
    const finish = () => onDoneRef.current?.();

    // The CSS fallback timer already hid the overlay if hydration was very slow. Check before
    // data-plo-live switches that timer off.
    const fallbackFired = getComputedStyle(el).visibility === 'hidden';
    root.setAttribute('data-plo-live', '');

    const skip =
      fallbackFired ||
      root.getAttribute('data-plo') === 'skip' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (skip) {
      finish();
      return;
    }

    try {
      sessionStorage.setItem(PLAYED_KEY, '1');
    } catch {
      // Storage can be blocked (private mode, cookies off). Then the overlay plays on every load.
    }

    let cancelled = false;
    (async () => {
      if (logo) {
        await animate(
          '[data-plo-logo]',
          { opacity: 0 },
          { duration: timings.logoFade / 1000, delay: timings.logoDelay / 1000, ease: 'linear' },
        );
      }
      if (cancelled) return;
      el.style.setProperty('pointer-events', 'none');
      const curtain = { duration: timings.curtain / 1000, ease: EASE_IN_QUINT };
      await Promise.all([
        animate('[data-plo-side="left"]', { x: '-100%' }, curtain),
        animate('[data-plo-side="right"]', { x: '100%' }, curtain),
      ]);
      if (cancelled) return;
      el.style.setProperty('display', 'none');
      finish();
    })();

    return () => {
      cancelled = true;
    };
  }, [animate, scope, logo, timings]);

  return (
    <div ref={scope} aria-hidden="true" className="page-load-overlay fixed inset-0 z-[2000] flex overflow-hidden">
      {logo && (
        <div
          data-plo-logo=""
          className="absolute left-1/2 top-1/2 z-10 w-[13%] -translate-x-1/2 -translate-y-1/2"
        >
          <ImageHolder src={site.logo.src} alt="" width={240} height={240} priority className="h-auto w-full" />
        </div>
      )}
      <CurtainHalf side="left" />
      <CurtainHalf side="right" />
    </div>
  );
}
