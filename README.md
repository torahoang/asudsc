# asudsc.com

The website of **Google Developer Group on Campus @ Arizona State University**, built with
Next.js 16 (App Router) and Tailwind CSS v4. It replaces the old Webflow site and serves the
same URLs.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Project layout

```
app/          routes only: thin pages that compose components (plus icon.png / apple-icon.png)
components/   UI grouped by feature: layout/, ui/ (shared pieces), home/, events/
              each feature is Section.tsx plus a _parts/ folder of small pieces
content/      everything you edit without touching JSX: site links, home copy, team, events
lib/          data helpers (events.ts, dates.ts), fonts, JSON-LD, cn()
types/        shared TypeScript types (content.ts mirrors the old Webflow CMS fields)
assets/fonts/ self-hosted Product Sans, loaded through next/font
public/       images and other static files
```

Conventions: pages and sections are Server Components, and only interactive leaves use
`'use client'`. Sections take their data as props, and the page passes it in from `content/`.
External links go through `components/ui/ExternalLink.tsx` (new tab, `rel="noopener noreferrer"`).
Event times are ISO strings with the Arizona offset (`-07:00`) and are formatted in `lib/dates.ts`.

## How to…

**Add an event.** Put the poster in `public/images/events/<slug>/poster.png` (gallery photos in
`…/<slug>/gallery/01.jpg`, `02.jpg`, …), then add one object to the semester file in
`content/events/` (e.g. `2026-spring.ts`; for a new semester, create the file and import it in
`content/events/index.ts`). Slugs are lowercase-kebab and become the URL `/events/<slug>`. If the
club has run the event before, reuse the old slug with `-2`, `-3`, … Never rename a published slug.
The home coverflow shows the events listed in `eventsCoverflow.slugs` in `content/home.ts`.

**Feature an event on the home page.** Add a `featured: { … }` block to that event. It disappears
automatically once the event has ended.

**Start a new school year.** Move outgoing officers from `content/team.ts` into
`content/alumni.ts` (added with the `/alumni` page) with their role history, update `year`, and
add new photos to `public/images/team/`.

**Change links, socials or the nav.** Edit `content/site.ts`. Home page copy lives in
`content/home.ts`.

## Migration status

The Webflow → Next.js plan lives in `plan/` (start with `plan/README.md`).
