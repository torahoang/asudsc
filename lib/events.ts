import { events } from '@/content/events';
import type { ClubEvent } from '@/types/content';

// Event queries. Functions that depend on the current time take `now` as a
// parameter so they are easy to test; pages pass `new Date()` and set
// `export const revalidate = 3600` so "upcoming" flips to "past" without a redeploy.

/** When an event counts as over: its end time, or its start time if it has no end. */
function endsAt(event: ClubEvent): number {
  return Date.parse(event.end ?? event.start);
}

/** All events, newest first. */
export function getAllEvents(): ClubEvent[] {
  return events;
}

export function getEventBySlug(slug: string): ClubEvent | undefined {
  return events.find((e) => e.slug === slug);
}

/** Events that have not ended yet, soonest first. */
export function getUpcomingEvents(now: Date): ClubEvent[] {
  return events.filter((e) => endsAt(e) >= now.getTime()).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}

/** Events that have ended, newest first. */
export function getPastEvents(now: Date): ClubEvent[] {
  return events.filter((e) => endsAt(e) < now.getTime());
}

/** The next upcoming event with a `featured` block, or null when there is none. */
export function getFeaturedEvent(now: Date): ClubEvent | null {
  return getUpcomingEvents(now).find((e) => e.featured) ?? null;
}
