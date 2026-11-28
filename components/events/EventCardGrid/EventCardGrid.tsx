import { cn } from '@/lib/utils';
import EventCard, { type EventCardData } from './_parts/EventCard';

/** Mobile events list (under 768px): one column of poster cards, each a link to the event page. */
export default function EventCardGrid({ events, className }: { events: EventCardData[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-8 px-6 pb-14 pt-2', className)}>
      {events.map((event, i) => (
        <li key={event.href}>
          <EventCard event={event} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
