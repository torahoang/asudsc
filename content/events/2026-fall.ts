import type { ClubEvent } from '@/types/content';

// Fall 2026. Times are Arizona time (UTC-07:00, no daylight saving).
// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.

export const fall2026: ClubEvent[] = [
  {
    slug: 'devfest-phoenix-x-sunhacks',
    name: 'DevFest Phoenix x SunHacks',
    start: '2026-11-14T09:00:00-07:00',
    end: '2026-11-14T18:00:00-07:00', // from the home banner, 9:00 AM - 6:00 PM
    location: 'Student Pavilion',
    shortDescription: 'Free mini-conference with talks and workshops on AI/ML, cloud, Android, and software development, with GDG Phoenix and SunHacks.',
    poster: '/images/events/devfest-phoenix-x-sunhacks/poster.png',
    rsvpUrl: 'https://forms.gle/oJiRMVcNu4q3svt3A', // RSVP button on the home banner
    featured: {
      kicker: 'Google Developer Group on Campus Invites You To',
      headline: 'DevFest × sunhacks ASU 2026',
      bannerImage: '/images/events/devfest-phoenix-x-sunhacks/banner.png',
      paragraphs: [
        "GDG Phoenix, GDG on Campus ASU, and sunhacks are bringing technical talks, hands-on workshops, and a weekend of hacking to ASU Tempe. Whether you're working on your first project or have a few under your belt, come learn something new and build with us!",
        'Want to experience both? Register for sunhacks to join the full weekend and take part in DevFest too!',
        'Only free on Saturday? Sign up for DevFest only for a day of learning and connecting with professionals. Lunch is provided!',
      ],
      timeLabel: '9:00 AM - 6:00 PM',
    },
  },
  {
    slug: 'camera-code-action',
    name: 'Camera, Code, Action!',
    start: '2026-11-05T18:30:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/camera-code-action/poster.png',
  },
  {
    slug: 'get-into-gear-gemini-enterprise-agent-ready-with-gdg',
    name: 'Get into GEAR (Gemini Enterprise Agent Ready) with GDG',
    start: '2026-10-22T18:30:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/get-into-gear-gemini-enterprise-agent-ready-with-gdg/poster.png',
  },
  {
    slug: 'intro-to-figma',
    name: 'Intro to Figma',
    start: '2026-10-08T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/intro-to-figma/poster.png',
  },
  {
    slug: 'info-session-fall-2026',
    name: 'Info Session Fall 2026',
    start: '2026-09-21T18:30:00-07:00', // date confirmed by Hoang 2026-11-27 (Webflow had Sep 21, 2025)
    location: 'Senita Ballroom A',
    poster: '/images/events/info-session-fall-2026/poster.jpg',
  },
];
