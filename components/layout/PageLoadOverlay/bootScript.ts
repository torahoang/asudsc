import { PLAYED_KEY } from './timings';

type OverlayConfig = { enabled: boolean; oncePerSession: boolean };

/**
 * Inline <head> script that runs before the first paint. It marks <html> so the CSS in
 * globals.css can decide whether the server-rendered overlay is shown:
 * - data-js: JavaScript runs. Without it the overlay is hidden and revealed text is shown.
 * - data-plo="skip": skip the overlay on this page load (reduced motion, or it already played
 *   in this tab and this is not a reload, when oncePerSession is on).
 */
export function overlayBootScript({ enabled, oncePerSession }: OverlayConfig): string {
  return `(function(){try{var d=document.documentElement;d.setAttribute('data-js','');${
    enabled ? '' : 'return;'
  }var skip=matchMedia('(prefers-reduced-motion: reduce)').matches;${
    oncePerSession
      ? `if(!skip){var n=performance.getEntriesByType('navigation')[0];if(!(n&&n.type==='reload')&&sessionStorage.getItem('${PLAYED_KEY}'))skip=true;}`
      : ''
  }if(skip)d.setAttribute('data-plo','skip');}catch(e){}})();`;
}
