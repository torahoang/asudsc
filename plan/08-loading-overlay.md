# 08: Page-load overlay (kept, by decision)

**Decision (2026-11-27):** keep Webflow's full-screen loading animation and rebuild it in React.
This workstream can start any time after [00](00-foundation.md). It touches the layout, so merge it
before the page PRs if possible.

## Reference (live, extracted from Webflow's interaction data)

### What actually plays on live today
Only the **Home** page has a working overlay. Webflow also has "Event Loading Page", "Member
Loading Page" and "Alumni Loading" interactions, but their overlay elements were deleted from those
pages, so **they never run on live**. Their timings are still saved (table below), so we can bring
them back.

### Home: "Loading Page" (IX2 action list `a-8`, trigger: page start)
Markup (`.page-load-overlay`):
```html
<div class="page-load-overlay">              <!-- position:fixed; inset:0; z-index:2000; display:flex; overflow:hidden -->
  <img class="load-overlay-logo" src="dsclogo.png">  <!-- absolute, centered, max-width:13% -->
  <div class="load-overlay-side cc-left"></div>       <!-- 50% width, 100% height, white -->
  <div class="load-overlay-side cc-right"></div>      <!-- 50% width, 100% height, white -->
</div>
```
Timeline (action groups run **one after another**, actions inside a group run **together**):

| Step | What happens | Duration | Easing |
|---|---|---|---|
| 0 (initial state) | Overlay visible. Hero line 1 ("Google Developer Group"), line 2 ("Arizona State University") and the tagline sit at `translateY(120%)` + `skewY(4deg)`, hidden by their `.mask` | n/a | n/a |
| 1 | Logo fades to opacity 0 | 1000ms (100ms delay) | linear |
| 2 | Left half slides to `translateX(-100%)`, right half to `translateX(100%)` (curtain opens) | 1150ms | easeInQuint |
| 3 | Overlay → `display:none` | instant | n/a |
| 4 | Hero lines slide up to `translateY(0)` and `skewY(0)`: line 1 at 0ms, line 2 at +200ms, tagline at +500ms | 1200ms each | easeOutCubic |

Total ≈ **3.5s** until the hero text settles.

The repo's `HeroHeading` / `HeroText` already carry the matching Webflow ids
(`data-w-id="8185329b-…-10976dc"`, `"5c594c49-…-bd25"`, `"8185329b-…-10976ec"`), and their `.mask`
wrappers exist. Only the animation is missing.

### Other pages (saved in Webflow, not playing on live)
| Page | IX2 list | Step 1: overlay fades out | Step 2: two halves slide apart | Then |
|---|---|---|---|---|
| `/events` | Event Loading Page (`a-13`) | 800ms | 1500ms | hide |
| `/core-team` | Member Loading Page (`a-14`) | 800ms | 1300ms | hide |
| `/alumni` | Alumni Loading (`a-15`) | 1300ms | 800ms | hide |

Related: the "Our Events" heading (IX2 "Heading-Load") slides from `translateY(120%)` to 0 in 500ms.

## Target files
```
components/layout/PageLoadOverlay/
  PageLoadOverlay.tsx        ← client; props: { timings?: OverlayTimings; logo?: boolean; onDone?: () => void }
  _parts/CurtainHalf.tsx     ← one white half panel (side: 'left' | 'right')
  timings.ts                 ← presets: home, events, coreTeam, alumni (numbers from the tables above)
components/layout/PageReady/
  PageReadyProvider.tsx      ← tiny context: `ready` flips to true when the overlay finishes
  usePageReady.ts
components/ui/RevealText.tsx ← mask + slide-up/unskew; starts when usePageReady() is true, with `delay` prop
content/site.ts              ← loadingOverlay: { enabled: true, oncePerSession: true }
```

## Tasks
- [x] Build `PageLoadOverlay` with `motion/react` (already a dependency). Replicate the home timeline exactly: logo fade → curtain open (easeInQuint ≈ `cubic-bezier(0.64, 0, 0.78, 0)`) → unmount.
- [x] **No flash of content:** the overlay must be in the **server-rendered HTML**, visible from the first paint, and the client animates it away. If JavaScript fails, a CSS fallback (`@keyframes` that hides it after ~3s) keeps the site from being stuck behind a white screen. *(Done: an inline `<head>` script (`bootScript.ts`) sets `data-js` / `data-plo="skip"` on `<html>` before the first paint. Without `data-js` the overlay is `display:none` and the text is shown. If the app hasn't hydrated after 4s, `plo-fallback-*` keyframes in `globals.css` hide the overlay and reveal the text. Rules live next to `.mask` in `app/globals.css`.)*
- [x] `PageReadyProvider` + `RevealText`: the hero lines start their slide-up when the curtain finishes (0 / 200 / 500ms stagger, 1200ms, easeOutCubic ≈ `cubic-bezier(0.33, 1, 0.68, 1)`). Wire `RevealText` into `HeroHeading` / `HeroText`, and remove the now-dead `data-w-id` attributes and inline transform styles.
- [x] Mount the overlay per page, not in the root layout, so each page picks its preset: Home = `home` (with logo); `/events`, `/core-team`, `/alumni` = their presets. Optionally use the `home` look everywhere for consistency (pick one and stay with it). *(Done: each page wraps its content in `<PageReadyProvider overlay="home" | "events" | "coreTeam" | "alumni">`. Picked the home look (logo + split) on all four, with each page's own saved timings from `timings.ts`: step 1 = logo fade, step 2 = curtain.)*
- [x] **Client-side navigation:** Webflow replays the overlay on every full page load. In Next.js, moving between pages doesn't reload, so decide the rule. Recommended: play on the first load of the session, plus hard reloads (`oncePerSession` flag in `sessionStorage`), so clicking Home ↔ Events doesn't cost 3.5s each time. The config flag makes this easy to switch off. *(Done: `site.loadingOverlay = { enabled, oncePerSession }`. With `oncePerSession: true` it plays on the first load in a tab and on reloads, and never on client-side navigation. `false` replays it on every page view, like Webflow.)*
- [x] Accessibility: `aria-hidden="true"` on the overlay, `pointer-events: none` once the curtain starts, and **skip it entirely** under `prefers-reduced-motion: reduce` (show the content immediately, so `ready` is true at once).
- [x] Self-host the logo (`public/images/dsclogo.svg` already exists, so use that instead of Webflow's `dsclogo.png`).
- [x] "Our Events" heading on `/events` uses `RevealText` (500ms, starts after `ready`).

## Done when
- A hard reload of `/` looks like live: white screen with the logo, the logo fades, the curtain splits, then the hero text rises line by line.
- With reduced motion on, or JavaScript off, the content is visible within a moment and never stuck behind the overlay.
- Lighthouse performance doesn't regress: the overlay must not block LCP. The hero video/poster still starts loading underneath.
