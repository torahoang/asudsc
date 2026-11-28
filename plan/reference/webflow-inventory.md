# Reference: Webflow inventory

Raw facts gathered on **2026-11-27** from the live site (`https://www.asudsc.com`) and the Webflow
Designer (`https://asu-dsc.design.webflow.com`, site id `61ef5947f465385ddf91bef0`, **free plan**,
CMS database `621056542c640bc09bdd271f`). The workstream files link here. Treat this file as
read-only facts, and put decisions in the workstream files.

---

## 1. Routes

| Webflow page (Designer name) | Live URL | Kind | Next.js route | Workstream |
|---|---|---|---|---|
| Home | `/` | static | `app/page.tsx` ✅ exists | [01](../01-home.md) |
| Events | `/events` | static + 3 CMS lists | `app/events/page.tsx` (today `/Events_page`) | [02](../02-events-list.md) |
| Events Template | `/events/<slug>` ×48 | CMS template | `app/events/[slug]/page.tsx` | [03](../03-event-detail.md) |
| Core Team (SEO title "Members") | `/core-team` | static | `app/core-team/page.tsx` | [04](../04-core-team.md) |
| Alumni | `/alumni` | static | `app/alumni/page.tsx` | [05](../05-alumni.md) |
| GDSC Officer Recruiting – Open Roles | `/officer-recruiting-roles` | static | `app/officer-recruiting-roles/page.tsx` | [06](../06-other-pages.md) |
| 404 | any unknown | static | `app/not-found.tsx` | [06](../06-other-pages.md) |
| Password | `/401` | Webflow system | skip | none |
| Members Template | (unused) | CMS template | skip | none |
| *(redirects)* | 18 rules in Site settings → Publishing → 301 redirects (read 2026-11-27): `/members` → `/core-team`, `/officer` and `/officer-hiring` → `https://forms.gle/WwdZLZ11ssMs8GTx7`, and 15 short links (`/discord`, `/apply`, `/resume`, …) to forms, Notion, GitHub, Instagram, Zapp | 301 | `next.config.ts` + `content/redirects.ts`, full list in 07 §3 | [07](../07-launch.md#3-redirects) |

`/sitemap.xml` currently returns 404 on live. No blog, contact or projects pages exist.

**Nav order (live, desktop):** Home · About (`/#about-section`) · Core Team (`/core-team`) · Events (`/events`) · Alumni (`/alumni`).
On event detail pages, "About" links to `/` (a bug).

**Breakpoints:** Webflow uses `991px / 767px / 479px`. In Tailwind, "mobile vs desktop" maps to
`md:` (768px), which is the same switch the repo navbar already uses (`max-width: 767px`).

---

## 2. Home page sections (live order)

| # | Section | Webflow class | Repo component |
|---|---|---|---|
| 1 | Navbar | `.navbar` | `NavBar/navbar_main.tsx` |
| 2 | Hero background video | `.background-video` / `header#home` | `Video_Banner/HeroHeader.tsx` |
| 3 | Featured event banner | `.workshop-announcement` | **missing** |
| 4 | Get Involved | `header#hero.hero` | `Get_involved/Involved.tsx` |
| 5 | About the Club + 3 cards | `section#about-section.cards-section` | `About_sec/AboutClubSection.tsx` (no id) |
| 6 | Check out our events → View Events | `section#call-to-action.section-3` | `Events_sec/events.tsx` (coverflow) |
| 7 | Meet the Core Team of 2026 (slider: autoplay 6s, infinite, 3 slides of 4/4/3, links) | `.cards-section` › `.w-slider.mobile-version-two` | `Core_home/core_team_sec.tsx` (marquee) |
| 8 | Club Advisors | `section#core-team.team-section` › `.advisor` | `Club_advisor.tsx` |
| 9 | View all members → `/core-team` | `.section-12` › `.members-button` | **missing** |
| hidden | Officer recruitment banner | `.core-team-hiring` | [06](../06-other-pages.md) |
| hidden | Old "Intro to Firebase 2023" popup | `.new-event` | don't port |

### Home: featured event banner
Data to seed `content/events/2026-fall.ts` → `devfest-phoenix-x-sunhacks.featured`:

- **kicker:** Google Developer Group on Campus Invites You To
- **headline:** DevFest × sunhacks ASU 2026
- **bannerImage:** `https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/6af29bdf64d659c19ea487f6_devfest%20atendees.png`
- **countdown target:** `2026-11-14T09:00:00-07:00`. On live, two countdowns render: a Days/Hours/Minutes/Seconds grid (driven by a stale 2024/2025 script) *and* a text "00D : 00H : 00M : 00S" one that now shows "Time's up!". Build **one** component.
- **paragraphs:**
  1. GDG Phoenix, GDG on Campus ASU, and sunhacks are bringing technical talks, hands-on workshops, and a weekend of hacking to ASU Tempe. Whether you're working on your first project or have a few under your belt, come learn something new and build with us!
  2. Want to experience both? Register for sunhacks to join the full weekend and take part in DevFest too!
  3. Only free on Saturday? Sign up for DevFest only for a day of learning and connecting with professionals. Lunch is provided!
- **tags:** 📍 Location: Student Pavilion · 📅 Date: 11/14/26 · ⏰ Time: 9:00 AM - 6:00 PM
- **RSVP:** `https://forms.gle/oJiRMVcNu4q3svt3A`

---

## 3. CMS collections

### Events (`events`, 48 items, used by `/events` and the template)
| Field slug | Type | Req | Shown on live? | → `ClubEvent` |
|---|---|---|---|---|
| `name` | PlainText | ✅ | list, detail | `name` |
| `slug` | PlainText | ✅ | URL | `slug` |
| `start-date-time` | Date | ✅ | list, detail | `start` |
| `end-date-time` | Date |  | no | `end` |
| `location` | PlainText | ✅ | detail | `location` |
| `description` | RichText |  | no | `description` |
| `short-description` | PlainText |  | meta description | `shortDescription` |
| `image` | ImageRef |  | list, detail | `poster` |
| `description-page-image` | ImageRef |  | no | `detailImage` |
| `gallery` | Set (multi-image) |  | detail | `gallery` |
| `recording` | Video |  | detail | `recordingUrl` |
| `instagram-post-link` | Link |  | detail | `instagramPostUrl` |
| `rsvp-link` | Link |  | no | `rsvpUrl` |
| `github` | Link |  | no | `githubUrl` |
| `slides` | Link |  | no | `slidesUrl` |
| `assets` | Link |  | no | `assetsUrl` |
| `attendance` | PlainText |  | detail | `attendance` (number) |
| `image-style` | Option `tall` \| `wide` |  | grid span (CSS `[image-style=wide]`) | `imageStyle` |

### Members (`members`): unused
Only `profile-image` + `name`. Its template page is not linked anywhere. Ignore it.

---

## 4. All 48 events (slug · date · title · local poster)

"Local poster" is the file name the poster had in the old `public/images/Events/` folder. Phase 1 moved
each one to `public/images/events/<slug>/poster.png` and downloaded the 10 marked "none".

| Slug | Date | Title | Local poster |
|---|---|---|---|
| `devfest-phoenix-x-sunhacks` | 2026-11-14 | DevFest Phoenix x SunHacks | none |
| `camera-code-action` | 2026-11-05 | Camera, Code, Action! | none |
| `get-into-gear-gemini-enterprise-agent-ready-with-gdg` | 2026-10-22 | Get into GEAR (Gemini Enterprise Agent Ready) with GDG | none |
| `intro-to-figma` | 2026-10-08 | Intro to Figma | none |
| `hacking-the-supply-chain` | 2026-04-28 | Hacking the Supply Chain | none |
| `ai-agents-workshop` | 2026-04-09 | AI Agents Workshop | none |
| `family-feud-asu-edition` | 2026-03-26 | Family Feud: ASU Edition | none |
| `asu-gdg-intro-to-framer` | 2026-03-16 | ASU GDG \| Intro to Framer | none |
| `gdg-x-iise-asu---f1-workshop-build-an-ml-model-to-predict-the-winner-of-australian-gp` | 2026-03-05 | GDG x IISE ASU - F1 Workshop: Build an ML model to predict the winner of Australian GP | none |
| `pro-web-scraping-powered-by-go` | 2026-02-26 | Pro Web Scraping Powered By Go | `pro-web-scraping-go.png` |
| `rags-to-riches-building-your-own-semantic-search-engine-2` | 2026-02-12 | RAGS to Riches: Building Your Own Semantic Search Engine | `semantic-search-engine.png` |
| `build-ai-agents-automate-workflows-using-n8n-2` | 2025-11-13 | GDG x SWE \| Build AI Agents & Automate Workflows using n8n | `gdg-x-swe-n8n.png` |
| `introduction-to-firebase-2` | 2025-11-10 | Introduction to Firebase | `introduction-to-firebase.png` |
| `internship-panel-2` | 2025-11-06 | Internship Panel | `internship-panel.png` |
| `cracking-ml-interviews-2` | 2025-10-27 | Cracking ML Interviews | `cracking-ml-interviews.png` |
| `build-your-developer-portfolio-w-next-js-vercel` | 2025-10-23 | Build Your Developer Portfolio w/ Next.js & Vercel | `dev-portfolio-nextjs-vercel.png` |
| `swaroop-mishra-microsoft-ai-ex-google-deepmind-guest-speaker-session-fireside-chat` | 2025-10-16 | Swaroop Mishra (Microsoft AI/ Ex-Google DeepMind) Guest Speaker Session & Fireside Chat | `swaroop-mishra-fireside-chat.png` |
| `vibe-coding-101-build-w-cursor` | 2025-10-09 | Vibe Coding 101: Build w/ Cursor | `vibe-coding-101-cursor.png` |
| `google-asu` | 2025-10-02 | Google @ ASU | `google-at-asu.png` |
| `info-session-fall-2025` | 2025-09-24 | Info Session Fall 2025 | `info-session-fall-2025.png` |
| `info-session-fall-2026` | 2025-09-21 ⚠️ (real date 2026-09-21, fixed in content) | Info Session Fall 2026 | none |
| `build-your-own-ai-agent-with-google-cloud-and-vertex-ai` | 2025-04-17 | Build Your Own AI Agent with Google Cloud and Vertex AI | `ai-agent-vertex-ai.png` |
| `introduction-to-serverless-web-apllications` | 2025-03-27 | Introduction to Serverless Web Apllications ⚠️ typo | `serverless-web-applications.png` |
| `speaker-event-with-intel-software-engineer` | 2025-02-27 | Speaker Event with Intel Software Engineer | `intel-speaker-event.png` |
| `introduction-to-mobile-app-development` | 2025-02-13 | Introduction to Mobile App Development | `mobile-app-development.png` |
| `wireside-chat-3` | 2025-02-06 | Wireside Chat #3 | `wireside-chat-3.png` |
| `introduction-to-backend` | 2025-01-30 | Introduction to Backend | `introduction-to-backend.png` |
| `speaker-event-with-amazon-data-scientist` | 2024-11-07 | Speaker Event with Amazon Data scientist | `amazon-data-scientist-speaker.png` |
| `web-development---frontend-basics` | 2024-10-31 | Web Development - Frontend Basics | `web-dev-frontend-basics.png` |
| `wireside-chat-2` | 2024-10-24 | Wireside Chat #2 | `wireside-chat-2.png` |
| `google-cloud-hero` | 2024-10-16 | Google Cloud Hero! | `google-cloud-hero.png` |
| `wireside-chat-1` | 2024-10-03 | Wireside Chat #1 | `wireside-chat-1.png` |
| `introduction-to-figma` | 2024-09-26 | Introduction to Figma | `introduction-to-figma.png` |
| `info-session-with-waymo` | 2024-09-03 | Info Session with Waymo | `waymo-info-session.png` |
| `intro-to-next-js-vercel` | 2024-04-05 | Intro to Next.js & Vercel | `intro-nextjs-vercel.png` |
| `intro-to-apis` | 2024-03-22 | Intro to APIs | `intro-to-apis.png` |
| `intro-to-containers` | 2024-02-26 | Intro to Containers | `intro-to-containers.png` |
| `firebase-x-gemini` | 2024-02-19 | Firebase x Gemini | `firebase-x-gemini.png` |
| `intro-to-flutter` | 2023-11-17 | Intro to Flutter | `intro-to-flutter.png` |
| `intro-to-machine-learning` | 2023-11-03 | Intro to Machine Learning | `intro-to-machine-learning.png` |
| `paypal-meet-greet` | 2023-10-18 | PayPal Meet & Greet | `paypal-meet-greet.png` |
| `intro-to-android` | 2023-09-29 | Intro to Android | `intro-to-android.png` |
| `intro-to-data-structures-and-algorithms-resume-review` | 2023-03-24 | Intro to Data Structures & Algorithms + Resume Review | `dsa-resume-review.png` |
| `intro-to-ios` | 2022-11-17 | Intro to iOS | `intro-to-ios.png` |
| `intro-to-git` | 2022-04-01 | Intro to Git | `intro-to-git.png` |
| `intro-to-python-and-linux` | 2022-03-18 | Intro to Linux and Python | `linux-and-python.png` |
| `intro-to-react` | 2022-02-25 | Intro to React Web Development | `react-web-development.png` |
| `intro-to-node-js` | 2022-02-18 | Intro to Node.js | `intro-to-nodejs.png` |

---

## 5. Assets, fonts, media

All on `https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/…` unless noted.
**Download all of them before cutover.**

**Site-wide**
- Hero video: `61f0b1cb94ace368d470b71d_GDSC_hero_bg-transcode.mp4`, `…-transcode.webm`, `…_GDSC_hero_bg-poster-00001.jpg` (hotlinked today in `HeroHeader.tsx`)
- Favicons: `61f0a9a2bb951d17f90cc724_dsclogo_32x32.png`, `61f0a9c9e13b1020b9e9c94b_dsclogo_1_256x256.png`
- Logo (JSON-LD): `61f0a74292ee6bc554d2a9e0_dsclogo.png`. The repo already has `public/images/dsclogo.svg`.
- OG thumbnail: `6503ece6991bd0e388184bb2_thumbnail.jpg`
- Events list arrow: `68c49fde519434e238ab4dc4_next.png`. The repo already has `public/images/arrow_right.png`.
- Fonts: **Productsans** `.woff` (Thin/Light/Regular/Medium/Bold/Black, plus italics), e.g. `61f0a88ae8161c33d819b746_ProductSans-Regular.woff`, `61f0a88a7c048f36ef0bd2d5_ProductSans-Bold.woff`. Google Fonts: Montserrat, Open Sans, Inter. Also Geist `.otf`. The repo currently gets Product Sans + Inter from Google Fonts, which works.

**Core team (2026 roster, live)**
| Person | File |
|---|---|
| Hoang Quy Nguyen | `68faac3d43362df9956a674e_Hoang_.jpg` (repo has `team/Hoang.jpg`) |
| Calvin Moody | `698910e6d6c40aa5b4fc1ef7_Screenshot%202026-02-08%20at%203.40.19%E2%80%AFPM.png` (repo has `team/Calvin.png`) |
| Somang Lee | `68faac8d0410b5166e535675_Somang_Lee_Professional_Headshot.jpg` (repo has `team/Somang.jpg`) |
| Yashu Patel | `68aa75cae72c096890ef4a8c_yashu.jpg` (repo has `team/Yashu.jpg`) |
| Aarshdeep Singh Nandra | `69890d7071510f998c57a1f8_Screenshot%202026-02-08%20at%203.13.10%E2%80%AFPM.png` (repo has `team/Aarshdeep.png`) |
| Jaineel Shah | `69e74076ff79038b52feb330_Screenshot%202026-04-21%20at%202.16.27%E2%80%AFAM.png` **(not in repo)** |
| Gargi Dusane | `69e73f788a6a1e81b603ff90_Screenshot%202026-04-21%20at%202.09.43%E2%80%AFAM.png` **(not in repo)** |
| Hannah Nguyen | `69890e50d9925aeeb8c5d59b_Screenshot%202026-02-08%20at%203.29.11%E2%80%AFPM.png` (repo has `team/Hannah.png`) |
| Aayush Swami | `68faafba598faed07cc4eb97_Aayushimage.jpeg` (repo has `team/Aayush.jpeg`) |
| Ananya Sharma | `68a280fed4518ae5b82e2136_IMG_0562_2.jpg` (repo has `team/Ananya.jpg`) |
| Sai Rithwik Kukunuri | `6989124ac2181b2141124647_0e4de31ab4590d24f150c6c655cd723a_Screenshot%202026-02-08%20at%203.46.09%E2%80%AFPM.png` (repo has `team/Sai.png`) |
| Prof. Ben Zhou (advisor) | `6a8cca255e137cac4b9c6dce_Screenshot%202026-08-24%20at%203.47.23%E2%80%AFPM.png` **(not in repo)** |

**Alumni**
| Person | File |
|---|---|
| Ananay Arora | `632392b5a48522202ceee9e7_9138646D-6B5A-45BC-860B-C0F57A0CAA4A%20(1).jpg` |
| Andrew Hill | `61fdb2ef81c5e6787b38360f_andrew.jpg` |
| Abraham Trinh | `61fdb07e0ba0ef3eb317f459_abraham_trinh.jpg` |
| Pavel Ryabov | `6545f14bf091335e74afc8da_pavel.jpg` |
| Mudit Arora | `69b25556779e7fc93bd3d689_Screenshot%202026-03-11%20at%2010.55.13%E2%80%AFPM.png` |
| Abhirup Vijay Gunakar | `68aa77f1ecd1967e246b1291_tempImage40SsUP.jpg` |
| Ajay Yadav | `641c0420683a58adb4b0db98_aj.jpeg` |
| Zeel Shah | `64eaa1daae5e8c4c70930737_IMG-0593-crop.jpeg` |

**Event posters and galleries:** a different CDN folder, `https://cdn.prod.website-files.com/621056542c640bc09bdd271f/…`. The scrape script collects them ([07 §1](../07-launch.md#1-pull-everything-off-webflow)).

**Featured banner:** `6af29bdf64d659c19ea487f6_devfest%20atendees.png`

---

## 6. Data drift and bugs to fix during migration

### Live Webflow content bugs (fix them in `content/`, don't copy them)
- Jaineel Shah and Gargi Dusane link to **Calvin's** LinkedIn.
- Home slider says "Technical **Offcer**" (Aarshdeep) and "Logistic Lead", while `/core-team` says "Logistics Lead".
- "Info Session Fall **2026**" is dated **Sep 21, 2025**. *(Fixed: Hoang confirmed 2026-09-21 6:30 PM; it now lives in `content/events/2026-fall.ts`.)*
- Event title typo "Serverless Web **Apllications**". Fix the display name and keep the slug.
- Two countdown scripts on home with stale 2024/2025 targets. The text countdown shows "Time's up!".
- JSON-LD `member` list is stale (Abhirup, Zeel, Harish…).
- Officer recruiting meta description says "Apply by February 21st, 2022".
- `og:title` uses the old "Google Developer Student Clubs" brand. The rest of the site says "Google Developer Group".
- Alumni photo links go to `#` (Mudit, Abhirup). The Get Involved email icon goes to `#`.
- Event detail navbar: "About" → `/` instead of `/#about-section`.

### Repo vs. live drift
- **Core team roster:** repo = older 16-person list (Abhirup President, Zeel SVP, Harish, Han, Ivan, Amelia, Nathan…). Live = 11-person 2026 list (Hoang President, Calvin VP, + Jaineel, Gargi). **Decided: live is current.**
- **Advisor:** repo = Prof. Adil Ahmad. Live = Prof. Ben Zhou (photo uploaded Aug 2026). **Decided: Prof. Ben Zhou.**
- **Events:** repo coverflow stops at Feb 26, 2026 and has 17 active entries (2024 and older are commented out). Live has 9 more recent events.

### Repo bugs (each one has a task in its workstream file)
| Where | Bug | Fixed in |
|---|---|---|
| [navbar_main.tsx:16-20](../../app/NavBar/navbar_main.tsx:16) | `current` hard-coded. `#core-team` and `/#about-section` targets have no id. `/Events_page` URL. `/alumni` 404s | [00](../00-foundation.md), [01](../01-home.md) |
| [navbar_logo.tsx:12](../../app/NavBar/Navbar_parts/navbar_logo.tsx:12) | logo links to the absolute `https://www.asudsc.com/` | [00](../00-foundation.md) |
| [coverflow.tsx:305](../../app/home_components/Events_sec/coverflow.tsx:305) | "View events" → `/events`, which 404s today | [00](../00-foundation.md) |
| [event.tsx:89](../../app/Events_components/event.tsx:89) | placeholder data. Posters `/events/*.png` don't exist. Rows aren't links | [02](../02-events-list.md) |
| [Involved.tsx:62](../../app/home_components/Get_involved/Involved.tsx:62) | Email icon → LinkedIn | [01](../01-home.md) |
| [HeroHeader.tsx:8](../../app/home_components/Video_Banner/HeroHeader.tsx:8) | video hotlinked from Webflow CDN | [01](../01-home.md) |
| [layout.tsx:17](../../app/layout.tsx:17) | title "Create Next App" | [00](../00-foundation.md) |
| [page.tsx:11](../../app/page.tsx:11), [Events_page/page.tsx:7](../../app/Events_page/page.tsx:7) | Navbar rendered per page | [00](../00-foundation.md) |
| `app/home_components/event poster/poster.tsx` | empty file, space in folder name | [00](../00-foundation.md) |
| [package.json](../../package.json) | 8 unused dependencies | [00](../00-foundation.md) |

---

## 7. SEO and analytics

- **Title:** Google Developer Student Clubs - Arizona State University
- **Description:** We are a community of software engineers looking to learn beyond the classroom. We help you identify your niche and passion in the broad field of Software Engineering, and help you learn those technologies to prepare you for the industry ahead.
- **OG:** title as above, `og:type=website`, image = thumbnail.jpg (§5)
- **JSON-LD (home):** `Organization`. name "Google Developer Group @ Arizona State University", alternateName "Google Developer Student Clubs - Arizona State University", logo, description, `sameAs` [Discord invite, SunDevilCentral], `memberOf` CollegeOrUniversity "Arizona State University", `member` [...] (stale)
- **Event template:** title `ASU DSC Event: {name}`, description `{short-description}`, og:image `{image}`
- **Analytics:** Google Analytics 4, `G-9ZFTK1JP53` (gtag in head)
- **Response headers (live):** `Strict-Transport-Security: max-age=31536000`, `X-Frame-Options: SAMEORIGIN`,
  `Content-Security-Policy: frame-ancestors 'self'`, `X-Content-Type-Options: nosniff` (Webflow "secure frame headers" on, HSTS for subdomains off)
- **Search Console:** verified through a DNS TXT record (`google-site-verification=…` on `@`), not a meta tag
- **DNS (Namecheap BasicDNS):** `A @ 198.202.211.1`, `CNAME www cdn.webflow.com`, both TTL 5 min; Webflow's default domain is `www`
- **Links used site-wide:** Discord `https://discord.com/invite/E8rZATvPD8` · SunDevilCentral `https://sundevilcentral.eoss.asu.edu/GDSC/club_signup` · Instagram `https://www.instagram.com/asu.dsc/` · X `https://x.com/asudsc` · Facebook `https://www.facebook.com/asudsc` · LinkedIn `https://linkedin.com/company/asudsc/` · YouTube `https://www.youtube.com/@asudsc`

---

## 8. Webflow interactions (IX2) → React equivalent

| Webflow interaction | Where | Repo status / plan |
|---|---|---|
| Loading Page (`a-8`) | Home: logo fades (1000ms), white curtain halves slide apart (1150ms easeInQuint), then hero lines rise (1200ms easeOutCubic, staggered 0/200/500ms) | **Keep** (decided). `PageLoadOverlay` + `RevealText` ([08](../08-loading-overlay.md)) |
| Event Loading Page (`a-13`) / Member Loading Page (`a-14`) / Alumni Loading (`a-15`) | `/events`, `/core-team`, `/alumni`: fade + curtain. Element deleted, so **not playing on live** | Rebuild from the saved timings ([08](../08-loading-overlay.md)) |
| Hero Fade In / Hero Fade In 2 | hero lines slide up out of a mask (500ms) | Mask markup exists in `HeroHeading`/`HeroText`, no animation yet. `RevealText` ([08](../08-loading-overlay.md)) |
| Heading-Load | "Our Events": `translateY(120%)` → 0, 500ms | `RevealText` ([02](../02-events-list.md)) |
| Hover-In / Hover-Out / Mouse Animation / New Mouse Animation | events list poster follows the cursor | ✅ done in `event.tsx` (better: arc + rotation) |
| Desktop Loop / Mobile Loop / Infinite Loop | team carousel | ✅ marquee in `Core_home/` |
| Timer Animation | countdown | `components/ui/Countdown.tsx` ([01 C](../01-home.md)) |
| Drop-down | mobile nav | ✅ `mobile_navbar.tsx` |
| Mouse Hovering / SCROLL_INTO_VIEW (a-17) | small hover lifts and scroll reveals on cards | optional: `motion` `whileInView` / hover classes |

Installed in the Designer but irrelevant to the migration: the Relume app and the Figma integration.
