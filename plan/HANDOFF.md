# Handoff: Webflow → Next.js migration

**Date:** 2026-11-27 · **Branch:** `hoang` @ `5dbc068` · **State:** planning done, no app code changed.
The `plan/` folder is **uncommitted**. Commit it, or at least don't delete it.

## What exists
- [README.md](README.md) holds the goal, a status table, the target architecture, phases and **all decisions (settled)**.
- `00`–`08` workstream files, each with: Reference → Current repo state → Target files → Tasks → Done when.
- [reference/webflow-inventory.md](reference/webflow-inventory.md) lists every route, the CMS schema, all 48 event slugs, asset URLs, interaction timings, and bugs.

## Decisions (from Hoang, 2026-11-27)
1. **Roster:** the live site is the source of truth (11-person 2026 team, advisor Prof. Ben Zhou).
2. **Event slugs:** keep as is. `-2` means a repeat of an earlier event.
3. **Loading animation:** keep and rebuild it ([08](08-loading-overlay.md)).
4. **Domain:** Hoang owns `asudsc.com`. It stays pointed at Webflow until the Vercel deploy passes QA, then Hoang switches the DNS.
5. **Home page:** keep the current design. Only make the fixes and wiring listed in [01](01-home.md).

## Next step
**Phase 0: [00-foundation.md](00-foundation.md)**. Restructure folders into `app/` (routes only) and `components/`,
move the navbar into the layout, set up fonts and metadata, create the `content/` + `types/` + `lib/` data
layer, remove unused dependencies, and swap in the live roster. Seed `content/events` with the 17 events
the coverflow already uses. The full 48-event scrape is Phase 1 ([07 §1](07-launch.md#1-pull-everything-off-webflow)).
Home must stay pixel-identical (compare 1440px and 375px before and after).

## How the reference data was gathered (to re-check anything)
- **Live site:** plain `fetch` + `DOMParser` from a page on `https://www.asudsc.com`, in the built-in browser. All pages are public.
- **Webflow Designer:** the built-in browser isn't signed in to Webflow, but Hoang's **Chrome** is (use Claude in Chrome).
  On `https://asu-dsc.design.webflow.com/`, a read-only `GET /api/sites/asu-dsc/dom` returns pages, `database.collections`
  (the CMS schema) and `interactions.ix2`. Read only. Never write through it.
- **Interaction timings:** the published IX2 data is an object literal inside
  `cdn.prod.website-files.com/61ef5947f465385ddf91bef0/js/webflow.schunk.330056a580379111.js` (search for `actionLists:{`).
- **Redirects:** `curl -sI https://www.asudsc.com/<path>`. Only `/officer-hiring` has been found so far. The full list is in Webflow Site settings → 301 Redirects.

## Gotchas already found
- The repo route is `/Events_page`, so the coverflow "View events" link (`/events`) 404s until the route is renamed.
- The hero video is hotlinked from Webflow's CDN. Download it before Webflow is shut down.
- Product Sans **does** load from Google Fonts. The current `@import` works, so this is only a performance cleanup.
- The site is on Webflow's free plan (no code export). CMS CSV export may or may not be offered, so scraping is the reliable path.
- The live site has its own bugs (Jaineel's and Gargi's LinkedIn links point to Calvin, a wrong date on "Info Session Fall 2026", a typo in "Apllications"). Fix them in `content/` instead of copying them.
- Only Home has a working loading overlay on live. The Events, Core Team and Alumni overlay elements were deleted in Webflow, but their timings are saved in the plan.
