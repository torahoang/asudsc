# Webflow → Next.js Migration Plan

> **Goal:** Retire the Webflow site (`asudsc.com`, designer `asu-dsc.design.webflow.com`) and serve the
> whole site from this Next.js repo, at the **same URLs**, with content you can edit in plain
> TypeScript files instead of the Webflow CMS.
>
> **Rule #1:** The home page you built stays as it is. Home changes are limited to wiring
> (anchors, links, data source) and the small refinements listed in [01-home.md](01-home.md).

Snapshot taken **2026-11-27** from branch `hoang` @ `5dbc068`. Status table updated during Phase 3 (2026-11-27).

---

## How to use this folder

Each file is one **workstream** you can hand to one person or one PR. Do them roughly in order:
`00` first, because every page depends on the shared layout and the `content/` data layer.

| # | File | What it covers | Depends on |
|---|------|----------------|------------|
| 00 | [00-foundation.md](00-foundation.md) | Folder layout, shared layout (navbar/footer), `content/` data layer, fonts, metadata, dependency cleanup | none |
| 01 | [01-home.md](01-home.md) | Keep as is, plus fixes: anchors, links, data wiring, featured-event banner, "View all members" | 00 |
| 02 | [02-events-list.md](02-events-list.md) | `/events`: desktop hover list, mobile card grid, upcoming vs. past | 00 |
| 03 | [03-event-detail.md](03-event-detail.md) | `/events/[slug]` for 48 events: poster, info, gallery, YouTube, Instagram, links | 00, 02 |
| 04 | [04-core-team.md](04-core-team.md) | `/core-team`: advisor + full team grid | 00 |
| 05 | [05-alumni.md](05-alumni.md) | `/alumni`: alumni grid with role history | 00 |
| 06 | [06-other-pages.md](06-other-pages.md) | `/officer-recruiting-roles`, recruiting banner, `not-found` page | 00 |
| 07 | [07-launch.md](07-launch.md) | SEO, analytics, redirects, asset download, Vercel deploy, DNS cutover, Webflow shutdown | all |
| 08 | [08-loading-overlay.md](08-loading-overlay.md) | Rebuild Webflow's page-load curtain + hero text reveal (exact timings) | 00 |
| ref | [reference/webflow-inventory.md](reference/webflow-inventory.md) | Raw facts from both Webflow sites: routes, CMS schema, interactions, assets, data drift | none |

Each workstream file has the same parts:
**Reference** (where to look on the Webflow site) → **Current repo state** → **Target files** →
**Tasks** (checkboxes) → **Done when**.

---

## Where things stand

| Area | Webflow (live) | This repo | Status |
|------|----------------|-----------|--------|
| Page-load overlay | Logo + white curtain split, then hero text rises (Home only on live) | `PageLoadOverlay` + `RevealText`, exact timings, on Home, Events, Core Team, Alumni | ✅ ([08](08-loading-overlay.md)) |
| Navbar | Logo + Home / About / Core Team / Events / Alumni | Built, zoom-safe, mobile menu, all links live | ✅ |
| Hero video banner | Background video + 2-line heading + tagline | Built | ✅ video self-hosted in `public/video/` (Phase 1) |
| Featured event banner (countdown + RSVP) | DevFest × sunhacks 2026 block | `FeaturedEvent` + `Countdown`, shows only while a featured event is upcoming | ✅ |
| Get Involved | Discord / SunDevilCentral + socials | Built, email icon is a `mailto:` | ✅ |
| About the Club + 3 feature cards | Yes | Built, `#about-section` anchor | ✅ |
| "Check out our events" | Static CTA → `/events` | 3D coverflow of the newest 17 past events, centred card opens `/events/<slug>` | ✅ |
| Core team (home) | Auto slider 4/slide | Infinite marquee, live 2026 roster, linked cards | ✅ |
| Club advisor | Professor Ben Zhou | Prof. Ben Zhou (`PersonCard`) | ✅ |
| "View all members" button | → `/core-team` | Built | ✅ |
| `/events` list | Desktop hover list + mobile cards, 48 CMS items | Hover list (rows are links) + mobile cards + Upcoming section | ✅ |
| `/events/[slug]` detail | CMS template | 48 static pages, gallery lightbox, YouTube/Instagram embeds, JSON-LD | ✅ |
| `/core-team` | Advisor + 11 member cards with LinkedIn | Built (Jaineel and Gargi unlinked until their URLs arrive) | ✅ |
| `/alumni` | 8 alumni with role history | Built, initials fallback for missing photos | ✅ |
| `/officer-recruiting-roles` | Static roles page + apply form redirect | Built from `content/recruiting.ts` (closed for now), `/officer-hiring` redirect | ✅ |
| 404 page | Custom | `app/not-found.tsx` | ✅ |
| SEO / OG / JSON-LD / GA4 | Yes | New brand title, per-page OG, Organization + Event JSON-LD, sitemap, robots, GA4 (production only), Webflow's security headers | ✅ ([07 §2](07-launch.md#2-seo-and-analytics-parity)) |
| Redirects | 18 rules (301) in site settings | All 18 ported (`next.config.ts` + `content/redirects.ts`), checked against live | ✅ ([07 §3](07-launch.md#3-redirects)) |
| Self-hosted assets | Webflow CDN | All 48 posters, 94 gallery photos, hero video, team + alumni photos in `public/` (Phase 1) | ✅ (originals kept, no resize, [07 §1](07-launch.md#1-pull-everything-off-webflow)) |
| Hosting + domain | Webflow, `www.asudsc.com` | Vercel project, preview QA, then Hoang switches DNS | 🟡 Hoang's steps in [07 §4](07-launch.md#4-deploy-and-cutover) |

---

## Target architecture (summary)

Full detail and reasoning live in [00-foundation.md](00-foundation.md).

```
app/                         ← routes only: thin pages that compose components
  layout.tsx                 ← <html>, fonts, Navbar, Footer, site-wide metadata, GA
  page.tsx                   ← Home (composition only, as today)
  events/page.tsx            ← /events
  events/[slug]/page.tsx     ← /events/:slug  (static params + metadata from content)
  core-team/page.tsx
  alumni/page.tsx
  officer-recruiting-roles/page.tsx
  not-found.tsx  sitemap.ts  robots.ts
components/                  ← UI, grouped by feature (same "Section/_parts" style you already use)
  layout/  ui/  home/  events/  team/  alumni/  recruiting/
content/                     ← the ONLY folder a non-developer edits (events, team, alumni, links)
lib/                         ← data helpers (getUpcomingEvents, getEventBySlug, date formatting)
types/                       ← shared TypeScript types mirroring the old Webflow CMS fields
public/images/…              ← every image/video self-hosted, nothing left on Webflow's CDN
scripts/                     ← one-off migration scripts (scrape Webflow events + download assets)
```

**Three ideas behind this layout:**

1. **Content separate from components.** Adding an event, a team member or an alumnus means
   editing one file under `content/`, never JSX. Home, `/events`, `/events/[slug]` and
   `/core-team` all read the same data, so nothing is duplicated (today event data lives in
   two places).
2. **Same URLs as Webflow.** `/events`, `/events/<slug>`, `/core-team`, `/alumni`,
   `/officer-recruiting-roles` keep working for Instagram bios, QR codes and Google results.
3. **Feature folders with `_parts`.** Keep the pattern you started (`Section.tsx` plus a `_parts/`
   folder of small pieces). Anything used by two or more features moves up to `components/ui/`.

---

## Conventions (apply in every PR)

- **Folders:** `kebab-case` under `app/` (these become URLs). `PascalCase` component folders and
  files under `components/`. No spaces in names (today: `app/home_components/event poster/`).
- **Server first:** pages and sections are Server Components. Add `'use client'` only on the
  interactive leaf (navbar, coverflow, marquee, hover list, countdown, lightbox).
- **Props with defaults from `content/`:** sections take data as props, and the page passes it in
  from `content/`. Hard-coded arrays inside components go away.
- **External links:** a plain `<a href target="_blank" rel="noopener noreferrer">` (or a shared
  `ExternalLink`), not `next/link`.
- **Images:** always `public/images/...` through the existing `ImageComponent`
  ([imageHolder.tsx](../app/home_components/imageHolder.tsx)). No `cdn.prod.website-files.com`
  URLs once migration is done.
- **Dates:** ISO strings with an Arizona offset, `-07:00` (Arizona has no daylight saving time).
  Format for display in one helper in `lib/`.
- **Check before merging:** `npm run lint` and `npm run build` pass. Compare desktop at 1440px and
  mobile at 375px against the live Webflow page.

---

## Phase checklist (high level)

- [x] **Phase 0: Foundation** ([00](00-foundation.md)): restructure, shared layout, `content/` + `types/`, metadata, dependency cleanup
- [x] **Phase 1: Data migration** ([00 §4](00-foundation.md#4-data-layer-content) + [07 §1](07-launch.md#1-pull-everything-off-webflow)): scrape 48 events + download every Webflow asset
- [x] **Phase 2: Pages** ([01](01-home.md) to [06](06-other-pages.md), plus [08](08-loading-overlay.md)): can run in parallel, one PR per file. *(2026-11-27: every page and feature is built, lint + build pass, all routes checked at 1440 and 375. Hoang's answers are applied: coverflow unpinned, Info Session Fall 2026 re-dated. Three items stay open outside Phase 2: Jaineel/Gargi LinkedIn (04, waiting on Hoang), departed officers on /alumni (05, deferred) and the retired-photo cleanup that depends on it (01). See [HANDOFF.md](HANDOFF.md).)*
- [ ] **Phase 3: Launch** ([07](07-launch.md)): SEO, redirects, analytics, Vercel, DNS, Webflow shutdown. *(2026-11-27: the code side is done: SEO/analytics (07 §2), all 18 redirects (07 §3), local production QA with fixes (07 §4.3). Left for Hoang: create the Vercel project (07 §4.1), check the preview, merge to `main`, then switch DNS with the runbook (07 §4.4). **Tick this box only once `www.asudsc.com` is served by Vercel.**)*

## Decisions

All decisions are made (2026-11-27). Nothing is open.

1. **Roster and advisor: the live site is the source of truth.** Use the 11-person 2026 team from
   `/core-team` (Hoang = President, Calvin = VP, …) and advisor **Prof. Ben Zhou**. The older repo
   roster (Abhirup, Zeel, Harish, Han, Ivan, Amelia, Nathan, Prof. Adil Ahmad) is retired: Abhirup and
   Zeel are already on `/alumni`, and the rest move there once their titles and years are confirmed
   ([05](05-alumni.md)). Full list in [04-core-team.md](04-core-team.md).
2. **Event slugs ending in `-2` stay as they are.** The suffix means the club has run that event
   before (e.g. `internship-panel-2`, `introduction-to-firebase-2`), so it carries meaning. No event redirects are needed. Convention from now on: when an event runs
   again, reuse its slug with `-2`, `-3`, …
3. **Loading animation is kept.** Rebuild it as a reusable overlay with the exact Webflow timings, see
   [08-loading-overlay.md](08-loading-overlay.md).
4. **Domain and hosting.** Deploy on **Vercel**. Hoang controls the `asudsc.com` DNS, which **stays
   pointed at Webflow** until the transition is done and the Vercel deployment passes QA. Then Hoang
   points the domain at Vercel ([07 §4](07-launch.md#4-deploy-and-cutover)).
5. **Brand (2026-11-27).** The site name is **"Google Developer Group on Campus @ ASU"** (home title, og:site_name,
   JSON-LD). The old "Google Developer Student Clubs - Arizona State University" stays as the JSON-LD
   `alternateName` and in the description, for search ([07 §2](07-launch.md#2-seo-and-analytics-parity)).
6. **Redirect codes (2026-11-27).** Pages that moved for good are permanent (308). Short links to outside sites,
   including `/officer` and `/officer-hiring`, are temporary (307), so a changed link reaches everyone
   ([07 §3](07-launch.md#3-redirects)).
