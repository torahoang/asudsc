// Page-load curtain timings, copied from Webflow's saved interactions (IX2).
// All values are milliseconds. Steps run one after another:
// 1. the logo fades out, 2. the two white halves slide apart, 3. the overlay is removed.

export type OverlayTimings = {
  /** Wait before the logo starts fading. */
  logoDelay: number;
  /** Logo fade to opacity 0 (linear). */
  logoFade: number;
  /** Curtain halves slide out to ∓100% (easeInQuint). */
  curtain: number;
};

export const overlayTimings = {
  /** Home, "Loading Page" (a-8). The only one that plays on live Webflow. */
  home: { logoDelay: 100, logoFade: 1000, curtain: 1150 },
  /** /events, "Event Loading Page" (a-13). */
  events: { logoDelay: 0, logoFade: 800, curtain: 1500 },
  /** /core-team, "Member Loading Page" (a-14). */
  coreTeam: { logoDelay: 0, logoFade: 800, curtain: 1300 },
  /** /alumni, "Alumni Loading" (a-15). */
  alumni: { logoDelay: 0, logoFade: 1300, curtain: 800 },
} satisfies Record<string, OverlayTimings>;

export type OverlayPreset = keyof typeof overlayTimings;

/** Webflow's easeInQuint. */
export const EASE_IN_QUINT = [0.64, 0, 0.78, 0] as const;

/** Webflow's easeOutCubic, used by the text reveal after the curtain. */
export const EASE_OUT_CUBIC = [0.33, 1, 0.68, 1] as const;

/** sessionStorage key set once the overlay has played in this tab (see bootScript.ts). */
export const PLAYED_KEY = 'gdg-overlay-played';
