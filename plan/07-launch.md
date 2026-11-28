# 07: Data pull, SEO, redirects, deploy and cutover

## 1. Pull everything off Webflow

Webflow's CDN (`cdn.prod.website-files.com`) stops serving our files once the site is
deleted or unpublished. **Download everything before cutover.**

### Recommended: a one-off scrape script, `scripts/scrape-webflow.mjs`
The site is on Webflow's **free plan** (`allowExport: false`, so no code export). The public pages
contain every field we need, so scraping is the reliable path. Plain Node 20+ with `fetch` works; add
`cheerio` as a devDependency, or use regexes.

1. GET `https://www.asudsc.com/events` and collect each `.collection-list-wrapper a.event-card[href]` (48 slugs; names and dates are in the card).
2. For each `/events/<slug>`:
   - `h1.heading-16` → `name`
   - `.text-block-11.header` → start date-time ("February 18, 2022 5:00 PM", treat as `-07:00`)
   - next `.text-block-11` → `location`
   - `.attendance` → number (skip if it has `w-dyn-bind-empty`)
   - `img.image-4[src]` → poster
   - `.collection-list-wrapper-5 img` → gallery
   - "Video Recording" link `href` → `recordingUrl` (skip `#`)
   - "Instagram Post" link `href` → `instagramPostUrl` (skip `#`)
   - `<meta name="description">` → `shortDescription`
3. Download the poster into `public/images/events/<slug>/poster.<ext>` and gallery images into `…/gallery/NN.<ext>`. Request the original file, not the `-p-500` / `-p-800` responsive variants.
4. Write `content/events/<semester>.ts` files (Jan–May = spring, Aug–Dec = fall), sorted newest first.
5. Print a report listing events missing a poster, location or date.

**Alternative:** in the Webflow Designer, open CMS → Events and check whether *Export* (CSV) is
offered on our plan. If it is, the CSV also includes fields the template hides (description, RSVP,
GitHub, slides, assets, end date). It's worth checking even if you scrape, to recover those fields.

**Reuse what's there:** 38 posters are already in `public/images/Events/` with readable names
(e.g. `intro-to-git.png`). Map them to slugs ([reference §4](reference/webflow-inventory.md#4-all-48-events-slug--date--title--local-poster))
and move them into the per-slug folders. Ten newer events (DevFest, Camera Code Action, GEAR, Intro
to Figma 2026, Hacking the Supply Chain, AI Agents Workshop, Family Feud, Intro to Framer, the F1
workshop, Info Session Fall 2026) have **no local poster yet**.

### Other assets to download
See [reference §5](reference/webflow-inventory.md#5-assets-fonts-media): the hero video (mp4, webm, poster jpg), the favicons, the OG
thumbnail, the featured-event banner image, the new team photos, the advisor photo, the 8 alumni
photos, the `next.png` arrow and the Product Sans `.woff` files (if you self-host the font).

- [ ] Script written and run. Its output is committed. Grep the repo for `website-files.com` and get **0 hits**.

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
