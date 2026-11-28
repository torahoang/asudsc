# 03: `/events/[slug]` (event detail)

## Reference (live)
Webflow page "Events Template" (`detail_events`), a CMS template, one page per Events item.
Good examples to compare against:

| Example | Has |
|---|---|
| `/events/intro-to-node-js` | poster, date, location, **attendance** ("45 people attended this event."), **Instagram embed**, no video |
| `/events/introduction-to-firebase-2` | poster, date, location, **YouTube recording** |
| `/events/swaroop-mishra-microsoft-ai-ex-google-deepmind-guest-speaker-session-fireside-chat` | long title, YouTube |
| `/events/devfest-phoenix-x-sunhacks` | newest, empty gallery ("No photos found."), no video |

Layout on live, top to bottom:
1. `h1` event name (`.heading-16`)
2. Poster image (`.image-4`)
3. **Gallery** heading + lightbox grid of `gallery` images (`.collection-list-wrapper-5`), or "No photos found."
4. **Location** heading → "November 14, 2026 9:00 AM" (start date-time) → location → attendance line (hidden if empty)
5. **Instagram Post** → `<iframe src="https://www.instagram.com/p/<id>/embed">` (hidden if empty)
6. **Video Recording** → YouTube embed (Webflow wraps it in Embedly) + **Watch Recording** button (hidden if empty)

SEO on the template:
- `<title>` = `ASU DSC Event: {name}`
- meta description = `short-description`
- `og:image` = poster

CMS fields that exist but the live template **doesn't show**: `description` (rich text), `rsvp-link`,
`github`, `slides`, `assets`, `end-date-time`, `description-page-image`, `image-style`. The new
page should show them when present. See the full schema in [reference §3](reference/webflow-inventory.md#3-cms-collections).

## Current repo state
Nothing exists for this route.

## Target files
```
app/events/[slug]/page.tsx
  - generateStaticParams()  → getAllEvents().map(e => ({ slug: e.slug }))
  - generateMetadata()      → title `ASU DSC Event: ${name}`, description, openGraph.images [poster]
  - export const dynamicParams = false   (unknown slug → not-found)
components/events/detail/
  EventHero.tsx          ← name, date/time range, location, status pill (Upcoming / Past)
  EventPoster.tsx
  EventDescription.tsx   ← description[] paragraphs (hidden if empty)
  EventActions.tsx       ← shared with UpcomingEventCard: RSVP (upcoming only), Add to Calendar (upcoming only),
                           Directions, GitHub, Slides, Assets: each hidden when the URL is missing
  EventGallery/          ← client: grid + lightbox (keyboard: Esc / ← / →), empty state "No photos found."
  YouTubeEmbed.tsx       ← converts watch URL → https://www.youtube-nocookie.com/embed/<id>, lazy iframe, 16:9
  InstagramEmbed.tsx     ← https://www.instagram.com/p/<id>/embed iframe
  AttendanceNote.tsx     ← "{n} people attended this event."
  BackToEvents.tsx       ← ← All events
```

## Tasks
- [x] Route plus static generation plus metadata, as above. Add JSON-LD `Event` schema (`name`, `startDate`, `endDate`, `location`, `image`, `organizer`) for Google rich results. *(Done: `eventJsonLd()` in `lib/jsonld.ts`. Title uses `title.absolute` so it is exactly `ASU DSC Event: {name}` like Webflow; the description falls back to date + location when `shortDescription` is empty. `revalidate = 3600` flips Upcoming/Past.)*
- [x] Build each detail component. **Every optional block hides itself when its field is empty**, matching Webflow's conditional visibility. *(Gallery included: an empty gallery hides the whole block instead of showing "No photos found.". `detailImage` shows as a wide photo above the gallery unless it is already one of the gallery photos.)*
- [x] Layout: two columns on desktop (poster left, info + actions right), stacked on mobile. Gallery and media go full width below.
- [x] YouTube: drop Embedly and parse the video id from `recordingUrl` (`watch?v=`, `youtu.be/`, `/live/`). *(`lib/media.ts`; Instagram links with a profile prefix like `/asu.dsc/p/<id>/` are handled too.)*
- [x] Gallery images: download them into `public/images/events/<slug>/gallery/NN.jpg` (scrape script, [07 §1](07-launch.md#1-pull-everything-off-webflow)).
- [x] Previous / next event links at the bottom (nice to have). *(`EventNav`.)*
- [x] Use the **exact Webflow slugs** (decided), including the odd ones: `-2` suffixes mark a repeat of an earlier event and stay, and so do triple hyphens like `web-development---frontend-basics`. They are listed in [reference §4](reference/webflow-inventory.md#4-all-48-events-slug--date--title--local-poster).

*(Phase 2 check: build lists `/events/[slug]` with 48 paths. Compared the four examples with live at 1440 and 375. Live's gallery collapses to 0×0 and its Instagram block is only a link, so the new pages show more than live. An unknown slug returns 404.)*

## Done when
- All 48 slugs build statically. `npm run build` output lists 48 `/events/[slug]` pages.
- Spot-check the four example URLs above against live: same info, nothing missing, empty blocks hidden.
- An unknown slug shows the custom 404.
