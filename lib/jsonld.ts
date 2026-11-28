import { site, socials } from '@/content/site';
import type { ClubEvent } from '@/types/content';

/**
 * schema.org Organization for the home page (replaces Webflow's hand-written JSON-LD).
 * No `member` list: Webflow's was years out of date, and /core-team is the place for the roster.
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    logo: `${site.url}${site.logo.src}`,
    description: site.description,
    sameAs: [site.discordUrl, site.sunDevilCentralUrl, ...Object.values(socials)],
    memberOf: { '@type': 'CollegeOrUniversity', name: 'Arizona State University' },
  };
}

/** schema.org Event for an event page (Google event rich results). */
export function eventJsonLd(event: ClubEvent) {
  const online = /^(online|virtual|zoom)\b/i.test(event.location.trim());
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    startDate: event.start,
    ...(event.end ? { endDate: event.end } : {}),
    ...(event.shortDescription ? { description: event.shortDescription } : {}),
    image: [`${site.url}${event.poster}`],
    url: `${site.url}/events/${event.slug}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: online
      ? 'https://schema.org/OnlineEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    location: online
      ? { '@type': 'VirtualLocation', url: `${site.url}/events/${event.slug}` }
      : {
          '@type': 'Place',
          name: `${event.location}, Arizona State University`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tempe',
            addressRegion: 'AZ',
            postalCode: '85281',
            addressCountry: 'US',
          },
        },
    organizer: { '@type': 'Organization', name: site.name, url: site.url },
    isAccessibleForFree: true,
  };
}

/** Serialise JSON-LD for a <script> tag without letting "<" close it early. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
