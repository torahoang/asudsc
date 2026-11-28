# 04: `/core-team`

## Reference (live `https://www.asudsc.com/core-team`)
Webflow page "Core Team" (`slug: core-team`, SEO title "Members"). Static page, no CMS. The
Webflow "Members" collection exists but is unused.

1. **Club Advisor** heading → one card: round photo, "Professor Ben Zhou", "Club Advisor" (`.grid.advisor`)
2. **Core Team of 2026** heading → grid of 11 cards (`.grid`): round photo, name, role. **Each card
   links out** (LinkedIn, or a portfolio for Hannah).
3. "Member Loading Page" interaction (fade 800ms, curtain 1300ms). It is saved in Webflow, but its element is missing, so it doesn't play on live. Mount `PageLoadOverlay` with the `coreTeam` preset ([08](08-loading-overlay.md)).

**Decided: this live roster is the source of truth** for both `/core-team` and the home marquee.
Copy titles from the `/core-team` page wording (the home slider has typos: "Offcer", "Logistic Lead").
Photos are on the Webflow CDN, URLs in [reference §5](reference/webflow-inventory.md#5-assets-fonts-media). The repo already has 9. Download Jaineel, Gargi and Prof. Ben Zhou.

Advisor: **Professor Ben Zhou**, "Club Advisor" (replaces Prof. Adil Ahmad in the repo).

| Name | Role | Link |
|---|---|---|
| Hoang Quy Nguyen | President | linkedin.com/in/quy-hoang-nguyen |
| Calvin Moody | Vice President | linkedin.com/in/calvin-moody-41aa41300 |
| Somang Lee | Treasurer | linkedin.com/in/somangaiyannalee |
| Yashu Patel | Logistics Lead | linkedin.com/in/patel-yashu |
| Aarshdeep Singh Nandra | Technical Officer | linkedin.com/in/aarshdeep-singh-nandra-79b1042a3 |
| Jaineel Shah | Technical Officer | ⚠️ live links to **Calvin's** LinkedIn (bug) |
| Gargi Dusane | Growth Officer | ⚠️ live links to **Calvin's** LinkedIn (bug) |
| Hannah Nguyen | Director of Social Media and Collaborations | hannahnguyen-hanuh.github.io/Hannah-Nguyen-Portfolio |
| Aayush Swami | Fulton Finance Officer | linkedin.com/in/aayush-swami |
| Ananya Sharma | Industry Outreach Officer | linkedin.com/in/ananyaasharmaa |
| Sai Rithwik Kukunuri | Graphics Design Officer | linkedin.com/in/rithwik0801 |

## Current repo state
- No `/core-team` route.
- Home marquee data in [members.tsx](../app/home_components/Core_home/core_components/members.tsx) is the **older, retired** roster (16 people) with no links. Replace it with the table above when it moves to `content/team.ts`.
- Advisor card UI exists in [Club_advisor.tsx](../app/home_components/Club_advisor.tsx) (`AdvisorCard`). Reuse it.

## Target files
```
app/core-team/page.tsx           ← metadata { title: 'Core Team' }
components/ui/PersonCard.tsx     ← extracted from AdvisorCard: photo, name, subtitle, optional href,
                                   size variants (sm for team grid, lg for advisor)
components/team/
  AdvisorsBlock.tsx              ← reuse in home ClubAdvisorsSection too
  TeamGrid.tsx                   ← responsive grid: 2 cols mobile, 3 md, 4 lg
content/team.ts                  ← single source for home marquee + this page
```

## Tasks
- [x] Extract `PersonCard` from `AdvisorCard`. Make home `ClubAdvisorsSection` use it (no visual change). *(Home renders `AdvisorsBlock` → `PersonCard size="lg"` with the same classes as before.)*
- [x] Build `TeamGrid` and the page. Order comes from the array order in `content/team.ts`.
- [x] Cards with `href` render as `<a target="_blank" rel="noopener noreferrer">` with a hover ring or lift and a small LinkedIn glyph. Cards without `href` render as a plain `div`.
- [ ] **Waiting on Hoang** (2026-11-27: "No link for now"): get the correct LinkedIn URLs for Jaineel and Gargi from them, not from Webflow. Their cards stay plain, unlinked `div`s until Hoang sends the URLs; then add `href` in `content/team.ts`. Nothing else blocks it, and it is not part of Phase 2.
- Skipped (optional): group by role tier (Executive / Officers / Technical) with a `group` field on `TeamMember`. *(Not done: with 11 people one grid in roster order reads fine.)*

*(Phase 2 notes: nav "Core Team" now points at `/core-team`, `/members` → `/core-team` redirect added in `next.config.ts`, and the page mounts the `coreTeam` loading curtain. Grid is 2/3/4 columns with the last row centred.)*

## Done when
- `/core-team` shows the advisor plus the full current roster with working links.
- Home marquee and `/core-team` read from the same `content/team.ts` (change one, both update).
