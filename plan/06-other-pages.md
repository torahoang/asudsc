# 06: Other pages and banners

## A. `/officer-recruiting-roles`

### Reference (live `https://www.asudsc.com/officer-recruiting-roles`)
Webflow page title "GDSC Officer Recruiting – Open Roles". Meta description (stale): "With over
500+ members, we're looking to grow our team! Apply by February 21st, 2022 at 11:59 PM". It has its
own minimal header ("Back to Home" + logo) instead of the main navbar.

Content:
- Intro: "For all roles, you'll be working closely with the President, Vice Presidents and the entire team. We're looking for people with initiative, time commitment and passion to be a part of something great!"
- **Apply Here** → `https://asudsc.com/officer-hiring`, which is a **Webflow 301 redirect** to `https://forms.gle/WwdZLZ11ssMs8GTx7`
- Five roles, each with a title, a one-line summary and bullets:
  1. Marketing and Social Director
  2. Graphic Designer Director
  3. Industry Outreach Director
  4. Video Production Director
  5. Technical Officer

  (Copy the full text from the live page into `content/recruiting.ts` when building.)

### Target files
```
app/officer-recruiting-roles/page.tsx    ← uses the normal site layout (navbar), metadata from content
components/recruiting/
  RolesList.tsx                          ← accordion or cards per role
  RecruitingBanner.tsx                   ← home banner, shown only when recruiting.isOpen
content/recruiting.ts                    ← { isOpen: false, deadline?: ISO, applyUrl, intro, roles: { title, summary, bullets[] }[] }
```

### Tasks
- [x] Build the page from `content/recruiting.ts`. When `isOpen` is false, show "Applications are currently closed. Follow us on Instagram/Discord for the next cycle" and hide the Apply button. *(Done. All five roles are in content with an `open` flag; only Technical Officer was visible on live, so only it has `open: true`. A passed `deadline` also counts as closed (`lib/recruiting.ts`). Checked both states at 1440 and 375, then set back to `isOpen: false`.)*
- [x] Add a `/officer-hiring` → `applyUrl` redirect in `next.config.ts` (see [07 §3](07-launch.md#3-redirects)). *(`next.config.ts` imports `recruiting.applyUrl`. It is a temporary (307) redirect because the form changes each cycle, unlike Webflow's 301.)*
- [x] **RecruitingBanner** on home, the Webflow `.core-team-hiring` block that is hidden on live: "Officer recruitment is here!", a blurb, "Apply by {deadline}", and an **Apply Here** button → `/officer-recruiting-roles`. Render it only when `isOpen`, between the hero and Get Involved (below the featured-event banner if both are active).
- [x] Remove the stale 2022 deadline from the metadata. Generate it from `deadline`.

## B. 404 page

### Reference
Live `/anything-unknown`: "**Page Not Found**" / "The page you are looking for doesn't exist or has been moved".

### Tasks
- [x] `app/not-found.tsx` with the same copy plus a "Back to Home" `ActionButton`. It inherits the navbar and footer from the layout.

## C. Pages to skip
- **401 "Password" page** (`/401`): Webflow-only password-protection page. Not needed.
- **"Members Template"** (`detail_members`): template for an unused 2-field "Members" collection. Not needed.
- Hidden legacy blocks on home and events (the "Intro to Firebase, March 31th 2023" popup, the old
  countdown scripts dated 2023, 2024 and 2025): **do not port**. The data-driven Featured, Upcoming
  and Recruiting components replace them.

## Done when
- `/officer-recruiting-roles` works with `isOpen` both true and false.
- `/officer-hiring` redirects to the Google Form.
- An unknown URL shows the custom 404 inside the site layout.
