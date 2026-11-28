import type { ClubEvent } from '@/types/content';

// Spring 2025. Times are Arizona time (UTC-07:00, no daylight saving).
// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.

export const spring2025: ClubEvent[] = [
  {
    slug: 'build-your-own-ai-agent-with-google-cloud-and-vertex-ai',
    name: 'Build Your Own AI Agent with Google Cloud and Vertex AI',
    start: '2025-04-17T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/build-your-own-ai-agent-with-google-cloud-and-vertex-ai/poster.png',
    gallery: [
      '/images/events/build-your-own-ai-agent-with-google-cloud-and-vertex-ai/gallery/01.jpg',
      '/images/events/build-your-own-ai-agent-with-google-cloud-and-vertex-ai/gallery/02.jpg',
      '/images/events/build-your-own-ai-agent-with-google-cloud-and-vertex-ai/gallery/03.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/live/XF6eQTMeT1c',
    attendance: '100+',
  },
  {
    // Slug keeps Webflow's "apllications" typo so the published URL still works.
    slug: 'introduction-to-serverless-web-apllications',
    name: 'Introduction to Serverless Web Applications', // Webflow: "Apllications"
    start: '2025-03-27T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/introduction-to-serverless-web-apllications/poster.png',
    recordingUrl: 'https://www.youtube.com/live/vsnLX6ITKsM',
  },
  {
    slug: 'speaker-event-with-intel-software-engineer',
    name: 'Speaker Event with Intel Software Engineer',
    start: '2025-02-27T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/speaker-event-with-intel-software-engineer/poster.png',
    gallery: [
      '/images/events/speaker-event-with-intel-software-engineer/gallery/01.jpg',
      '/images/events/speaker-event-with-intel-software-engineer/gallery/02.jpg',
      '/images/events/speaker-event-with-intel-software-engineer/gallery/03.jpg',
      '/images/events/speaker-event-with-intel-software-engineer/gallery/04.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/live/KK80fmWFMBo',
  },
  {
    slug: 'introduction-to-mobile-app-development',
    name: 'Introduction to Mobile App Development',
    start: '2025-02-13T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/introduction-to-mobile-app-development/poster.png',
    gallery: [
      '/images/events/introduction-to-mobile-app-development/gallery/01.jpg',
      '/images/events/introduction-to-mobile-app-development/gallery/02.jpg',
      '/images/events/introduction-to-mobile-app-development/gallery/03.jpg',
      '/images/events/introduction-to-mobile-app-development/gallery/04.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/live/3X7nhm8BrXI',
  },
  {
    slug: 'wireside-chat-3',
    name: 'Wireside Chat #3',
    start: '2025-02-06T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/wireside-chat-3/poster.png',
    recordingUrl: 'https://www.youtube.com/watch?v=NmccjstSdqg',
  },
  {
    slug: 'introduction-to-backend',
    name: 'Introduction to Backend',
    start: '2025-01-30T18:00:00-07:00',
    location: 'WLSN 103',
    poster: '/images/events/introduction-to-backend/poster.png',
    gallery: [
      '/images/events/introduction-to-backend/gallery/01.jpg',
      '/images/events/introduction-to-backend/gallery/02.jpg',
      '/images/events/introduction-to-backend/gallery/03.jpg',
      '/images/events/introduction-to-backend/gallery/04.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/live/yac8tmkh19Q',
  },
];
