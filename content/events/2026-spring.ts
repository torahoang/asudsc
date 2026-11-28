import type { ClubEvent } from '@/types/content';

// Spring 2026. Times are Arizona time (UTC-07:00, no daylight saving).

export const spring2026: ClubEvent[] = [
  {
    slug: 'pro-web-scraping-powered-by-go',
    name: 'Pro Web Scraping Powered By Go',
    start: '2026-02-26T18:30:00-07:00',
    location: 'WLSN 103', // Webflow had "WSLN 103"
    poster: '/images/Events/pro-web-scraping-go.png',
  },
  {
    slug: 'rags-to-riches-building-your-own-semantic-search-engine-2',
    name: 'RAGS to Riches: Building Your Own Semantic Search Engine',
    start: '2026-02-12T18:30:00-07:00',
    location: 'WLSN 103',
    poster: '/images/Events/semantic-search-engine.png',
  },
];
