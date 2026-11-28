# 00: Foundation (do this first)

Everything else builds on this: the folder layout, one shared layout, and one typed `content/`
layer. Steps 1 and 2 are **pure moves and refactors**: the home page must look exactly the same
before and after. Take a screenshot at 1440px and 375px before you start and compare.

---

## 1. Restructure folders

### Current repo state
```
app/
  page.tsx                      ← Home, renders <Navbar/> itself
  layout.tsx                    ← metadata still "Create Next App"
  Events_page/page.tsx          ← route is /Events_page (Webflow URL is /events)
  Events_components/event.tsx   ← hover list
  NavBar/…                      ← navbar_main.tsx + Navbar_parts/
  home_components/
    Video_Banner/ Get_involved/ About_sec/ Events_sec/ Core_home/ Club_advisor.tsx imageHolder.tsx
    event poster/poster.tsx     ← empty file, folder name has a space
    Core_home/core_components/inf_hori_scroll.txt ← leftover tutorial HTML
```
Problems: route folders and component folders are mixed inside `app/`, naming is inconsistent
(`Events_page`, `home_components`, `Core_home`, `NavBar`), and data lives inside components.

### Target
```
app/
  layout.tsx
  page.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
  events/
    page.tsx
    [slug]/page.tsx
  core-team/page.tsx
  alumni/page.tsx
  officer-recruiting-roles/page.tsx

components/
  layout/
    Navbar/            Navbar.tsx + _parts/ (DesktopNavbar, MobileNavbar, NavItemLink, NavbarLogo)
    Footer/            Footer.tsx (new, small: logo, socials, ©)
    PageLoadOverlay/   (new, client: Webflow's loading curtain, see 08-loading-overlay.md)
    PageReady/         (new: context that tells RevealText when the overlay is done)
  ui/                  shared primitives (2+ features use them)
    ImageHolder.tsx    ← from app/home_components/imageHolder.tsx
    ActionButton.tsx   ← from Get_involved/Involved_parts/ActionButton.tsx
    SocialLinks.tsx    ← from Get_involved/Involved_parts/SocialLinks.tsx
    SectionHeading.tsx (new: the repeated centered h2 style)
    PersonCard.tsx     (new: round photo + name + role, used by advisors, team, alumni)
    Countdown.tsx      (new, client)
    RevealText.tsx     (new, client: the mask slide-up used by the hero and "Our Events")
    ExternalLink.tsx   (new)
  home/                ← from app/home_components/, internals unchanged
    VideoBanner/  GetInvolved/  About/  EventsCoverflow/  CoreTeam/  ClubAdvisors/
    FeaturedEvent/     (new, see 01-home.md)
  events/
    EventHoverList/    ← from app/Events_components/event.tsx (desktop)
    EventCardGrid/     (new, mobile)
    detail/            (new, see 03-event-detail.md)
  team/                TeamGrid.tsx
  alumni/              AlumniGrid.tsx, AlumniCard.tsx
  recruiting/          RolesList.tsx, RecruitingBanner.tsx

content/   lib/   types/   scripts/   (sections 4–5)
```

### Tasks
- [x] Create `components/`, move files with `git mv` so history is kept. Rename `*_parts` folders to `_parts`.
- [x] Update imports to the `@/` alias that already exists in [tsconfig.json](../tsconfig.json) (`"@/*": ["./*"]`), e.g. `@/components/ui/ImageHolder`.
- [x] `app/Events_page/` → `app/events/`. Update the nav item in [navbar_main.tsx:19](../app/NavBar/navbar_main.tsx:19).
- [x] Delete `app/home_components/event poster/` and `inf_hori_scroll.txt`.
- [x] Delete unused starter assets: `public/images/{next,vercel,file,globe,window}.svg`.
- [x] Rename component files to PascalCase (`navbar_main.tsx` → `Navbar.tsx`, `mem_desktop.tsx` → `MarqueeDesktop.tsx`, and so on).

---

## 2. Shared layout

### Current repo state
Each page renders `<Navbar />` itself ([page.tsx:11](../app/page.tsx:11), [Events_page/page.tsx:7](../app/Events_page/page.tsx:7)).
The hero adds `pt-[79px]` to clear the fixed navbar, but other pages don't.

### Tasks
- [x] Render `<Navbar />` and `<Footer />` once in [app/layout.tsx](../app/layout.tsx). Wrap children in `<main className="pt-[79px]">` and remove the `pt-[79px]` from `HeroHeader`, so the banner sits exactly where it does today.
- [x] Navbar active state: replace the hard-coded `current: true` ([navbar_main.tsx:16](../app/NavBar/navbar_main.tsx:16)) with `usePathname()`.
- [x] Navbar logo: `href` default `https://www.asudsc.com/` → `/` ([navbar_logo.tsx:12](../app/NavBar/Navbar_parts/navbar_logo.tsx:12)).
- [x] Remove dead Webflow attributes and classes: `data-w-id`, `w-nav`, `w-nav-link`, `w--current`, `bold-text-*`, `menu-item`, `data-animation`, `data-collapse` (navbar, `HeroHeading`, `HeroText`, `BackgroundVideo`). They do nothing without Webflow's JS.
- [x] Move `NAV_ITEMS` into `content/site.ts` (section 4).
- [x] Footer (new, optional but recommended): logo, `SocialLinks`, "© {year} Google Developer Group on Campus @ ASU". Webflow has no real footer, so keep it minimal.

---

## 3. Fonts, global CSS, metadata

### Reference
- Webflow loads **Productsans** (self-hosted `.woff`, weights 100–900) plus Montserrat, Open Sans and Inter from Google Fonts. See [reference §5](reference/webflow-inventory.md#5-assets-fonts-media).
- The repo `@import`s `Product Sans` + `Inter` from Google Fonts in [globals.css:1](../app/globals.css:1), and *also* loads Geist through `next/font` in [layout.tsx](../app/layout.tsx), which the body `font-family` then overrides (so Geist is wasted bytes).

### Tasks
- [x] Load fonts through `next/font` (no render-blocking CSS `@import`): `next/font/google` for Inter, and either `next/font/google` or `next/font/local` for Product Sans. Expose them as CSS variables and map them in `@theme` (`--font-sans`, `--font-body`).
- [x] Remove Geist unless you decide to use it.
- [x] Set brand tokens in `@theme` in [globals.css](../app/globals.css): Google blue `#4285F4`, red `#EA4335`, yellow `#FBBC04`, green `#34A853`, plus the current `blue-500` / `rose-900` button colours, so components stop hard-coding hex values.
- [x] Site-wide `metadata` in `app/layout.tsx`: copy title, description, OG, icons and JSON-LD from [reference §7](reference/webflow-inventory.md#7-seo-and-analytics). Use `metadataBase: new URL('https://www.asudsc.com')`. *(Done: metadata in `app/layout.tsx`; the Organization JSON-LD is rendered on the home page from `lib/jsonld.ts`, member list built from `content/team.ts`.)*
- [x] Favicons: download `dsclogo_32x32.png` and `dsclogo_1_256x256.png` into `app/icon.png` / `app/apple-icon.png` (Next picks these up automatically).

---

## 4. Data layer (`content/`)

The heart of maintainability. **Every** piece of editable copy or data moves here. Components
receive it as props.

### Files
```
types/content.ts          ← all shared types (below)
content/
  site.ts                 ← site name, tagline, NAV_ITEMS, socials, Discord/SunDevilCentral URLs,
                            contact email, featured-event config, hero video paths
  events/
    index.ts              ← imports every semester file, sorts by start date (newest first), exports `events`
    2026-fall.ts          ← one file per semester (matches the comments already in events.tsx)
    2026-spring.ts
    2025-fall.ts  …  2022-spring.ts
  team.ts                 ← { year: 2026, members: TeamMember[], advisors: Advisor[] }
  alumni.ts               ← Alumnus[]
  recruiting.ts           ← { isOpen, deadline, applyUrl, intro, roles[] }
lib/
  events.ts               ← getAllEvents(), getEventBySlug(slug), getUpcomingEvents(now),
                            getPastEvents(now), getFeaturedEvent(now)
  dates.ts                ← formatEventDate("Feb 26th, 2026"), formatLong("February 26, 2026 6:30 PM")
  utils.ts                ← cn() (exists)
```

### Types (they mirror the Webflow CMS fields, see [reference §3](reference/webflow-inventory.md#3-cms-collections))
```ts
// types/content.ts
export type ClubEvent = {
  slug: string;               // Webflow slug, unchanged → URL /events/<slug>
  name: string;
  start: string;              // ISO, e.g. "2026-11-14T09:00:00-07:00"   (start-date-time)
  end?: string;               //                                          (end-date-time)
  location: string;
  shortDescription?: string;  // meta description + cards                 (short-description)
  description?: string[];     // paragraphs                               (description, rich text)
  poster: string;             // "/images/events/<slug>/poster.png"       (image)
  detailImage?: string;       //                                          (description-page-image)
  gallery?: string[];         //                                          (gallery)
  recordingUrl?: string;      // YouTube watch URL                        (recording)
  instagramPostUrl?: string;  //                                          (instagram-post-link)
  rsvpUrl?: string;           //                                          (rsvp-link)
  githubUrl?: string;         //                                          (github)
  slidesUrl?: string;         //                                          (slides)
  assetsUrl?: string;         //                                          (assets)
  attendance?: number;        //                                          (attendance)
  imageStyle?: 'tall' | 'wide';
  featured?: FeaturedEventConfig; // present → home banner while upcoming
};

export type FeaturedEventConfig = {
  kicker: string;             // "Google Developer Group on Campus Invites You To"
  headline: string;           // "DevFest × sunhacks ASU 2026"
  bannerImage: string;
  paragraphs: string[];
  timeLabel: string;          // "9:00 AM - 6:00 PM"
};

export type TeamMember = { name: string; role: string; imageSrc: string; imageAlt: string; href?: string };
export type Advisor     = { name: string; title: string; imageSrc: string; imageAlt: string };
export type Alumnus     = { name: string; href?: string; imageSrc?: string; roles: { title: string; years: string }[] };
export type SocialLink  = { label: string; href: string; iconSrc: string; iconAlt: string };
```

### Tasks
- [x] Create `types/content.ts` and the `content/` files with the shapes above. *(Done for `site.ts`, `home.ts` (home copy), `team.ts`, `events/`. `alumni.ts` and `recruiting.ts` come with workstreams 05 and 06.)*
- [x] Move existing data out of components (keep the UI untouched):
  - `defaultCoreTeamMembers` ([members.tsx](../app/home_components/Core_home/core_components/members.tsx)) → `content/team.ts`
  - `DEFAULT_ADVISORS` ([Club_advisor.tsx](../app/home_components/Club_advisor.tsx)) → `content/team.ts`
  - socials and URLs in [Involved.tsx](../app/home_components/Get_involved/Involved.tsx) → `content/site.ts`
  - About copy and cards in [AboutClubSection.tsx](../app/home_components/About_sec/AboutClubSection.tsx) → `content/site.ts` (or `content/home.ts`)
  - `EventItems` ([events.tsx](../app/home_components/Events_sec/events.tsx)) → derived from `content/events` (see [01-home.md](01-home.md))
- [ ] Fill `content/events/*` from the scrape script ([07 §1](07-launch.md#1-pull-everything-off-webflow)). 48 events, list in [reference §4](reference/webflow-inventory.md#4-all-48-events-slug--date--title--local-poster). *(Phase 1. Phase 0 seeded only the 17 coverflow events into `2026-spring.ts`, `2025-fall.ts`, `2025-spring.ts`, with times and rooms read from their live pages.)*
- [x] Write the `lib/events.ts` helpers. Use `now` as a parameter (testable). Pages call them with `new Date()` and `export const revalidate = 3600` so "upcoming" flips to "past" without a redeploy.

### How-to docs (put these in the repo README when done)
- **Add an event:** drop the poster in `public/images/events/<slug>/poster.png`, then add one object to `content/events/<semester>.ts`. Slugs are lowercase-kebab. If the club has run the event before, reuse the old slug with `-2`, `-3`, … (the existing convention, e.g. `internship-panel-2`). Never rename a published slug.
- **Feature an event on home:** add a `featured: {…}` block to that event. It disappears automatically after `end`.
- **New school year:** move outgoing officers from `content/team.ts` into `content/alumni.ts` with their role history, update `year`, and add new photos to `public/images/team/`.

---

## 5. Dependency cleanup and config

Currently installed but **not imported anywhere** (checked with grep):
`@ashishgogula/coverflow` (the code is already copied into `coverflow.tsx`), `@mui/material`,
`@emotion/react`, `@emotion/styled`, `@base-ui/react`, `class-variance-authority`,
`tailwind-variants`, `gsap`.

- [x] `npm uninstall` the ones you don't plan to use. Keep `motion`, `clsx`, `tailwind-merge`.
- [x] Change `"name": "nextjs"` in [package.json](../package.json) to `"asudsc"`.
- [x] `next.config.ts`: add `redirects()` ([07 §3](07-launch.md#3-redirects)). Add `images.remotePatterns` for `cdn.prod.website-files.com` **only** while migrating, and remove it at launch. *(Done: `/officer-hiring` and `/Events_page`. `/members` → `/core-team` waits for the `/core-team` page, 04.)*
- [x] Replace the boilerplate [README.md](../README.md) with project info and the how-tos above.

## Done when
- Home looks pixel-identical at 1440px and 375px.
- `app/` contains only routes. No component holds hard-coded data arrays.
- `npm run build` passes and the old `/Events_page` URL is gone.
