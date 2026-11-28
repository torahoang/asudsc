import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { getAllEvents } from '@/lib/events';

// /sitemap.xml: every page of the site, rebuilt on each deploy, so a new event in content/events/
// shows up here without any extra step. Webflow's own sitemap had stopped working (it returned 404).

const staticRoutes = ['/', '/events', '/core-team', '/alumni', '/officer-recruiting-roles'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((path) => ({ url: `${site.url}${path === '/' ? '' : path}` })),
    ...getAllEvents().map((event) => ({ url: `${site.url}/events/${event.slug}` })),
  ];
}
