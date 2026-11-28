import { site } from '@/content/site';
import type { ClubEvent } from '@/types/content';

// Links built from event data: Add to Calendar, directions, and the event page URL.

/** Used for the calendar entry when an event has no end time. */
const DEFAULT_LENGTH_MS = 60 * 60 * 1000;

/** Epoch ms → "20261114T160000Z" (UTC, Google Calendar's format). */
function calendarStamp(ms: number): string {
  return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function eventPath(event: Pick<ClubEvent, 'slug'>): string {
  return `/events/${event.slug}`;
}

/** False for placeholders like "TBA" or "Online", where directions make no sense. */
export function hasPhysicalLocation(location: string): boolean {
  return location.trim() !== '' && !/^(tba|tbd|online|virtual|zoom)\b/i.test(location.trim());
}

/** Google Calendar "add event" link (replaces Webflow's hand-pasted calendar links). */
export function googleCalendarUrl(event: ClubEvent): string {
  const start = Date.parse(event.start);
  const end = event.end ? Date.parse(event.end) : start + DEFAULT_LENGTH_MS;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.name,
    dates: `${calendarStamp(start)}/${calendarStamp(end)}`,
    details: [event.shortDescription, `${site.url}${eventPath(event)}`].filter(Boolean).join('\n\n'),
    location: hasPhysicalLocation(event.location)
      ? `${event.location}, Arizona State University, Tempe, AZ`
      : event.location,
    ctz: 'America/Phoenix',
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Google Maps search for the venue on the Tempe campus. */
export function directionsUrl(location: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location} ASU Tempe`)}`;
}
