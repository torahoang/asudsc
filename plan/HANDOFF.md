# Handoff: Webflow → Next.js migration

**Date:** 2026-11-27 · **Branch:** `hoang` · **Last commit:** `bb8581e` (Phase 0).
**State:** Phases 0–2 are done (Phase 2 box ticked). Phase 1 (data + assets) and Phase 2 (pages) are **uncommitted** in the working tree.
Next up: **Phase 3, [07-launch.md](07-launch.md) §2–§4** (SEO/analytics, redirects audit, Vercel deploy, DNS).

## What exists
- [README.md](README.md): goal, status table (updated after Phase 2), architecture, conventions, decisions.
- `00`–`08` workstream files with ticked checkboxes and short *(Phase 2: …)* notes on what was built.
- [reference/webflow-inventory.md](reference/webflow-inventory.md): routes, CMS schema, all 48 slugs, assets, interaction timings.

## Phase 2 result
`npm run lint`: 0 problems. `npm run build`: passes, 57 static pages:

| Route | What it is |
|---|---|
| `/` | Home, unchanged design + loading curtain, featured-event banner (only while a featured event is upcoming), recruiting banner (only while recruiting is open), coverflow click-through, "View all members" |
| `/events` | "Our Events" reveal, Upcoming cards (countdown, RSVP, Add to Calendar, directions) or a "Stay tuned" line, desktop hover list, mobile cards |
| `/events/[slug]` ×48 | `generateStaticParams`, `dynamicParams = false`, Webflow title format, OG, Event JSON-LD, gallery lightbox, YouTube/Instagram embeds, prev/next |
| `/core-team` | Advisor + 11-person grid from `content/team.ts` |
| `/alumni` | 8 alumni from `content/alumni.ts`, initials fallback |
| `/officer-recruiting-roles` | From `content/recruiting.ts` (`isOpen: false` today) |
| 404 | `app/not-found.tsx` inside the layout |
| Redirects | `/officer-hiring` → `recruiting.applyUrl` (307), `/Events_page` → `/events`, `/members` → `/core-team` |

Checked in the built-in browser at 1440 and 375 against the live pages. Future-dated tests (featured banner, Upcoming
section, recruiting open) were done by editing content temporarily and were reverted.

## Hoang's answers (2026-11-27) and what is still open
Applied:
- **Coverflow:** "Auto newest 17". `content/home.ts` → `eventsCoverflow.slugs` is now empty (kept as an optional override), so home shows the newest 17 past events; it starts with DevFest.
- **Info Session Fall 2026:** real date 2026-09-21 6:30 PM. The entry moved from `content/events/2025-fall.ts` to `content/events/2026-fall.ts` and the TODO is gone. The scraper's `FIXES` table carries the same date, so a re-run reproduces it.
- Contact email was already set in Phase 0 (`developerstudentclubasu@gmail.com`).

Still open, outside Phase 2 (content-only edits when the time comes):
1. **Jaineel's and Gargi's LinkedIn URLs** ([04](04-core-team.md)): "No link for now". Waiting on Hoang to send them, then add `href` in `content/team.ts`.
2. **Departed officers** ([05](05-alumni.md)): "Skip for now". Harish, Han, Ivan, Amelia and Nathan are not on /alumni.
3. **Retired photos** ([01](01-home.md) B): `public/images/team/` still holds Harish, Han, Ivan, Amelia, Nathan, Adil, plus the unused `Abhirup.png` and `Zeel.jpeg`. Nothing references them; delete once item 2 is settled.

## How the new pieces work (things Phase 3 should know)
- **Loading curtain** ([08](08-loading-overlay.md)): pages wrap content in `<PageReadyProvider overlay="home|events|coreTeam|alumni">`.
  An inline `<head>` script (`components/layout/PageLoadOverlay/bootScript.ts`) sets `data-js` / `data-plo="skip"` on `<html>`
  before paint; CSS in `app/globals.css` hides the overlay without JS, under reduced motion, and after 4s if hydration fails.
  `site.loadingOverlay.oncePerSession` (default `true`) plays it on the first load in a tab and on reloads only.
  `<html>` has `suppressHydrationWarning` because of those attributes. Watch LCP in the Lighthouse pass (07 §4.3).
- **Time-dependent pages** (`/`, `/events`, `/events/[slug]`, `/officer-recruiting-roles`) use `revalidate = 3600`, so
  upcoming → past, the featured banner and recruiting deadlines flip within an hour on Vercel without a redeploy.
- **Shared UI**: `PersonCard` (+ `Avatar`), `Countdown`, `RevealText`, `LinkedText`, `ActionButton` (now has an `outline` variant).
  Event buttons live in `components/events/EventActions.tsx`; link builders in `lib/eventLinks.ts`, embeds in `lib/media.ts`.
- **Page copy** lives in `content/`: `events-page.ts`, `alumni.ts` (`alumniPage`), `team.ts` (`teamPage`), `recruiting.ts`, `home.ts`.
- **Metadata so far**: layout default + template `%s | GDG @ ASU`; pages set title/description/canonical; event pages use
  `title.absolute = "ASU DSC Event: {name}"`. Not done (Phase 3): `sitemap.ts`, `robots.ts`, GA4, `opengraph-image`, title/brand review.
- **Dev servers**: an old `next start` from an earlier session is on port 3000 (stale build). This session used
  `.claude/launch.json` (`next dev`, got port 3002). `.claude/` is untracked; don't commit it unless wanted.

## Committing
Nothing is committed. Several files were edited by more than one phase or workstream (`app/page.tsx`, `content/site.ts`,
`next.config.ts`, `components/ui/PersonCard.tsx`, the plan files), so clean one-commit-per-workstream needs hunk-level
staging. Simplest: one commit for Phase 1 (events data + `public/` assets + `scripts/`), then one for Phase 2.

## How the reference data was gathered (to re-check anything)
- **Live site:** plain `fetch` + `DOMParser` from a page on `https://www.asudsc.com`, in the built-in browser. All pages are public.
  Hidden Webflow blocks (4 of 5 recruiting roles, the home recruiting banner) were read from the DOM the same way.
- **Webflow Designer:** Hoang's **Chrome** is signed in (Claude in Chrome). `GET /api/sites/asu-dsc/dom` on
  `https://asu-dsc.design.webflow.com/` is read-only. Never write through it.
- **Redirects:** only `/officer-hiring` is known. The full list is in Webflow Site settings → 301 Redirects (07 §3).

## Gotchas
- Windows: `public/images/Events` vs `events` are the same folder; git has the lowercase paths.
- `scripts/scrape-webflow.mjs` **overwrites** `content/events/*.ts` when re-run with content writing on. Hand edits live there now.
- Live Webflow bugs fixed in content, not copied: Jaineel/Gargi links, "Apllications", alumni `#` links, "2023 -2024", "2026 - 2026".
- The live event pages' gallery collapses to 0×0 and their Instagram block is only a link; the new pages show both properly.
- `next build` downloads Inter from Google Fonts (`lib/fonts.ts`, `next/font/google`). One build on 2026-11-27 failed with
  "next/font/google queries have exactly one entry" and passed on retry. If it recurs (e.g. on Vercel), self-host Inter
  like Product Sans or drop it (Phase 0 noted nothing uses it yet).
- Navbar section links (`/#about-section`) smooth-scroll on the home page via `NavItemLink`, including repeat clicks;
  from other pages they navigate to home and land on the section.
