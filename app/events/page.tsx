import type { Metadata } from 'next';
import EventHoverList, { type EventHoverListItem } from '@/components/events/EventHoverList/EventHoverList';
import { getAllEvents } from '@/lib/events';
import { formatEventDate } from '@/lib/dates';

export const metadata: Metadata = {
  title: 'Events',
};

export default function EventsPage() {
  const events: EventHoverListItem[] = getAllEvents().map((event) => ({
    id: event.slug,
    date: formatEventDate(event.start),
    title: event.name,
    posterSrc: event.poster,
    posterAlt: `${event.name} event poster`,
  }));

  return (
    <div className="bg-white">
      <EventHoverList events={events} />
    </div>
  );
}
