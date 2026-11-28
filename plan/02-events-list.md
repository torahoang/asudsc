# 02: `/events` (events list)

## Reference (live `https://www.asudsc.com/events`)
Webflow page "Events" (`slug: events`), with 3 CMS lists bound to the **Events** collection
(48 items, newest first):

| Breakpoint | What shows | Webflow classes |
|---|---|---|
| ≥ 768px | **Hover list**: rows of `date` (e.g. "Nov 14th, 2026") · `event name` · 40px arrow icon, with a divider line. On hover, the poster fades in, rotated 2°, and follows the mouse (IX2: *Hover-In / Hover-Out / Mouse Animation*). The whole row links to `/events/<slug>`. | `.event-grid` › `.collection-list-wrapper-2` › `.imagegrid` › `.exhibits-block` (`.date`, `.event-name`, `.arrow`, `.hoverbg`) |
| < 768px | **Card grid**: 20px-radius cards, 300px tall (82vw × 60vw under 480px), poster as background, dark overlay `rgba(0,0,0,.3)` with centered title and long date ("November 14, 2026"). Links to `/events/<slug>`. | `.collection-list-wrapper` › `.event-card` (`.dark-overlay`, `.event-title`, `.text-block-10`, `.event-hero-image`) |
| all | Page heading **"Our Events"** with a slide-up reveal (IX2: *Heading-Load*) | `.div-block-15` › `.heading-22` |

Hidden on live, but worth bringing back as data-driven blocks:
- "**Upcoming Events**" heading + "Stay tuned on our Instagram and Discord for more info on upcoming events!"
- An upcoming-event card with date/time/location, a text countdown, and buttons: **Add to Calendar**, **RSVP for this event**, **Navigate to Venue**, **Download assets for this event**.
- "**Past Events**" heading.

Loading overlay: Webflow has an "Event Loading Page" interaction (fade 800ms, curtain 1500ms), but
its element was deleted, so it doesn't play on live. We're keeping loading animations, so mount
`PageLoadOverlay` with the `events` preset on this page ([08](08-loading-overlay.md)).

## Current repo state
- Route is `/Events_page` ([app/Events_page/page.tsx](../app/Events_page/page.tsx)). It must become `/events`.
- [Events_components/event.tsx](../app/Events_components/event.tsx) already implements the desktop hover list with the floating, arcing poster. 👍 But:
  - It uses 3 **placeholder** events with posters at `/events/*.png` that don't exist ([event.tsx:89](../app/Events_components/event.tsx:89)).
  - Rows are **not links**.
  - On mobile it only hides the arrow. There is no card grid.
  - It is one 410-line file holding data, motion maths and row UI.

## Target files
```
app/events/page.tsx                      ← server: reads lib/events, renders sections
components/events/
  EventsHeader.tsx                       ← "Our Events" with RevealText
  UpcomingEvents/
    UpcomingEvents.tsx                   ← renders only if getUpcomingEvents(now).length
    _parts/UpcomingEventCard.tsx         ← poster, date/time/location, Countdown, action buttons
    _parts/EventActions.tsx              ← Add to Calendar (built from data), RSVP, Directions, Assets
  EventHoverList/                        ← from Events_components/event.tsx (hidden md:block)
    EventHoverList.tsx                   ← client: pointer tracking + floating poster
    _parts/EventRow.tsx                  ← now a <Link href={`/events/${slug}`}>
    _parts/FloatingPoster.tsx
    _parts/useFloatingPoster.ts          ← the rAF / arc / rotation logic extracted as a hook
  EventCardGrid/                         ← new (md:hidden)
    EventCardGrid.tsx
    _parts/EventCard.tsx
```

## Tasks
- [x] Move and rename the route to `app/events/page.tsx` (part of [00 §1](00-foundation.md#1-restructure-folders)).
- [x] Split `event.tsx` as shown above. Keep the existing motion behaviour (clamped rotation ±6°, 30px arc, locked Y, reduced-motion support) unchanged. *(Done: `EventHoverList` + `_parts/{EventRow,FloatingPoster,useFloatingPoster}`. The hook reads the active row from a ref, so the poster is placed on the first frame instead of after the next mouse move.)*
- [x] Feed real data: `EventHoverList events={getPastEvents(now)}`. Drop the `arrowSrc`/`arrowAlt` per-item fields (one arrow icon for all rows). Use the existing `/images/arrow_right.png`.
- [x] Make each `EventRow` a `next/link` to `/events/<slug>`. Keep keyboard focus styles. On focus, show the poster too (accessibility).
- [x] Build `EventCardGrid` for `< md`, matching the mobile Webflow look described above. Use `next/image` with `fill` + `object-cover` and `sizes="82vw"`. *(Card is 307.7 × 225.1px at 375px, the same as live.)*
- [x] Show `UpcomingEvents` only when there are future events. Otherwise show the "Stay tuned…" line with Instagram and Discord links from `content/site.ts`.
- [x] **Add to Calendar:** build a Google Calendar template URL from the event data (`https://calendar.google.com/calendar/render?action=TEMPLATE&text=…&dates=…&location=…`). This replaces Webflow's hand-pasted link.
- [x] **Navigate to Venue:** `https://www.google.com/maps/search/?api=1&query=<location> ASU Tempe`. *(Both in `lib/eventLinks.ts`; the buttons are `components/events/EventActions.tsx`, shared with the event page. Directions hide for "TBA"/"Online".)*
- Skipped (optional): a semester or year filter (chips: "All · 2026 · 2025 …"). Webflow doesn't have this, but it's cheap with 48+ items. *(Not done: kept parity with the Webflow list.)*
- [x] Page metadata: `export const metadata = { title: 'Events', description: … }`.
- [x] `export const revalidate = 3600` so upcoming and past split correctly over time.

*(Phase 2 notes: copy is in `content/events-page.ts`. "Our Events" is the page `h1` (`EventsHeader`, `RevealText` 500ms). "Past Events" only shows above the list when something is upcoming. Tested with DevFest moved to a future date: the Upcoming card, countdown, RSVP, Add to Calendar (`20261214T160000Z/20261215T010000Z`) and directions all worked, then reverted.)*

## Done when
- `/events` lists all 48 events. Desktop hover shows the right poster. Mobile shows cards.
- Every row and card goes to a working `/events/<slug>`.
- With a future-dated test event, the Upcoming section appears with a working countdown and buttons.
