# Handoff: Webflow → Next.js migration

**Date:** 2026-11-27 · **Branch:** `hoang` · **Commits:** `bb8581e` Phase 0 · `de2a677` Phase 1 · `a5fd950` Phase 2 · Phase 3 (code) on top.
**State:** Phases 0–2 are done and committed. Phase 3's code side is done: SEO/analytics ([07 §2](07-launch.md#2-seo-and-analytics-parity)),
all 18 Webflow redirects ([07 §3](07-launch.md#3-redirects)), local production QA with fixes ([07 §4.3](07-launch.md#43-pre-cutover-qa)).
**Next up (Hoang):** Vercel project ([07 §4.1](07-launch.md#41-vercel-project-hoang-one-time-about-10-minutes)) → check the
`hoang` preview → PR `hoang` → `main` → DNS switch with the runbook ([07 §4.4](07-launch.md#44-cutover-runbook-hoang-alone)).

**The Phase 3 box in [README.md](README.md) stays unticked until `www.asudsc.com` is actually served by Vercel.**
DNS still points at Webflow, and Webflow is still published and unchanged.

## What exists
- [README.md](README.md): goal, status table, architecture, conventions, decisions (brand and redirect codes added in Phase 3).
- `00`–`08` workstream files with ticked checkboxes and short notes on what was built.
- [07-launch.md](07-launch.md): §2 SEO table, §3 full redirect table, §4 Vercel steps, QA results and the cutover runbook.
- [reference/webflow-inventory.md](reference/webflow-inventory.md): routes, CMS schema, all 48 slugs, assets, interaction
  timings, and (Phase 3) the redirect list, live headers, Search Console verification and DNS records.

## Phase 3 result (2026-11-27)
`npm run lint`: 0 problems. `npm run build`: passes, 60 routes (48 event pages, `/sitemap.xml`, `/robots.txt`, `/opengraph-image.jpg`).

| Area | What changed |
|---|---|
| Brand | `site.name` = "Google Developer Group on Campus @ ASU" (Hoang's choice). Old name = JSON-LD `alternateName` and the start of `site.description` |
| Metadata | Layout keeps only `type`, `siteName` and the Twitter card, so each page's og:title/description follow its own. Share image = `app/opengraph-image.jpg` (moved from `public/images/og-thumbnail.jpg`). Home has a canonical. Event pages add `og:site_name` |
| JSON-LD | `Organization` without the stale `member` list |
| Sitemap / robots | `app/sitemap.ts` (53 URLs from `content/events/`), `app/robots.ts` |
| GA4 | `@next/third-parties` `GoogleAnalytics` with `site.gaId` (`G-9ZFTK1JP53`), **only when `VERCEL_ENV === 'production'`**: no hits from local runs or preview deploys. To test it locally: `VERCEL_ENV=production npx next build` and check the HTML with curl (opening it in a browser sends a real hit) |
| Redirects | 18 Webflow rules + `/Events_page`. `/members` and `/Events_page` are 308; `/officer` and `/officer-hiring` are 307 to `recruiting.applyUrl`; the 15 short links are 307, listed in **`content/redirects.ts`** (one line per link) |
| Headers | `X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`, `nosniff` (as on Webflow), `poweredByHeader: false` |
| Fixes from QA | Navbar active item from `useSelectedLayoutSegment()` (fixed a hydration error on unknown `/events/<slug>`); hero poster preloaded with `fetchPriority: 'high'` and set as `poster`; fewer preloads below the fold on home (`AdvisorsBlock` has a `priority` prop, `false` on home); team marquee photos `loading="eager"` via the new `ImageHolder` `loading` prop |

**Lighthouse (local):** desktop 96–99 on `/` and `/events`, `/events` mobile 92–93, **home mobile 74–90** (below target,
CPU-bound motion JS; real LCP 0.26 s). Accessibility ≥ 94, SEO 100, best practices 100 everywhere. Details and what's
still to check on Vercel are in 07 §4.3.

## Still open
1. **Hoang's launch steps** in 07 §4.1–§4.4 (Vercel project, preview QA, real phone check, merge, DNS, GA4 Realtime,
   Search Console sitemap, Webflow unpublish after ~2 weeks, social links check). Then tick Phase 3 in the README.
2. **Home mobile performance** below 90 in simulated Lighthouse. Re-check with PageSpeed Insights on the preview.
   Going further means lighter home JS (e.g. CSS animations instead of motion for the marquee), a separate task.
3. **Jaineel's and Gargi's LinkedIn URLs** ([04](04-core-team.md)): waiting on Hoang, then add `href` in `content/team.ts`.
4. **Departed officers** ([05](05-alumni.md)): deferred. Harish, Han, Ivan, Amelia and Nathan are not on /alumni.
5. **Retired photos** ([01](01-home.md) B): `public/images/team/` still holds Harish, Han, Ivan, Amelia, Nathan, Adil,
   plus the unused `Abhirup.png` and `Zeel.jpeg`. Delete once item 4 is settled.
6. **OG artwork** still shows the old "Google Developer Student Clubs" logo. Replace `app/opengraph-image.jpg` (1200×630) and its `.alt.txt` when there is a new one.

## How the pieces work (things to know when editing)
- **Short links:** `content/redirects.ts`. They are temporary on purpose, so a changed link reaches everyone.
- **Loading curtain** ([08](08-loading-overlay.md)): pages wrap content in `<PageReadyProvider overlay="home|events|coreTeam|alumni">`.
  An inline `<head>` script (`components/layout/PageLoadOverlay/bootScript.ts`) sets `data-js` / `data-plo="skip"` on `<html>`
  before paint; CSS in `app/globals.css` hides the overlay without JS, under reduced motion, and after 4s if hydration fails.
  `site.loadingOverlay.oncePerSession` (default `true`) plays it on the first load in a tab and on reloads only.
  `<html>` has `suppressHydrationWarning` because of those attributes.
- **Time-dependent pages** (`/`, `/events`, `/events/[slug]`, `/officer-recruiting-roles`) use `revalidate = 3600`, so
  upcoming → past, the featured banner and recruiting deadlines flip within an hour on Vercel without a redeploy.
- **Shared UI**: `PersonCard` (+ `Avatar`), `Countdown`, `RevealText`, `LinkedText`, `ActionButton` (has an `outline` variant),
  `ImageHolder` (`priority` only for first-paint images; `loading="eager"` inside moving tracks).
  Event buttons live in `components/events/EventActions.tsx`; link builders in `lib/eventLinks.ts`, embeds in `lib/media.ts`.
- **Page copy** lives in `content/`: `site.ts`, `home.ts`, `events-page.ts`, `alumni.ts`, `team.ts`, `recruiting.ts`, `redirects.ts`.
- **Metadata**: layout default title = `site.name`, template `%s | GDG @ ASU`; pages set title/description/canonical;
  event pages use `title.absolute = "ASU DSC Event: {name}"` and their poster as the share image.

## How the reference data was gathered (to re-check anything)
- **Live site:** plain `fetch` + `DOMParser` from a page on `https://www.asudsc.com`, or `curl` for headers and redirect `Location`s.
- **Webflow:** Hoang's **Chrome** is signed in (Claude in Chrome). Site settings → Publishing has the domains and the
  301 list. `GET /api/sites/asu-dsc/dom` on `https://asu-dsc.design.webflow.com/` is read-only. Never write, save or publish.
- **DNS:** `nslookup -debug -type=A asudsc.com dns1.registrar-servers.com` shows the records and TTLs Namecheap serves.

## Gotchas
- Windows: `public/images/Events` vs `events` are the same folder; git has the lowercase paths.
- `scripts/scrape-webflow.mjs` **overwrites** `content/events/*.ts` when re-run with content writing on. Hand edits live there now.
- Live Webflow bugs fixed in content, not copied: Jaineel/Gargi links, "Apllications", alumni `#` links, "2023 -2024", "2026 - 2026".
- `next build` downloads Inter from Google Fonts (`lib/fonts.ts`, `next/font/google`). One build failed once with
  "next/font/google queries have exactly one entry" and passed on retry. If it recurs on Vercel, redeploy, or self-host
  Inter like Product Sans or drop it (nothing uses it yet).
- Lazy images don't load reliably inside the moving team marquee (the browser doesn't re-check them as the track
  slides). Keep those photos `loading="eager"`.
- Lighthouse on the home page needs `waitUntil: 'load'` in scripts: the hero video keeps the network busy, so "network idle" never comes.
- Dev servers: `.claude/launch.json` (untracked) has `dev` (`next dev`) and `prod` (`next start -p 3005`). An old
  `next start` from an earlier session may still sit on port 3000.
