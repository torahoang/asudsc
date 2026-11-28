# 07: Data pull, SEO, redirects, deploy and cutover

## 1. Pull everything off Webflow

Webflow's CDN (`cdn.prod.website-files.com`) stops serving our files once the site is
deleted or unpublished. **Download everything before cutover.**

### Done in Phase 1 (2026-11-27): `scripts/scrape-webflow.mjs`
The site is on Webflow's **free plan** (`allowExport: false`, so no code export). The public pages
contain every field we need, so scraping is the reliable path. The script is plain Node (built-in
`fetch` + regexes, no new dependency), at most 3 requests at a time, with a generic User-Agent.

```bash
node scripts/scrape-webflow.mjs                 # fetch, download missing files, write content/events/*.ts, print report
node scripts/scrape-webflow.mjs --dry-run       # report only, write nothing
node scripts/scrape-webflow.mjs --skip-content  # download files, leave content/events/ alone
node scripts/scrape-webflow.mjs --cache-dir <d> # reuse saved HTML (and save new pages there)
```

It is re-runnable: any file that already exists locally is skipped. **After the migration
`content/events/*.ts` is edited by hand**, so re-running with content writing on overwrites those
edits (commit first, review the diff). Corrections to Webflow's data live in the script's `FIXES`
table, and the home banner data in `FEATURED`, so a re-run reproduces them.

What it reads (the selectors as they really are on the published site):
1. `/events`: each `a.event-card[href]` → slug, plus its `img[src]` → **poster** (the CMS `image` field;
   `og:image` on the detail page is the fallback). The desktop list's `[image-style]` attribute →
   `imageStyle` (6 `tall`, 4 `wide`, 38 unset).
2. Each `/events/<slug>`:
   - `h1.heading-16` → `name`
   - `.text-block-11.header` → `start` ("April 1, 2022 5:00 PM", written as `-07:00`)
   - the plain `.text-block-11` → `location`
   - `.text-block-11.attendance` → `attendance` as written, e.g. `"100+"` (a **string**: Webflow's text is
     "100+ students attended this session", and the `+` matters). Skipped when it has `w-dyn-bind-empty`.
   - `img.image-4` is **not** the poster: it is the `description-page-image` field → `detailImage`.
     9 events have one; 6 of those are byte-identical re-uploads of the poster (dropped) or of a gallery
     photo (`detailImage` points at that gallery file). 3 are saved as `detail.png`.
   - Gallery: `.collection-item-8` divs with a CSS **`background-image`** (not `img`). File names can
     contain `)`, so the URL is read from inside the quotes.
   - "Video Recording" / "Instagram Post" link `href` → `recordingUrl` / `instagramPostUrl` (skip `#`)
   - `<meta name="description">` → `shortDescription` (most are empty)
3. Files go to `public/images/events/<slug>/poster.<ext>`, `detail.<ext>`, `banner.<ext>` and
   `…/gallery/NN.<ext>`. URLs ending in `-p-500` / `-p-800` / … are rewritten to the original file.
4. `content/events/<year>-<spring|fall>.ts` (Jan–May = spring, Aug–Dec = fall), newest first, and
   `content/events/index.ts`.
5. Report: events missing a poster, location or date, attendance text without a number, and the corrections applied.

**Result:** 48 events in 10 semester files (2022 spring → 2026 fall). No event is missing a poster,
location or date. 22 events have a gallery (94 photos), 27 a recording, 14 an Instagram post,
17 an attendance count, 13 a short description, 7 a detail image.

**Corrections (in `FIXES`, each with a comment in the content file):** "Introduction to Serverless Web
Applications" (slug keeps `apllications`); `pro-web-scraping-powered-by-go` location `WLSN 103`
(Webflow: `WSLN 103`); `cracking-ml-interviews-2` location `TBA` (Webflow's field held the date);
`intro-to-containers` attendance dropped (the field held a stale note about re-recording the
workshop); `info-session-fall-2026` gets the real date **2026-09-21 6:30 PM** (Webflow said 2025-09-21;
confirmed by Hoang 2026-11-27, so a re-run files it under `2026-fall.ts`). DevFest gets `end` 6:00 PM and
`rsvpUrl` from the home banner.

**Not recovered:** fields the template never shows (`description`, `github`, `slides`, `assets`,
`end` except DevFest, `rsvp-link` except DevFest). If they matter, check whether the Webflow Designer
offers a CMS → Events → *Export* (CSV) on our plan.

**Posters reused:** the 38 posters in the old `public/images/Events/` were moved with `git mv` to
`public/images/events/<slug>/poster.png` (mapping in [reference §4](reference/webflow-inventory.md#4-all-48-events-slug--date--title--local-poster)),
and the old folder is gone. The 10 newer events' posters were downloaded.
Note for Windows: `Events` and `events` are the same folder there, so after the moves the folder was
renamed on disk (`Events` → temp name → `events`) to match git's lowercase paths.

### Other assets
From [reference §5](reference/webflow-inventory.md#5-assets-fonts-media), the script also downloads
(`SITE_ASSETS`): the hero video → `public/video/hero-bg.{mp4,webm}` + `hero-bg-poster.jpg`
(`content/site.ts` points at them), the 8 alumni photos → `public/images/alumni/<name>.<ext>`, and the
DevFest banner → `public/images/events/devfest-phoenix-x-sunhacks/banner.png`. Phase 0 had already
brought in the favicons (`app/icon.png`, `app/apple-icon.png`), the OG thumbnail, the logo (SVG), the
arrow, the Product Sans woff2 files and the Jaineel, Gargi and Prof. Ben Zhou photos. The other Product
Sans weights and the Geist `.otf` aren't used, so they were skipped.
`next.config.ts` no longer allows `cdn.prod.website-files.com` as an image host.

**Size:** about 88 MB was added to `public/` (galleries 59.3 MB, 10 downloaded posters 14.2 MB,
hero video 9.4 MB, 3 detail images 3.3 MB, alumni 1.6 MB, banner 0.4 MB).
**Decided (2026-11-27, Hoang): keep the originals, no resize.** `next/image` serves them resized and
optimized, so page weight isn't affected. (A max-1600px `sharp` resize would have taken the event + alumni
images from 93.7 MB to about 45 MB. Don't re-propose it.)

- [x] Script written and run. Grep `app components content lib public` for `website-files.com`: **0 hits**
  (`scripts/` and `plan/` still mention it on purpose). *Not committed yet.*

## 2. SEO and analytics parity

| Item | Webflow value | Next.js |
|---|---|---|
| Home title | Google Developer Student Clubs - Arizona State University | `metadata.title.default` (consider updating to "Google Developer Group on Campus @ ASU", and keep the old name in the description for search) |
| Title template | page titles: "Events", "Members", "Alumni" | `title.template: '%s · GDG @ ASU'` |
| Description | "We are a community of software engineers looking to learn beyond the classroom…" | `metadata.description` |
| OG image | `6503ece6991bd0e388184bb2_thumbnail.jpg` | `app/opengraph-image.jpg` |
| Event pages | `ASU DSC Event: {name}`, short-description, poster | `generateMetadata` in `events/[slug]` |
| JSON-LD | `Organization` on home (name, alternateName, logo, sameAs Discord + SunDevilCentral, memberOf ASU, member list) | `<script type="application/ld+json">` in `app/page.tsx`. **Drop the stale `member` list** |
| Sitemap | Webflow default sitemap (now 404s at `/sitemap.xml`) | `app/sitemap.ts`: static routes + all event slugs |
| robots | default | `app/robots.ts` |
| Analytics | GA4 `G-9ZFTK1JP53` | `@next/third-parties/google` `<GoogleAnalytics gaId="G-9ZFTK1JP53" />` in layout. Same property, so history continues |

- [ ] All rows done. Validate with the Rich Results Test and an OG preview such as opengraph.xyz.

## 3. Redirects

In `next.config.ts` → `async redirects()`:

| From | To | Why |
|---|---|---|
| `/officer-hiring` | `https://forms.gle/WwdZLZ11ssMs8GTx7` | existing Webflow 301 |
| `/Events_page` | `/events` | in case anyone shared the dev URL |
| `/members` | `/core-team` | Webflow SEO title was "Members" (cheap safety net) |

- [ ] **Open Webflow → Site settings → Publishing → 301 Redirects** and copy every rule listed there.
  We found only `/officer-hiring` by probing, so the full list must come from the dashboard.
- Event slugs are kept exactly as they are (decided, `-2` = repeat edition), so **no event redirects are needed**.

## 4. Deploy and cutover

1. **Vercel project** from this repo: production branch `main`, preview deploys per PR (to review each workstream).
2. Merge `hoang` → `main` through a PR once Phases 0–2 are done.
3. **Pre-cutover QA on the Vercel preview URL:**
   - [ ] Every route in [reference §1](reference/webflow-inventory.md#1-routes) returns 200. All 48 `/events/<slug>` work.
   - [ ] Lighthouse ≥ 90 for performance, accessibility and SEO on home and `/events`.
   - [ ] Real phone check: navbar, coverflow drag, marquee, event cards.
   - [ ] No requests to `website-files.com` in the Network tab.
4. **DNS (Hoang owns the domain):** until every box in step 3 is ticked, **leave `asudsc.com` pointed at Webflow** and test only on the `*.vercel.app` URL. At cutover, Hoang adds `asudsc.com` and `www.asudsc.com` in Vercel → Project → Domains, then updates the `A`/`CNAME` records at the registrar to the values Vercel shows. Keep `www` as canonical (Webflow used `www.asudsc.com`) and redirect the apex to it. Lower the DNS TTL a day before, so the switch (or a rollback) spreads quickly.
5. **Keep Webflow published for ~2 weeks** after DNS moves, as a rollback. Then unpublish. Keep the Webflow project itself (free plan) as an archive, or delete it once everyone agrees.
6. Update the links in Instagram, Discord, SunDevilCentral and Linktree if any of them point to old paths.

## Done when
- `asudsc.com` is served by Vercel, every old URL still works, GA4 receives traffic, and nothing loads from Webflow.
