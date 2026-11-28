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
  (`scripts/` and `plan/` still mention it on purpose). Committed in `de2a677`.

## 2. SEO and analytics parity

Done in Phase 3 (2026-11-27). Brand decided by Hoang: **"Google Developer Group on Campus @ ASU"**, with the
old name kept for search.

| Item | Webflow value | Next.js (now) |
|---|---|---|
| Home title | Google Developer Student Clubs - Arizona State University | `site.name` = "Google Developer Group on Campus @ ASU" (`metadata.title.default` in `app/layout.tsx`) |
| Title template | page titles: "Events", "Members", "Alumni" | `%s \| GDG @ ASU` (event pages keep `ASU DSC Event: {name}`) |
| Description | "We are a community of software engineers looking to learn beyond the classroom…" | Same text, opening with "Google Developer Group on Campus @ ASU, formerly Google Developer Student Clubs - Arizona State University, is a community…" (`site.description`) |
| OG image | `6503ece6991bd0e388184bb2_thumbnail.jpg` | `app/opengraph-image.jpg` (moved from `public/images/og-thumbnail.jpg`) + `.alt.txt`. Twitter reuses it. Each page's og:title/description fall back to its own title/description; event pages keep their poster and `og:url` |
| Event pages | `ASU DSC Event: {name}`, short-description, poster | `generateMetadata` in `events/[slug]` (unchanged, plus `og:site_name`) |
| JSON-LD | `Organization` on home (…, member list) | `organizationJsonLd()` in `lib/jsonld.ts`: name = new brand, `alternateName` = old brand, **no `member` list** |
| Canonical | `www.asudsc.com` | `metadataBase` = `site.url` = `https://www.asudsc.com`; every page sets `alternates.canonical` (home: `/`) |
| Sitemap | Webflow default sitemap (now 404s at `/sitemap.xml`) | `app/sitemap.ts`: 5 static routes + all 48 event slugs (53 URLs), from `content/events/` |
| robots | default | `app/robots.ts`: allow all, points at the sitemap. Vercel previews send `X-Robots-Tag: noindex` themselves |
| Analytics | GA4 `G-9ZFTK1JP53` | `<GoogleAnalytics gaId={site.gaId} />` from `@next/third-parties/google` in the layout, **only when `VERCEL_ENV === 'production'`**, so local runs and preview deploys don't count as visits |
| Security headers | HSTS, `X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`, `nosniff` | Same three in `next.config.ts` `headers()`; Vercel adds HSTS. `X-Powered-By` is off |

- [x] All rows done and checked in the production build's HTML (titles, canonical, og:*, twitter:*, JSON-LD,
  GA tag with `VERCEL_ENV=production`).
- [ ] After the first production deploy: run the [Rich Results Test](https://search.google.com/test/rich-results)
  on `/` and one event page, and an OG preview (e.g. opengraph.xyz) on `/` and one event page. These need a public URL.
- Note: the OG image itself still shows the old "Google Developer Student Clubs" artwork. A new one only means
  replacing `app/opengraph-image.jpg` (1200×630) and its `.alt.txt`.

## 3. Redirects

Read from **Webflow → Site settings → Publishing → 301 redirects** on 2026-11-27 (read only, nothing changed there):
**18 rules**. Webflow cuts long targets off in that list, so the full targets were read from the live site's
`Location` headers. Ported and checked: each local redirect returns the same target as live, byte for byte,
and query strings are passed through (`/discord?utm_source=qr` → `https://discord.gg/Ys9XNVhMD8?utm_source=qr`).

Status codes (decided by Hoang): pages that moved for good are **permanent (308)**. Short links to outside sites
are **temporary (307)**, because browsers remember permanent redirects, so changing a link later wouldn't reach past
visitors. Webflow served all 18 as 301.

| From | To | Code | Where |
|---|---|---|---|
| `/members` | `/core-team` | 308 | `next.config.ts` (Webflow rule) |
| `/Events_page` | `/events` | 308 | `next.config.ts` (old dev URL, not on Webflow) |
| `/officer-hiring` | `recruiting.applyUrl` (today `https://forms.gle/WwdZLZ11ssMs8GTx7`) | 307 | `next.config.ts`, follows `content/recruiting.ts` |
| `/officer` | `recruiting.applyUrl` (same form) | 307 | `next.config.ts`, follows `content/recruiting.ts` |
| `/apply` | Google Form `1FAIpQLSejhL…/viewform` | 307 | `content/redirects.ts` |
| `/f1` | Notion: GDG x IISE ASU F1 Workshop | 307 | `content/redirects.ts` |
| `/wrapped` | Instagram post `DR3OqTFEZfL` | 307 | `content/redirects.ts` |
| `/gcheckin` | Google Form `1FAIpQLSdDZw…/viewform?usp=dialog` | 307 | `content/redirects.ts` |
| `/gsq` | Google Form `1FAIpQLSfbW4…/viewform?usp=sharing&ouid=…` | 307 | `content/redirects.ts` |
| `/agent` | Notion: Build Your Own AI Agent (Google Cloud + Vertex AI) | 307 | `content/redirects.ts` |
| `/q` | `https://forms.gle/GQi5btfY1ZzQ2XUi7` | 307 | `content/redirects.ts` |
| `/next-js` | `https://github.com/asudsc/next-js` | 307 | `content/redirects.ts` |
| `/resume` | `https://forms.gle/kUnQtMUPVKLuktaD7` | 307 | `content/redirects.ts` |
| `/source` | `https://github.com/asudsc/intro-to-android` | 307 | `content/redirects.ts` |
| `/df` | Google Sheet `11ulp85v…/edit#gid=0` | 307 | `content/redirects.ts` |
| `/discord` | `https://discord.gg/Ys9XNVhMD8` | 307 | `content/redirects.ts` |
| `/resume-tos` | Google Doc `15Uu7Xgs…/edit?usp=sharing` | 307 | `content/redirects.ts` |
| `/gemini` | `https://zapp.run/edit/zn1i06lbn1j0?theme=dark&lazy=false` | 307 | `content/redirects.ts` |
| `/starter` | same Zapp project, `&entry=lib/main.dart&file=lib/main.dart` | 307 | `content/redirects.ts` |

Full target URLs are in `content/redirects.ts`. To add a short link: one line there, live on the next deploy.

- [x] Every Webflow rule is ported and checked against live.
- Note: `/discord` (`discord.gg/Ys9XNVhMD8`) is a different invite from the site's Discord buttons
  (`discord.com/invite/E8rZATvPD8`). Both are copied as they are on Webflow.
- Event slugs are kept exactly as they are (decided, `-2` = repeat edition), so **no event redirects are needed**.

## 4. Deploy and cutover

### 4.1 Vercel project (Hoang, one time, about 10 minutes)
Signing in, connecting GitHub and accepting Vercel's terms are Hoang's to do.

1. Go to <https://vercel.com/new> and sign in with GitHub (the free Hobby plan is enough).
2. Under **Import Git Repository**, pick `torahoang/asudsc`. If it isn't listed, click **Adjust GitHub App
   Permissions** and give Vercel access to that repository.
3. On the configure screen:
   - **Framework Preset:** Next.js (detected automatically).
   - **Root Directory:** `./`. Leave Build, Output and Install commands on their defaults (`next build`, `npm install`).
   - **Environment Variables:** none. (`VERCEL_ENV`, which turns GA4 on for production only, is set by Vercel itself.)
   - Click **Deploy**. This first deploy builds `main`, which still holds only the initial commit, so expect an old
     or failed page. That's fine, no domain points at it.
4. **Settings → Git:** check that **Production Branch** is `main`. Every push to any other branch (e.g. `hoang`) and
   every pull request gets its own **preview URL** automatically; the PR shows the link.
5. Optional: **Settings → Deployment Protection**. By default previews ask for a Vercel login (fine for Hoang). To
   check a preview on a phone that isn't logged in, use **Share** on the deployment or turn protection off for previews.
6. Open the preview for branch `hoang` (Deployments tab, or the PR) and run the Vercel checks in 4.3 there.
   Watch the first build log: if `next/font/google` fails to fetch Inter (it happened once locally), redeploy.

### 4.2 Merge
- Pull request `hoang` → `main` on GitHub (`main` is an ancestor of `hoang`, so it merges cleanly). Merging
  makes the production deployment at `<project>.vercel.app`. GA4 loads there (production), not on previews.

### 4.3 Pre-cutover QA
Results of the local run on the production build (`next build && next start`, 2026-11-27):

- [x] Every route in [reference §1](reference/webflow-inventory.md#1-routes) returns 200 (`/`, `/events`, `/core-team`,
  `/alumni`, `/officer-recruiting-roles`, plus `/robots.txt`, `/sitemap.xml`, `/opengraph-image.jpg`, icons).
  All 48 `/events/<slug>` from the sitemap return 200. `/events/not-a-real-event` and `/nope` return 404 with the
  custom page.
- [x] All 19 redirects as in §3 (18 Webflow rules + `/Events_page`).
- [x] No requests to `website-files.com` (or any `webflow` host) on 8 pages × 2 widths; 0 hits in `app components content lib public`.
- [x] Desktop 1440 and mobile 375 (headless Chrome, full-page screenshots after the curtain): no horizontal
  overflow, no broken images, no console errors.
- [x] Lint 0 problems, build passes (60 routes incl. 48 event pages).
- Fixed during QA:
  - An unknown `/events/<slug>` threw React hydration error #418 in production. The prerendered 404's navbar
    disagreed with the browser's path about whether "Events" is active. `Navbar` now uses `useSelectedLayoutSegment()`.
  - Hero poster preloaded with high priority (it is the LCP element), and given as `poster` on the `<video>`.
  - Below-the-fold images on home no longer preload: the Get Involved illustration, the coverflow card and the advisor photo.
  - Team marquee photos load eagerly. Lazy photos in the moving track stayed blank as they slid in, and Hoang's
    card never loaded at all.
- Lighthouse 12 (local `next start`, simulated throttling):

  | Page | Form factor | Performance | Accessibility | Best practices | SEO |
  |---|---|---|---|---|---|
  | `/` | desktop | 96–97 | 96 | 100 | 100 |
  | `/events` | desktop | 98–99 | 96 | 100 | 100 |
  | `/events` | mobile | 92–93 | 94 | 100 | 100 |
  | `/` | mobile | **74–90** (varies run to run) | 96 | 100 | 100 |

  - [ ] **Home on mobile is below 90.** The real (unthrottled) LCP is 0.26 s. The simulated 3–4 s comes from main-thread
    work on a 4× slower CPU (motion animations: curtain, marquee, coverflow), not from the curtain hiding content
    or from images. Re-check with PageSpeed Insights on the Vercel preview (CDN, HTTP/2). Lowering it further means
    lighter home JS (e.g. CSS animations for the marquee), which is a separate performance task.
  - Accessibility is ≥ 94 everywhere. Remaining flags: Google-blue (#4285F4) buttons and links are below 4.5:1 contrast
    with white (brand colours, kept), and the `/events` mobile cards use `h3` right under the `h1`.
- [ ] On the Vercel preview: repeat the route and redirect checks above against the preview URL. Network tab shows
  nothing from `website-files.com`.
- [ ] On the Vercel preview: [PageSpeed Insights](https://pagespeed.web.dev/) on `/` and `/events`, mobile and desktop.
  **Re-check home on mobile** (local runs gave 74–90, target ≥ 90). If it stays below 90 there too, open the
  performance task above rather than blocking the launch on it.
- [ ] Real phone check: navbar menu, coverflow drag, marquee, event cards, an event page's gallery.
- [ ] After merge, on the production `*.vercel.app` URL: GA4 → Reports → **Realtime** shows your visit.

### 4.4 Cutover runbook (Hoang, alone)
DNS for `asudsc.com` is **Namecheap BasicDNS** (`dns1/dns2.registrar-servers.com`). Records today (read 2026-11-27):

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `@` | `198.202.211.1` (Webflow) | 5 min |
| CNAME | `www` | `cdn.webflow.com` (Webflow) | 5 min |
| TXT | `@` | `google-site-verification=lVXmLDLVND1vEXEJQowUI79oFid_8AcHAulmE4OaxAI` (Search Console) | 1 min |

No AAAA or MX records. **Write these down first:** they are the rollback.

**A day before**
- [ ] Namecheap → Domain List → `asudsc.com` → **Manage** → **Advanced DNS**. Check that the `A @` and `CNAME www` TTL is
  **5 min** (it is today, so nothing to lower). If it shows *Automatic* or longer, set 5 min now.
- [ ] Every box in 4.3 is ticked, the PR is merged, and the production deployment is **Ready** and checked.

**Switch**
1. [ ] Vercel → project → **Settings → Domains** → **Add** `www.asudsc.com`. Then **Add** `asudsc.com` and choose
   **Redirect to `www.asudsc.com`** (308). `www` stays canonical, as on Webflow. Both show *Invalid Configuration*
   and list the records to set.
2. [ ] Namecheap → **Advanced DNS**:
   - Edit `A` `@`: replace `198.202.211.1` with **the A value Vercel shows** (e.g. `76.76.21.21` or `216.198.79.1`;
     use exactly what Vercel shows). TTL 5 min.
   - Edit `CNAME` `www`: replace `cdn.webflow.com` with **the CNAME value Vercel shows** (e.g. `cname.vercel-dns.com.`
     or a project-specific `….vercel-dns-0xx.com.`). TTL 5 min.
   - **Keep** the `TXT @ google-site-verification` record. Don't add URL-redirect records.
   - Save each row (green check).
3. [ ] Back in Vercel → Domains, wait for both to show **Valid Configuration** and the certificate to be issued
   (usually a few minutes; **Refresh** speeds it up).

**Verify** (in a private window, and on a phone on mobile data)
- [ ] `https://www.asudsc.com` loads the new site. DevTools → Network → response headers show `server: Vercel`.
- [ ] `http://asudsc.com` and `https://asudsc.com` end up at `https://www.asudsc.com/`.
- [ ] Spot-check: `/events`, `/events/devfest-phoenix-x-sunhacks`, `/core-team`, `/alumni`,
  `/officer-recruiting-roles`, `/nope` (custom 404), `/discord` and `/officer-hiring` (redirects), `/sitemap.xml`.
- [ ] Network tab: nothing from `website-files.com`.
- [ ] GA4 → Realtime shows the visit (`G-9ZFTK1JP53`, same property as before).
- [ ] Google Search Console (property stays verified through the TXT record) → **Sitemaps** → submit
  `https://www.asudsc.com/sitemap.xml`. Then **URL Inspection** on `/` → *Request indexing*.

**Rollback** (if something is wrong): in Namecheap set `A @` back to `198.202.211.1` and `CNAME www` back to
`cdn.webflow.com`. With a 5-minute TTL most visitors are back on Webflow within minutes. Webflow is still published
and still has both domains, so nothing else is needed there.

**After ~2 weeks without problems**
- [ ] Webflow Designer → **Publish** menu → unpublish from `asudsc.com` and `www.asudsc.com`. Then Site settings →
  **Publishing → Production** → remove both custom domains. Keep the Webflow project (free plan) as an archive, or
  delete it once everyone agrees.
- [ ] Check the links in Instagram (bio), Discord (server links and pinned messages), SunDevilCentral (club profile
  website), Linktree, LinkedIn, YouTube, X and Facebook. Every Webflow URL still works (same paths, redirects
  ported), so this is only a check that nothing points at a `*.webflow.io` address.
- [ ] Tick the Phase 3 box in [README.md](README.md).

## Done when
- `asudsc.com` is served by Vercel, every old URL still works, GA4 receives traffic, and nothing loads from Webflow.
