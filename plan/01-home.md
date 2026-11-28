# 01: Home page (keep it, wire it up, small refinements)

**Keep the current design and section order.** Your coverflow and marquee are better than the
Webflow equivalents (static CTA, 4-per-slide slider). This file only lists fixes, data wiring and
the two Webflow features home is missing.

## Reference (live)
`https://www.asudsc.com/`, top to bottom:

1. Navbar
2. Hero video: "Google Developer Group / Arizona State University / Community of Software Engineers learning outside the classroom."
3. **Featured event banner** (`.workshop-announcement`): kicker, headline, image, countdown, paragraphs, 📍/📅/⏰ tags, RSVP button
4. Get Involved
5. About the Club + 3 cards
6. "Check out our events!" + **View Events** → `/events`
7. "Meet the Core Team of 2026": autoplay slider (6s, 4 per slide), each card links to LinkedIn
8. Club Advisors: Professor Ben Zhou
9. **View all members** → `/core-team`

Hidden on live (kept in Webflow for reuse): an "Officer recruitment is here!" banner and an old
"new event" popup. See [06-other-pages.md](06-other-pages.md).

## Current repo order ([app/page.tsx](../app/page.tsx))
Navbar → HeroHeader → GetInvolved → About → Coverflow → CoreTeam → ClubAdvisors

---

## Tasks

### A. Fixes (things that are broken today)
- [x] **Anchors.** Nav "About" points to `/#about-section`, but `AboutClubSection` has no id ([AboutClubSection.tsx:53](../app/home_components/About_sec/AboutClubSection.tsx:53)). Add `id="about-section"` and `scroll-mt-[79px]` so the fixed navbar doesn't cover the heading.
- [x] **Core Team nav item.** Points to `#core-team`, but nothing has that id ([navbar_main.tsx:18](../app/NavBar/navbar_main.tsx:18)). Live desktop nav uses `/core-team`. Recommended: nav → `/core-team` (the page), and add `id="core-team"` on the home section as well. *(Phase 0: `id="core-team"` added; the nav points at `/#core-team` until the `/core-team` page exists, then switch it in `content/site.ts`.)*
- [x] **Coverflow CTA.** Links to `/events` ([coverflow.tsx:305](../app/home_components/Events_sec/coverflow.tsx:305), [:335](../app/home_components/Events_sec/coverflow.tsx:335)), which 404s until the route is renamed in [00 §1](00-foundation.md#1-restructure-folders). Fixed by that step.
- [x] **Email icon.** In Get Involved it links to LinkedIn ([Involved.tsx:62](../app/home_components/Get_involved/Involved.tsx:62)). Use `mailto:<club email>` from `content/site.ts`, or drop the icon (live has `#`). *(Done: `mailto:developerstudentclubasu@gmail.com`, set as `contactEmail` in `content/site.ts`.)*
- [x] **External links.** `SocialLinks` and `ActionButton` use `next/link` for external URLs. Switch to `<a target="_blank" rel="noopener noreferrer">`.
- [x] **Hero video.** It is hotlinked from `cdn.prod.website-files.com` ([HeroHeader.tsx:8](../app/home_components/Video_Banner/HeroHeader.tsx:8)). Download the mp4, webm and poster into `public/video/` and read the paths from `content/site.ts`. **The banner breaks if this isn't done before Webflow shuts down.** *(Phase 1: `public/video/hero-bg.{mp4,webm}` + `hero-bg-poster.jpg`, paths in `site.heroVideo`.)*

### B. Data wiring (no visual change)
- [x] Coverflow items: replace the hard-coded `EventItems` ([events.tsx](../app/home_components/Events_sec/events.tsx)) with `getPastEvents().slice(0, 17)` mapped to `{ id: slug, image: poster, title: formatEventDate(start) }`. Make each card click through to `/events/<slug>` (the `onItemClick` prop already exists). *(Phase 0: data wired through `getPastEvents(new Date()).slice(0, 17)` + `formatEventDate`. Click-through to `/events/<slug>` is left for when 03 adds the detail pages. Phase 1: with all 48 events loaded, "newest 17 past" would now pull in the 10 events after Feb 2026, so `eventsCoverflow.slugs` in `content/home.ts` pins the same 17 events. **Decide here** whether to drop the pin (empty `slugs` → newest past events).) *(Phase 2: each item now has `href: /events/<slug>`. Clicking the centred card or pressing Enter opens it; the click that ends a drag is ignored.)*
  - [x] **Pin decision** (Hoang, 2026-11-27: "Auto newest 17"): `eventsCoverflow.slugs` in `content/home.ts` is now empty, so home shows the newest 17 past events (DevFest and the other fall 2026 events now appear). `slugs` stays as an optional override.
- [x] Core team marquee and advisors: read from `content/team.ts`. The section title becomes `` `Meet the Core Team of ${team.year}` ``.
- [x] **Roster update (decided: use the live roster):** replace the marquee data with the 11-person 2026 roster from [04-core-team.md](04-core-team.md) (same order, same titles as `/core-team`) and set the advisor to **Prof. Ben Zhou**. Drop Abhirup, Zeel, Harish, Han, Ivan, Amelia, Nathan and Prof. Adil Ahmad from `content/team.ts` (departed officers go to `content/alumni.ts`, see [05](05-alumni.md)). Photos: the repo already has 9 of the 11 members. Download **Jaineel, Gargi and Ben Zhou** (URLs in [reference §5](reference/webflow-inventory.md#5-assets-fonts-media)). Also compare the existing 9 against live and take the newer headshot where it differs. Delete the photos nobody uses any more (`Harish`, `Han`, `Ivan`, `Amelia`, `Nathan`, `Adil`) after the alumni decision. *(Phase 0: roster, titles and Prof. Ben Zhou are in `content/team.ts`; Jaineel, Gargi and Ben Zhou photos downloaded as `.jpg`. Not done: comparing the other 9 headshots against live, and deleting the retired photos.) *(Phase 2: the 9 repo headshots are the same photos as live (500px-wide copies, Calvin byte-identical), so none needed replacing.)*
  - [ ] **Deferred (Hoang, 2026-11-27: departed officers "Skip for now"):** delete `Harish`, `Han`, `Ivan`, `Amelia`, `Nathan`, `Adil` (and the unused `Abhirup.png`, `Zeel.jpeg`) from `public/images/team/` once the departed-officer question in [05](05-alumni.md) is settled. None of them is referenced by code; they are kept until then. Not part of Phase 2.
- [x] Add `href` to each `TeamMember` and wrap the marquee card in a link (live cards link to LinkedIn or a portfolio). Pausing the marquee on hover already makes this usable.

### C. Missing Webflow features
- [x] **Featured event banner** → `components/home/FeaturedEvent/` *(Done. `Countdown` lives in `components/ui/Countdown.tsx` (shared with /events) and uses `useSyncExternalStore`, so the server renders `--`. Tested with DevFest moved to a future date at 1440 and 375, then reverted.)*
  - `FeaturedEvent.tsx` (server): `getFeaturedEvent(now)` returns `null` → render nothing. **When nothing is featured, home looks exactly like it does today.**
  - `_parts/Countdown` (client, from `components/ui/Countdown.tsx`): Days / Hours / Minutes / Seconds boxes. Render `--` on the server, start `setInterval` in `useEffect` (avoids hydration mismatch), and stop at 0.
  - `_parts/EventTags`: 📍 Location · 📅 Date · ⏰ Time chips.
  - RSVP button → `event.rsvpUrl` (reuse `ActionButton`).
  - Place it between `HeroHeader` and `GetInvolvedSection`, the same position as on live.
  - Data for the DevFest example (already past on 2026-11-14, good for testing the "hidden" state): see [reference §2](reference/webflow-inventory.md#home-featured-event-banner).
- [x] **"View all members" button** below Club Advisors → `/core-team` (reuse `ActionButton`, secondary variant).

### D. Optional refinements (my suggestions, skip any you don't want)
- Hero text reveal and the loading curtain are **no longer optional**. Both are specified in [08-loading-overlay.md](08-loading-overlay.md) (decided: keep the loading animation).
- Skipped (optional): one `SectionHeading` component for the five slightly different centered `h2` styles (`text-3xl`/`text-4xl`, `neutral-900`/`slate-900`/`neutral-800`), so headings look consistent. *(Not done: it would change the home design, which stays as is.)*
- [x] Respect `prefers-reduced-motion` on the coverflow (the marquee and hover list already do). *(Done: cards jump instead of springing.)*
- [x] `Club_advisor.tsx` uses `h-35 w-35`. That works in Tailwind v4, but on mobile the circle is 140px while the team circles are 80px. Check that it looks intended. *(Checked: kept as is. The advisor is the only card in its row, so the bigger circle reads as intended; `PersonCard` size `lg` reproduces it, [04](04-core-team.md).)*

## Done when
- All nav items and anchors land correctly from every page.
- With no featured event, home is visually identical to today. With a future-dated featured event, the banner shows and counts down.
- No `cdn.prod.website-files.com` URL appears anywhere in the home components.
