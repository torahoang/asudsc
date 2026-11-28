import type { ClubEvent } from '@/types/content';

// Spring 2024. Times are Arizona time (UTC-07:00, no daylight saving).
// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.

export const spring2024: ClubEvent[] = [
  {
    slug: 'intro-to-next-js-vercel',
    name: 'Intro to Next.js & Vercel',
    start: '2024-04-05T17:30:00-07:00',
    location: 'ECG 101',
    shortDescription: "Let's develop a beautiful web application and deploy it using Vercel!",
    poster: '/images/events/intro-to-next-js-vercel/poster.png',
    gallery: [
      '/images/events/intro-to-next-js-vercel/gallery/01.png',
    ],
    recordingUrl: 'https://youtu.be/i6wLn7uWs_4',
    instagramPostUrl: 'https://www.instagram.com/asu.dsc/p/C5TihyeR0h6/',
    attendance: '34',
    imageStyle: 'tall',
  },
  {
    slug: 'intro-to-apis',
    name: 'Intro to APIs',
    start: '2024-03-22T17:30:00-07:00',
    location: 'ECF 120',
    shortDescription: 'During this session, we explored the magnificent world of APIs.',
    poster: '/images/events/intro-to-apis/poster.png',
    detailImage: '/images/events/intro-to-apis/detail.png',
    recordingUrl: 'https://youtu.be/u_IR8-O1y6g',
    instagramPostUrl: 'https://www.instagram.com/asu.dsc/p/C4ve_FaLMFP/',
    attendance: '30+',
  },
  {
    slug: 'intro-to-containers',
    name: 'Intro to Containers',
    start: '2024-02-26T17:30:00-07:00',
    location: 'ECG 101',
    shortDescription: 'During this workshop, we unravelled the mystery of Containers and discovered how they boost app development with their lightweight portability.',
    poster: '/images/events/intro-to-containers/poster.png',
    gallery: [
      '/images/events/intro-to-containers/gallery/01.png',
    ],
    instagramPostUrl: 'https://www.instagram.com/p/C3q5RQvPkFa/',
    // attendance: none. Webflow's attendance field held a note instead: "Because of a streaming issue, we will be remaking & uploading the Intro to Containers workshop soon."
    imageStyle: 'wide',
  },
  {
    slug: 'firebase-x-gemini',
    name: 'Firebase x Gemini',
    start: '2024-02-19T17:30:00-07:00',
    location: 'ECG 101',
    shortDescription: 'During this session, we explored Firebase and its integration with Gemini, Google’s newest LLM.',
    poster: '/images/events/firebase-x-gemini/poster.png',
    detailImage: '/images/events/firebase-x-gemini/gallery/03.png',
    gallery: [
      '/images/events/firebase-x-gemini/gallery/01.png',
      '/images/events/firebase-x-gemini/gallery/02.png',
      '/images/events/firebase-x-gemini/gallery/03.png',
    ],
    recordingUrl: 'https://www.youtube.com/watch?v=Zx2Z4KUj1o4',
    instagramPostUrl: 'https://www.instagram.com/p/C3amvXBxa-t/',
    attendance: '35+',
    imageStyle: 'wide',
  },
];
