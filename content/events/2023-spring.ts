import type { ClubEvent } from '@/types/content';

// Spring 2023. Times are Arizona time (UTC-07:00, no daylight saving).
// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.

export const spring2023: ClubEvent[] = [
  {
    slug: 'intro-to-data-structures-and-algorithms-resume-review',
    name: 'Intro to Data Structures & Algorithms + Resume Review',
    start: '2023-03-24T17:30:00-07:00',
    location: 'Brickyard Engineering 209 (BYENG209)',
    poster: '/images/events/intro-to-data-structures-and-algorithms-resume-review/poster.png',
    gallery: [
      '/images/events/intro-to-data-structures-and-algorithms-resume-review/gallery/01.jpg',
      '/images/events/intro-to-data-structures-and-algorithms-resume-review/gallery/02.jpg',
      '/images/events/intro-to-data-structures-and-algorithms-resume-review/gallery/03.jpg',
      '/images/events/intro-to-data-structures-and-algorithms-resume-review/gallery/04.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/watch?v=7_MBfRldFAo&ab_channel=GoogleDeveloperStudentClubASU',
    attendance: '52',
  },
];
