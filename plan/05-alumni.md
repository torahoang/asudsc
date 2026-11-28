# 05: `/alumni`

## Reference (live `https://www.asudsc.com/alumni`)
Webflow page "Alumni" (`slug: alumni`). Static, no CMS. "Alumni" heading, then a grid of cards
(`.section-4` › `.grid`). Each card has a photo, a name linking out, and **one or more role lines
with year ranges**. Webflow has an "Alumni Loading" interaction (fade 1300ms, curtain 800ms), but its
element is missing, so it doesn't play on live. Mount `PageLoadOverlay` with the `alumni` preset ([08](08-loading-overlay.md)).

All 8 have photos on Webflow (URLs in [reference §5](reference/webflow-inventory.md#5-assets-fonts-media)), but the photo links are
inconsistent: Mudit's and Abhirup's photos link to `#`, and Abraham's, Ajay's and Zeel's photos aren't
links at all. Make the whole card one link.

| Name | Link | Roles |
|---|---|---|
| Ananay Arora | ananayarora.com | Founder, President (2019 - 2022) · Vice President (2020) |
| Andrew Hill | andrewhill.me | Founder, Vice President (2019 - 2022) · President (2020) |
| Abraham Trinh | linkedin.com/in/abraham-trinh | Vice President (2021 - 2022) |
| Pavel Ryabov | linkedin.com/in/pavelryabov | Vice President of Engineering (2023 - 2024) · President (2024 - 2025) · Student Advisor (2025) |
| Mudit Arora | linkedin.com/in/aroramudit | Vice President (2023 - 2024) |
| Abhirup Vijay Gunakar | linkedin.com/in/abhirupvg | Vice President (2023 - 2025) · President (2025 - 2026) |
| Ajay Yadav | linkedin.com/in/ajay3568yadav | Graphics Officer (2022 - 2024) · Graphic Design Lead (2024 - 2025) |
| Zeel Shah | linkedin.com/in/shah-zeel | Technical Officer (2023 - 2024) · Vice President (2024 - 2026) · Senior Vice President (2026 - 2026) |

Note: the repo already has photos for Abhirup (`/images/team/Abhirup.png`) and Zeel
(`/images/team/Zeel.jpeg`). Pick whichever version the team prefers.

## Current repo state
The nav links to `/alumni` ([navbar_main.tsx:20](../app/NavBar/navbar_main.tsx:20)), but the page doesn't exist (404).

## Target files
```
app/alumni/page.tsx          ← metadata { title: 'Alumni' }
components/alumni/
  AlumniGrid.tsx
  AlumniCard.tsx             ← PersonCard + a list of role lines
components/ui/Avatar.tsx     ← photo, or initials on a Google-colour background if a future alumnus has no photo
content/alumni.ts            ← Alumnus[] (type in 00-foundation.md §4)
```

## Tasks
- [x] Create `content/alumni.ts` from the table above. Download the 8 Webflow photos into `public/images/alumni/`. *(Photos came in with Phase 1. Cleaned two Webflow typos: Mudit "2023 -2024" → "2023 - 2024", Zeel "2026 - 2026" → "2026". Used the Webflow photos for Abhirup and Zeel; the older `team/Abhirup.png` and `team/Zeel.jpeg` are no longer used.)*
- [x] Build `Avatar` with an initials fallback, so a missing photo later looks intentional, not broken. *(`PersonCard` uses it everywhere, so a missing photo works on /core-team too. Checked by removing one photo temporarily.)*
- [x] Build `AlumniCard` (name links out, roles as a small vertical list, years in muted text) and `AlumniGrid`.
- [x] Sort: founders first, then by most recent end year (or keep the manual array order, which is simpler). *(Kept the manual order, founders first as on Webflow.)*
- [ ] **Deferred** (Hoang, 2026-11-27: "Skip for now"): also add officers who left the 2026 roster (Harish, Han, Ivan, Amelia, Nathan…) **after confirming** their titles and years with the team. Not added; their old photos stay in `public/images/team/` until this is decided. Not part of Phase 2.

*(Phase 2 notes: `/alumni` mounts the `alumni` loading curtain; 2 columns on phones, 3 from `md`, last row centred; every card is one link, no `#` links.)*

## Done when
- `/alumni` renders all alumni, each card is a single link that opens in a new tab, and there are no `#` links.
- Handing over to a new school year needs edits only in `content/team.ts` and `content/alumni.ts`.
